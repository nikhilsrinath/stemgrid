-- Signed-in learners finishing a lesson (/learn/<lesson>), and picking a streak goal. learner_progress stays
-- write-protected: these functions check what they are given, the same rules as src/lib/learner.ts.

-- Records a finished lesson for the caller. XP comes only from lessons the server knows (guest_lesson_xp, the most a
-- lesson gives) and counts once; practising again keeps the streak going. p_day is the learner's own local date,
-- trusted only within a day of the server's.
create or replace function public.record_lesson(p_lesson text, p_first_try int, p_total int, p_day date)
returns public.learner_progress
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  cur public.learner_progress;
  cap int := public.guest_lesson_xp(p_lesson);
  gained int := 0;
  d date := p_day;
  cnt int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if cap = 0 then raise exception 'unknown lesson'; end if;
  if p_total is null or p_total < 1 or p_total > 50 or p_first_try is null or p_first_try < 0 or p_first_try > p_total then
    raise exception 'bad result';
  end if;
  if d is null or d < current_date - 1 or d > current_date + 1 then d := current_date; end if;

  insert into public.learner_progress (user_id) values (uid) on conflict (user_id) do nothing;
  select * into cur from public.learner_progress where user_id = uid for update;

  if not cur.lessons ? p_lesson then
    gained := least(cap, 10 + p_first_try);
    cur.lessons := cur.lessons || jsonb_build_object(p_lesson, jsonb_build_object(
      'xp', gained, 'accuracy', round(100.0 * p_first_try / p_total)::int, 'at', now()));
  end if;

  if cur.streak_last is null or d > cur.streak_last then
    cnt := case when cur.streak_last = d - 1 then cur.streak_count + 1 else 1 end;
    cur.streak_count := cnt;
    cur.streak_last := d;
    cur.streak_best := greatest(cur.streak_best, cnt);
  end if;

  update public.learner_progress set
    lessons = cur.lessons,
    xp = cur.xp + gained,
    level = greatest(cur.level, case when cur.xp + gained > 0 then 1 + (cur.xp + gained) / 120 else 0 end),
    streak_count = cur.streak_count,
    streak_last = cur.streak_last,
    streak_best = cur.streak_best,
    active_days = (select coalesce(array_agg(distinct x order by x), '{}') from unnest(cur.active_days || d) x where x >= d - 13)
  where user_id = uid
  returning * into cur;
  return cur;
end $$;
revoke execute on function public.record_lesson(text, int, int, date) from public, anon;
grant execute on function public.record_lesson(text, int, int, date) to authenticated;

-- Sets the caller's streak goal.
create or replace function public.set_streak_goal(g int)
returns public.learner_progress
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  cur public.learner_progress;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if g is null or g not in (3, 7, 14, 30) then raise exception 'bad goal'; end if;
  insert into public.learner_progress (user_id, streak_goal) values (uid, g)
    on conflict (user_id) do update set streak_goal = excluded.streak_goal
  returning * into cur;
  return cur;
end $$;
revoke execute on function public.set_streak_goal(int) from public, anon;
grant execute on function public.set_streak_goal(int) to authenticated;
