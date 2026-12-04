-- Learner progress: XP, Maker level, the daily streak, lessons done and the onboarding answers. One row per user.
-- A guest keeps the same object in localStorage['sg:learner'] (src/lib/learner.ts); after sign-up,
-- claim_guest_progress() merges it in. Users can read their own row but never write it directly: every write goes
-- through a function that checks what it is given, so XP (and later leagues) can't be set by hand.

create table public.learner_progress (
  user_id      uuid primary key references auth.users (id) on delete cascade,
  xp           int not null default 0 check (xp >= 0),
  level        int not null default 0 check (level >= 0),
  streak_count int not null default 0 check (streak_count >= 0),
  streak_best  int not null default 0 check (streak_best >= 0),
  streak_last  date,                                       -- the learner's own local date of their last active day
  streak_goal  int check (streak_goal in (3, 7, 14, 30)),
  active_days  date[] not null default '{}',               -- the last 14 active days, for the week strip
  lessons      jsonb not null default '{}'::jsonb check (jsonb_typeof(lessons) = 'object'),   -- id -> { xp, accuracy, at }
  parts        text[] not null default '{}',               -- parts learned
  answers      jsonb not null default '{}'::jsonb check (jsonb_typeof(answers) = 'object'),   -- goal, role, age, heard, level
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create trigger learner_progress_updated_at before update on public.learner_progress
  for each row execute function public.set_updated_at();

alter table public.learner_progress enable row level security;
create policy "Read own progress" on public.learner_progress
  for select to authenticated using ((select auth.uid()) = user_id);
revoke insert, update, delete on public.learner_progress from anon, authenticated;

-- The lessons a guest can finish before signing up, and the most XP each one gives.
create or replace function public.guest_lesson_xp(id text)
returns int language sql immutable as $$
  select case id when 'first-circuit' then 15 else 0 end
$$;

-- Merges a guest's progress (the localStorage object) into the caller's row. Safe to call twice: XP comes only
-- from lessons the server knows, a lesson counts once, and the streak keeps the better of the two.
create or replace function public.claim_guest_progress(p jsonb)
returns public.learner_progress
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  cur public.learner_progress;
  g_lessons jsonb := '{}'::jsonb;
  k text; v jsonb; lxp int;
  g_last date; g_count int; g_goal int; g_days date[];
  g_parts text[]; g_answers jsonb;
  merged jsonb; total int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if jsonb_typeof(p) <> 'object' then raise exception 'bad progress'; end if;

  insert into public.learner_progress (user_id) values (uid) on conflict (user_id) do nothing;
  select * into cur from public.learner_progress where user_id = uid for update;

  -- lessons: only known ones, XP capped
  if jsonb_typeof(p -> 'lessons') = 'object' then
    for k, v in select * from jsonb_each(p -> 'lessons') loop
      lxp := public.guest_lesson_xp(k);
      if lxp > 0 and jsonb_typeof(v) = 'object' then
        g_lessons := g_lessons || jsonb_build_object(k, jsonb_build_object(
          'xp', least(lxp, greatest(0, case when jsonb_typeof(v -> 'xp') = 'number' then (v ->> 'xp')::numeric::int else 0 end)),
          'accuracy', least(100, greatest(0, case when jsonb_typeof(v -> 'accuracy') = 'number' then (v ->> 'accuracy')::numeric::int else 0 end)),
          'at', coalesce(v ->> 'at', now()::text)));
      end if;
    end loop;
  end if;
  merged := g_lessons || cur.lessons;                       -- a lesson already on the account wins
  select coalesce(sum((value ->> 'xp')::int), 0) into total from jsonb_each(merged);

  -- streak: a guest's streak is at most a week old; keep whichever is more recent (or longer, on the same day)
  begin g_last := (p #>> '{streak,last}')::date; exception when others then g_last := null; end;
  if g_last is not null and (g_last > current_date + 1 or g_last < current_date - 8) then g_last := null; end if;
  g_count := least(7, greatest(0, case when jsonb_typeof(p #> '{streak,count}') = 'number' then (p #>> '{streak,count}')::numeric::int else 0 end));
  g_goal := case when jsonb_typeof(p #> '{streak,goal}') = 'number' then (p #>> '{streak,goal}')::numeric::int end;
  if g_goal is not null and g_goal not in (3, 7, 14, 30) then g_goal := null; end if;
  begin
    select coalesce(array_agg(distinct d::date order by d::date), '{}') into g_days
      from jsonb_array_elements_text(coalesce(p #> '{streak,days}', '[]'::jsonb)) d
      where d::date between current_date - 14 and current_date + 1;
  exception when others then g_days := '{}'; end;

  select coalesce(array_agg(distinct x order by x), '{}') into g_parts
    from jsonb_array_elements_text(coalesce(p -> 'parts', '[]'::jsonb)) x
    where x in ('battery', 'led', 'resistor', 'wire', 'button', 'breadboard');
  g_answers := case when jsonb_typeof(p -> 'answers') = 'object' then
    (select coalesce(jsonb_object_agg(key, value), '{}'::jsonb) from jsonb_each(p -> 'answers')
      where key in ('goal', 'role', 'age', 'heard', 'level') and jsonb_typeof(value) = 'string' and char_length(value #>> '{}') <= 40)
    else '{}'::jsonb end;

  update public.learner_progress set
    lessons = merged,
    xp = greatest(cur.xp, total),
    level = greatest(cur.level, case when greatest(cur.xp, total) > 0 then 1 + greatest(cur.xp, total) / 120 else 0 end),
    streak_count = case
      when g_last is null then cur.streak_count
      when cur.streak_last is null or g_last > cur.streak_last then g_count
      when g_last = cur.streak_last then greatest(cur.streak_count, g_count)
      else cur.streak_count end,
    streak_last = case when g_last is not null and (cur.streak_last is null or g_last > cur.streak_last) then g_last else cur.streak_last end,
    streak_best = greatest(cur.streak_best, g_count, cur.streak_count),
    streak_goal = coalesce(cur.streak_goal, g_goal),
    active_days = (select coalesce(array_agg(distinct d order by d), '{}') from unnest(cur.active_days || g_days) d where d >= current_date - 14),
    parts = (select coalesce(array_agg(distinct x order by x), '{}') from unnest(cur.parts || g_parts) x),
    answers = g_answers || cur.answers
  where user_id = uid
  returning * into cur;
  return cur;
end $$;
revoke execute on function public.claim_guest_progress(jsonb) from public, anon;
grant execute on function public.claim_guest_progress(jsonb) to authenticated;
