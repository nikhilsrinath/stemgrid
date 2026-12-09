-- A guest's progress is claimed once per account, and it can only be what a guest can really do.
--
-- A guest plays only the onboarding lesson (first-circuit) before signing up, so a guest copy holds at most that
-- one lesson and a one-day streak. Before this, claim_guest_progress() could be called again and again with a
-- made-up streak (1 day, then 7 days, ...) and paid the streak milestones every time. Now:
--   * the first call merges and marks the account (guest_claimed); every later call changes nothing;
--   * only first-circuit is taken from the guest copy;
--   * the guest's streak counts as at most 1 day, so it can never pay a streak milestone.
-- Keeps the Sparks rules of 20261209100000_sparks_and_levels.sql.

alter table public.learner_progress
  add column guest_claimed boolean not null default false;

-- accounts that already have the onboarding lesson have nothing left to claim
update public.learner_progress set guest_claimed = true where lessons ? 'first-circuit';

create or replace function public.claim_guest_progress(p jsonb)
returns public.learner_progress
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  cur public.learner_progress;
  g_lessons jsonb := '{}'::jsonb;
  v jsonb; lxp int;
  g_last date; g_count int; g_goal int; g_days date[];
  g_parts text[]; g_answers jsonb;
  merged jsonb; total int;
  new_xp int; new_level int; new_count int; new_last date; paid int;
  earn int := 0; part int; l int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if jsonb_typeof(p) <> 'object' then raise exception 'bad progress'; end if;

  insert into public.learner_progress (user_id) values (uid) on conflict (user_id) do nothing;
  select * into cur from public.learner_progress where user_id = uid for update;

  -- once per account: a second claim changes nothing
  if cur.guest_claimed then return cur; end if;

  -- the one lesson a guest can play, XP capped
  v := p #> '{lessons,first-circuit}';
  lxp := public.guest_lesson_xp('first-circuit');
  if jsonb_typeof(v) = 'object' then
    g_lessons := jsonb_build_object('first-circuit', jsonb_build_object(
      'xp', least(lxp, greatest(0, case when jsonb_typeof(v -> 'xp') = 'number' then (v ->> 'xp')::numeric::int else 0 end)),
      'accuracy', least(100, greatest(0, case when jsonb_typeof(v -> 'accuracy') = 'number' then (v ->> 'accuracy')::numeric::int else 0 end)),
      'at', coalesce(v ->> 'at', now()::text)));
  end if;
  merged := g_lessons || cur.lessons;                       -- a lesson already on the account wins
  select coalesce(sum((value ->> 'xp')::int), 0) into total from jsonb_each(merged);

  -- Sparks for the lesson, if it is new to the account
  if g_lessons ? 'first-circuit' and not cur.lessons ? 'first-circuit' then
    insert into public.sparks_ledger (user_id, amount, reason, ref) values (uid, 10, 'lesson', 'first-circuit');
    earn := earn + 10;
    if (g_lessons #>> '{first-circuit,accuracy}')::int = 100 then
      insert into public.sparks_ledger (user_id, amount, reason, ref) values (uid, 5, 'perfect', 'first-circuit');
      earn := earn + 5;
    end if;
  end if;

  -- streak: a guest has practised on one day at most
  begin g_last := (p #>> '{streak,last}')::date; exception when others then g_last := null; end;
  if g_last is not null and (g_last > current_date + 1 or g_last < current_date - 8) then g_last := null; end if;
  g_count := least(1, greatest(0, case when jsonb_typeof(p #> '{streak,count}') = 'number' then (p #>> '{streak,count}')::numeric::int else 0 end));
  if g_last is null then g_count := 0; end if;
  g_goal := case when jsonb_typeof(p #> '{streak,goal}') = 'number' then (p #>> '{streak,goal}')::numeric::int end;
  if g_goal is not null and g_goal not in (3, 7, 14, 30) then g_goal := null; end if;
  g_days := case when g_last is not null and g_count = 1 then array[g_last] else '{}'::date[] end;

  select coalesce(array_agg(distinct x order by x), '{}') into g_parts
    from jsonb_array_elements_text(case when jsonb_typeof(p -> 'parts') = 'array' then p -> 'parts' else '[]'::jsonb end) x
    where x in ('battery', 'led', 'resistor', 'wire', 'button', 'breadboard');
  g_answers := case when jsonb_typeof(p -> 'answers') = 'object' then
    (select coalesce(jsonb_object_agg(key, value), '{}'::jsonb) from jsonb_each(p -> 'answers')
      where key in ('goal', 'role', 'age', 'heard', 'level') and jsonb_typeof(value) = 'string' and char_length(value #>> '{}') <= 40)
    else '{}'::jsonb end;

  -- levels
  new_xp := greatest(cur.xp, total);
  new_level := greatest(cur.level, public.level_for(new_xp));
  for l in greatest(cur.level + 1, 2) .. new_level loop
    insert into public.sparks_ledger (user_id, amount, reason, ref) values (uid, least(100, 10 * l), 'level', l::text);
  end loop;
  earn := earn + public.level_sparks(cur.level, new_level);

  -- the streak after the merge, and its milestones (a 1-day guest streak never reaches one, but keep the sum honest)
  new_count := case
    when g_count = 0 then cur.streak_count
    when cur.streak_last is null or g_last > cur.streak_last then g_count
    else cur.streak_count end;
  new_last := case when g_count = 1 and (cur.streak_last is null or g_last > cur.streak_last) then g_last else cur.streak_last end;
  paid := least(cur.streak_paid, new_count);
  part := public.streak_sparks(new_count) - public.streak_sparks(paid);
  if part > 0 then
    insert into public.sparks_ledger (user_id, amount, reason, ref) values (uid, part, 'streak', new_count::text);
    earn := earn + part;
  end if;

  update public.learner_progress set
    lessons = merged,
    xp = new_xp,
    level = new_level,
    sparks = cur.sparks + earn,
    streak_count = new_count,
    streak_last = new_last,
    streak_best = greatest(cur.streak_best, new_count),
    streak_paid = greatest(paid, new_count),
    streak_goal = coalesce(cur.streak_goal, g_goal),
    active_days = (select coalesce(array_agg(distinct d order by d), '{}') from unnest(cur.active_days || g_days) d where d >= current_date - 14),
    parts = (select coalesce(array_agg(distinct x order by x), '{}') from unnest(cur.parts || g_parts) x),
    answers = g_answers || cur.answers,
    guest_claimed = true
  where user_id = uid
  returning * into cur;
  return cur;
end $$;
revoke execute on function public.claim_guest_progress(jsonb) from public, anon;
grant execute on function public.claim_guest_progress(jsonb) to authenticated;
