-- Lesson attempts: every time a signed-in learner plays a lesson, from opening it to finishing, quitting or walking
-- away. They do two jobs (owner, 14 Dec 2026):
--   * Hearts. A heart now pays for one attempt, not for the lesson for good. Quitting a new lesson (Leave) ends the
--     attempt, and so does walking away: an attempt nobody has touched for 2 hours (seen_at) is abandoned. Starting
--     that lesson again then costs another heart. Reloading the page or coming back within 2 hours carries on the same
--     attempt for free. Replays and the Prologue stay free, as before. Finishing never costs more.
--   * Learning analytics for the team (the console's Learners page): who starts what, where they stop, how long a
--     lesson takes, how many get each step right first time. See analytics_overview() / analytics_lesson() below.
-- learner_progress.hearts_paid stays as a copy of "new lessons with a paid attempt still running" for the app
-- (heartDue() in src/lib/learner.ts); the attempts decide.

create table public.lesson_attempts (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users (id) on delete cascade,
  lesson_id   text not null,
  replay      boolean not null default false,       -- the lesson was already finished when this attempt began
  paid        boolean not null default false,       -- a heart was taken for this attempt
  steps       int check (steps between 1 and 60),   -- the lesson's step count, when the player said
  step        int not null default 0 check (step between 0 and 60),   -- steps completed so far
  started_at  timestamptz not null default now(),
  seen_at     timestamptz not null default now(),   -- last sign of life (opened, a step done)
  finished_at timestamptz,
  quit_at     timestamptz,
  first_try   int,
  total       int,
  -- start: Start on /learn paid a heart; open: the lesson page opened it; finish: only the finish was seen (an older
  -- page); backfill: a lesson finished before attempts were kept (one row each, start = finish)
  source      text not null default 'open' check (source in ('start', 'open', 'finish', 'backfill'))
);
create index lesson_attempts_user on public.lesson_attempts (user_id, lesson_id, started_at desc);
create index lesson_attempts_lesson on public.lesson_attempts (lesson_id, started_at);
create index lesson_attempts_started on public.lesson_attempts (started_at);
alter table public.lesson_attempts enable row level security;
revoke all on public.lesson_attempts from anon, authenticated;
grant all on public.lesson_attempts to service_role;

-- each step's result in an attempt: clean = right first time (null for a step with nothing to answer)
create table public.lesson_step_results (
  attempt_id bigint not null references public.lesson_attempts (id) on delete cascade,
  step       int not null check (step between 0 and 59),
  clean      boolean,
  at         timestamptz not null default now(),
  primary key (attempt_id, step)
);
alter table public.lesson_step_results enable row level security;
revoke all on public.lesson_step_results from anon, authenticated;
grant all on public.lesson_step_results to service_role;

-- ------------------------------------------------------------------ rules
-- an attempt still running: not finished, not quit, touched in the last 2 hours
create or replace function public.open_attempt_id(uid uuid, p_lesson text)
returns bigint language sql stable set search_path = '' as $$
  select a.id from public.lesson_attempts a
  where a.user_id = uid and a.lesson_id = p_lesson and a.finished_at is null and a.quit_at is null
    and a.seen_at > now() - interval '2 hours'
  order by a.started_at desc limit 1
$$;

-- the new lessons with a paid attempt still running (the copy kept in learner_progress.hearts_paid)
create or replace function public.open_paid_lessons(uid uuid)
returns text[] language sql stable set search_path = '' as $$
  select coalesce(array_agg(distinct a.lesson_id order by a.lesson_id), '{}') from public.lesson_attempts a
  where a.user_id = uid and a.paid and a.finished_at is null and a.quit_at is null and a.seen_at > now() - interval '2 hours'
$$;

-- does opening this lesson cost a heart? A new lesson (not the Prologue) with no paid attempt still running.
create or replace function public.heart_due(cur public.learner_progress, p_lesson text)
returns boolean language sql stable set search_path = '' as $$
  select p_lesson <> 'first-circuit' and not cur.lessons ? p_lesson
    and not p_lesson = any(public.open_paid_lessons(cur.user_id))
$$;

revoke execute on function public.open_attempt_id(uuid, text) from public, anon, authenticated;
revoke execute on function public.open_paid_lessons(uuid) from public, anon, authenticated;
revoke execute on function public.heart_due(public.learner_progress, text) from public, anon, authenticated;

-- ------------------------------------------------------------------ Start on /learn
-- As in 20261218100000_hearts.sql: a new lesson costs a heart ('no hearts' when there is none). Now the heart opens
-- an attempt; with one already running (paid, under 2 hours idle) Start is free and carries it on.
create or replace function public.start_lesson(p_lesson text, p_tz text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); cur public.learner_progress; paid boolean := false; aid bigint;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if public.guest_lesson_xp(p_lesson) = 0 then raise exception 'unknown lesson'; end if;

  insert into public.learner_progress (user_id) values (uid) on conflict (user_id) do nothing;
  select * into cur from public.learner_progress where user_id = uid for update;
  cur.tz := public.pick_tz(cur.tz, p_tz);
  cur := public.hearts_on(cur, (now() at time zone cur.tz)::date);

  if public.heart_due(cur, p_lesson) then
    if cur.hearts < 1 then raise exception 'no hearts'; end if;
    cur.hearts := cur.hearts - 1;
    insert into public.hearts_ledger (user_id, amount, reason, ref) values (uid, -1, 'lesson', p_lesson);
    insert into public.lesson_attempts (user_id, lesson_id, paid, source) values (uid, p_lesson, true, 'start');
    paid := true;
  else
    aid := public.open_attempt_id(uid, p_lesson);
    if aid is not null then update public.lesson_attempts set seen_at = now() where id = aid; end if;
  end if;

  update public.learner_progress set
    tz = cur.tz, hearts = cur.hearts, hearts_day = cur.hearts_day, hearts_bought = cur.hearts_bought,
    hearts_paid = public.open_paid_lessons(uid)
  where user_id = uid;
  return jsonb_build_object('hearts', cur.hearts, 'paid', paid);
end $$;
revoke execute on function public.start_lesson(text, text) from public, anon;
grant execute on function public.start_lesson(text, text) to authenticated;

-- ------------------------------------------------------------------ the lesson page opens
-- Carries on the attempt still running, or begins one: a new lesson with no paid attempt running costs a heart here
-- (someone who opened the lesson without Start, e.g. after walking away); 'no hearts' when there is none.
-- Returns { attempt, paid, hearts }.
create or replace function public.open_attempt(p_lesson text, p_steps int, p_tz text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); cur public.learner_progress; aid bigint; was_paid boolean := false;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if public.guest_lesson_xp(p_lesson) = 0 then raise exception 'unknown lesson'; end if;
  if p_steps is not null and (p_steps < 1 or p_steps > 60) then p_steps := null; end if;

  insert into public.learner_progress (user_id) values (uid) on conflict (user_id) do nothing;
  select * into cur from public.learner_progress where user_id = uid for update;
  cur.tz := public.pick_tz(cur.tz, p_tz);
  cur := public.hearts_on(cur, (now() at time zone cur.tz)::date);

  aid := public.open_attempt_id(uid, p_lesson);
  if aid is not null then
    update public.lesson_attempts set seen_at = now(), steps = coalesce(p_steps, steps) where id = aid
      returning paid into was_paid;
  else
    if public.heart_due(cur, p_lesson) then
      if cur.hearts < 1 then raise exception 'no hearts'; end if;
      cur.hearts := cur.hearts - 1;
      insert into public.hearts_ledger (user_id, amount, reason, ref) values (uid, -1, 'lesson', p_lesson);
      was_paid := true;
    end if;
    insert into public.lesson_attempts (user_id, lesson_id, replay, paid, steps, source)
      values (uid, p_lesson, cur.lessons ? p_lesson, was_paid, p_steps, 'open') returning id into aid;
  end if;

  update public.learner_progress set
    tz = cur.tz, hearts = cur.hearts, hearts_day = cur.hearts_day, hearts_bought = cur.hearts_bought,
    hearts_paid = public.open_paid_lessons(uid)
  where user_id = uid;
  return jsonb_build_object('attempt', aid, 'paid', was_paid, 'hearts', cur.hearts);
end $$;
revoke execute on function public.open_attempt(text, int, text) from public, anon;
grant execute on function public.open_attempt(text, int, text) to authenticated;

-- A step done (0-based), and whether it was right first time (null: nothing to answer). Keeps the attempt alive.
create or replace function public.attempt_step(p_attempt bigint, p_step int, p_clean boolean)
returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not signed in'; end if;
  if p_step is null or p_step < 0 or p_step > 59 then raise exception 'bad step'; end if;
  update public.lesson_attempts set step = greatest(step, p_step + 1), seen_at = now()
    where id = p_attempt and user_id = uid and finished_at is null and quit_at is null
      and (steps is null or p_step < steps);
  if found then
    insert into public.lesson_step_results (attempt_id, step, clean) values (p_attempt, p_step, p_clean)
      on conflict (attempt_id, step) do nothing;
  end if;
end $$;
revoke execute on function public.attempt_step(bigint, int, boolean) from public, anon;
grant execute on function public.attempt_step(bigint, int, boolean) to authenticated;

-- Leave: the attempt ends. A heart paid for it is spent; starting the lesson again costs another.
create or replace function public.quit_attempt(p_attempt bigint)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); h int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  update public.lesson_attempts set quit_at = now(), seen_at = now()
    where id = p_attempt and user_id = uid and finished_at is null and quit_at is null;
  update public.learner_progress set hearts_paid = public.open_paid_lessons(uid) where user_id = uid
    returning hearts into h;
  return jsonb_build_object('hearts', h);
end $$;
revoke execute on function public.quit_attempt(bigint) from public, anon;
grant execute on function public.quit_attempt(bigint) to authenticated;

-- the new lessons whose heart is still paid for, as they stand now (the app shows them as free to open)
create or replace function public.my_paid_lessons()
returns text[]
language sql stable security definer set search_path = '' as $$
  select public.open_paid_lessons(auth.uid())
$$;
revoke execute on function public.my_paid_lessons() from public, anon;
grant execute on function public.my_paid_lessons() to authenticated;

-- ------------------------------------------------------------------ a finished lesson
-- As in 20261225100000_streak_no_revive.sql, plus: it finishes the attempt (or records one, from an older page), and a
-- new lesson takes a heart only if that attempt wasn't paid for.
create or replace function public.record_lesson(p_lesson text, p_first_try int, p_total int, p_tz text)
returns public.learner_progress
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  cur public.learner_progress;
  cap int := public.guest_lesson_xp(p_lesson);
  gained int := 0;
  d date;
  gap int; cnt int; won int;
  new_xp int; new_level int;
  earn int := 0; part int; l int;
  aid bigint; was_paid boolean;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if cap = 0 then raise exception 'unknown lesson'; end if;
  if p_total is null or p_total < 1 or p_total > 50 or p_first_try is null or p_first_try < 0 or p_first_try > p_total then
    raise exception 'bad result';
  end if;

  insert into public.learner_progress (user_id) values (uid) on conflict (user_id) do nothing;
  select * into cur from public.learner_progress where user_id = uid for update;

  cur.tz := public.pick_tz(cur.tz, p_tz);
  d := (now() at time zone cur.tz)::date;

  -- the attempt this finishes: the latest one not finished or quit (even if idle a while: they did finish it)
  select a.id, a.paid into aid, was_paid from public.lesson_attempts a
    where a.user_id = uid and a.lesson_id = p_lesson and a.finished_at is null and a.quit_at is null
    order by a.started_at desc limit 1;
  was_paid := coalesce(was_paid, false);

  -- hearts: a new lesson whose attempt wasn't paid for takes one now, if there is one (never refused for hearts)
  cur := public.hearts_on(cur, d);
  if p_lesson <> 'first-circuit' and not cur.lessons ? p_lesson and not was_paid and cur.hearts > 0 then
    cur.hearts := cur.hearts - 1;
    insert into public.hearts_ledger (user_id, amount, reason, ref) values (uid, -1, 'lesson', p_lesson);
    was_paid := true;
  end if;
  if aid is null then
    insert into public.lesson_attempts (user_id, lesson_id, replay, paid, source)
      values (uid, p_lesson, cur.lessons ? p_lesson, was_paid, 'finish') returning id into aid;
  end if;
  update public.lesson_attempts set finished_at = now(), seen_at = now(), first_try = p_first_try, total = p_total,
    paid = was_paid, step = coalesce(steps, step) where id = aid;

  -- a new lesson: XP and Sparks; a replay earns neither
  if not cur.lessons ? p_lesson then
    gained := least(cap, 10 + p_first_try);
    cur.lessons := cur.lessons || jsonb_build_object(p_lesson, jsonb_build_object(
      'xp', gained, 'accuracy', round(100.0 * p_first_try / p_total)::int, 'at', now()));
    insert into public.sparks_ledger (user_id, amount, reason, ref) values (uid, 10, 'lesson', p_lesson);
    earn := 10;
    if p_first_try = p_total then
      insert into public.sparks_ledger (user_id, amount, reason, ref) values (uid, 5, 'perfect', p_lesson);
      earn := earn + 5;
    end if;
  end if;

  -- levels
  new_xp := cur.xp + gained;
  new_level := greatest(cur.level, public.level_for(new_xp));
  for l in greatest(cur.level + 1, 2) .. new_level loop
    insert into public.sparks_ledger (user_id, amount, reason, ref) values (uid, least(100, 10 * l), 'level', l::text);
  end loop;
  earn := earn + public.level_sparks(cur.level, new_level);

  -- the streak: the first lesson of a day moves it on
  if cur.streak_last is null or d > cur.streak_last then
    gap := d - cur.streak_last - 1;                        -- days missed in between (null: the first day ever)
    if gap = 0 and cur.streak_count > 0 then
      cnt := cur.streak_count + 1;
    elsif gap >= 1 and gap <= cur.freezes and cur.streak_count > 0 then   -- frozen: only a streak still running
      cur.freezes := cur.freezes - gap;
      cur.frozen_days := cur.frozen_days || array(select generate_series(cur.streak_last + 1, d - 1, interval '1 day')::date);
      insert into public.freeze_ledger (user_id, amount, reason, ref) values (uid, -gap, 'used', d::text);
      cnt := cur.streak_count + 1;
    else                                                   -- a new streak: milestones and goals start again
      cnt := 1;
      cur.streak_paid := 0;
      cur.goal_floor := 0;
      cur.goal_target := null;
    end if;

    if cur.streak_goal is not null and cur.goal_target is null then
      cur.goal_target := public.goal_target_for(cur.streak_goal, cnt - 1);
    end if;
    if cur.streak_goal is not null and cnt >= cur.goal_target then
      won := least(5 - cur.freezes, public.goal_freezes(cur.streak_goal));
      if won > 0 then
        cur.freezes := cur.freezes + won;
        insert into public.freeze_ledger (user_id, amount, reason, ref) values (uid, won, 'goal', cur.streak_goal::text);
      end if;
      if cur.streak_goal = 30 then
        cur.goal_target := public.goal_target_for(30, cnt);
      else
        cur.goal_floor := cur.streak_goal;
        cur.streak_goal := null;
        cur.goal_target := null;
      end if;
    end if;

    cur.streak_count := cnt;
    cur.streak_last := d;
    cur.streak_best := greatest(cur.streak_best, cnt);
  end if;

  part := public.streak_sparks(cur.streak_count) - public.streak_sparks(cur.streak_paid);
  if part > 0 then
    insert into public.sparks_ledger (user_id, amount, reason, ref) values (uid, part, 'streak', cur.streak_count::text);
    earn := earn + part;
  end if;
  cur.streak_paid := greatest(cur.streak_paid, cur.streak_count);

  update public.learner_progress set
    lessons = cur.lessons,
    xp = new_xp,
    level = new_level,
    sparks = cur.sparks + earn,
    tz = cur.tz,
    streak_count = cur.streak_count,
    streak_last = cur.streak_last,
    streak_best = cur.streak_best,
    streak_paid = cur.streak_paid,
    streak_goal = cur.streak_goal,
    goal_target = cur.goal_target,
    goal_floor = cur.goal_floor,
    freezes = cur.freezes,
    hearts = cur.hearts,
    hearts_day = cur.hearts_day,
    hearts_bought = cur.hearts_bought,
    hearts_paid = public.open_paid_lessons(uid),
    frozen_days = (select coalesce(array_agg(distinct x order by x), '{}') from unnest(cur.frozen_days) x where x >= d - 13),
    active_days = (select coalesce(array_agg(distinct x order by x), '{}') from unnest(cur.active_days || d) x where x >= d - 13)
  where user_id = uid
  returning * into cur;
  return cur;
end $$;
revoke execute on function public.record_lesson(text, int, int, text) from public, anon;
grant execute on function public.record_lesson(text, int, int, text) to authenticated;

-- ------------------------------------------------------------------ what happened before attempts were kept
create or replace function public.try_timestamptz(s text)
returns timestamptz language plpgsql immutable set search_path = '' as $$
begin return s::timestamptz; exception when others then return null; end $$;
revoke execute on function public.try_timestamptz(text) from public, anon, authenticated;

-- every lesson already finished: one finished attempt, at the time it was first finished
insert into public.lesson_attempts (user_id, lesson_id, started_at, seen_at, finished_at, source)
select lp.user_id, e.key, t, t, t, 'backfill'
from public.learner_progress lp
cross join lateral jsonb_each(lp.lessons) e
cross join lateral (select coalesce(public.try_timestamptz(e.value ->> 'at'), lp.updated_at) t) x;

-- hearts already paid for a new lesson: a paid attempt from when the heart was taken (2 hours idle ends it, as now)
insert into public.lesson_attempts (user_id, lesson_id, paid, started_at, seen_at, source)
select lp.user_id, l, true, coalesce(h.at, lp.updated_at), coalesce(h.at, lp.updated_at), 'start'
from public.learner_progress lp
cross join lateral unnest(lp.hearts_paid) l
left join lateral (select max(created_at) at from public.hearts_ledger hl
                   where hl.user_id = lp.user_id and hl.reason = 'lesson' and hl.ref = l) h on true
where not lp.lessons ? l;
update public.learner_progress lp set hearts_paid = public.open_paid_lessons(lp.user_id) where hearts_paid <> '{}';

-- ------------------------------------------------------------------ the weekly email counts replays too
-- As in 20261226100000_parent_consent_fixes.sql; the weekly email now goes when they finished any lesson in the last
-- 7 days (a replay included), not only a new one.
create or replace function public.mail_schedule()
returns int language plpgsql security definer set search_path = '' as $$
declare
  r record; n int := 0;
  aud text; ld date; lh int; dow int; away int; wk int; wkind text;
begin
  for r in
    select lp.user_id, coalesce(lp.tz, 'Asia/Kolkata') tz, lp.streak_count, lp.streak_last, lp.lessons, ms.remind_hour
    from public.learner_progress lp join public.profiles p on p.id = lp.user_id
    left join public.mail_settings ms on ms.user_id = lp.user_id
    where p.onboarded
  loop
    aud := public.mail_audience(r.user_id);
    continue when aud is null;
    ld := (now() at time zone r.tz)::date;
    lh := extract(hour from now() at time zone r.tz);
    dow := extract(dow from now() at time zone r.tz);
    away := ld - r.streak_last;

    -- 06 streak on the line: 9 PM, a streak of 3+ still alive and today's lesson not done (adults only)
    if aud = 'learner' and lh = 21 and r.streak_count >= 3 and r.streak_last = ld - 1 then
      perform public.mail_queue(r.user_id, 'streak_danger', aud, format('streak_danger:%s:%s', r.user_id, ld),
        jsonb_build_object('days', r.streak_count, 'last', r.streak_last));
      n := n + 1;
    end if;

    -- 11 / 12 the week: Sunday 6 PM (a parent's at the time they picked), if they did a lesson in the last 7 days
    wk := 18; wkind := 'weekly';
    if aud = 'parent' then wk := coalesce(r.remind_hour, 18); wkind := 'parent_weekly'; end if;
    if dow = 0 and lh = wk and exists (
      select 1 from public.lesson_attempts a
      where a.user_id = r.user_id and a.finished_at > now() - interval '7 days') then
      perform public.mail_queue(r.user_id, wkind, aud,
        format('weekly:%s:%s', r.user_id, ld), '{}'::jsonb);
      n := n + 1;
    end if;

    -- 13 / 14 / 15 comebacks: 3, 7 and 30 days after their last lesson day
    if away = 3 and lh = 18 then
      perform public.mail_queue(r.user_id, 'comeback_3', aud, format('comeback_3:%s:%s', r.user_id, r.streak_last),
        jsonb_build_object('last', r.streak_last)); n := n + 1;
    elsif away = 7 and lh = 10 then
      perform public.mail_queue(r.user_id, 'comeback_7', aud, format('comeback_7:%s:%s', r.user_id, r.streak_last),
        jsonb_build_object('last', r.streak_last)); n := n + 1;
    elsif away = 30 and lh = 19 then
      perform public.mail_queue(r.user_id, 'farewell', aud, format('farewell:%s:%s', r.user_id, r.streak_last),
        jsonb_build_object('last', r.streak_last)); n := n + 1;
    end if;
  end loop;

  -- 03 again: one reminder to a parent who hasn't approved 48 hours after the email
  for r in
    select c.user_id, c.sent_at, c.parent_email from public.parent_consents c
    where c.approved_at is null and c.sent_at < now() - interval '48 hours' and c.sent_at > now() - interval '14 days'
  loop
    perform public.mail_queue(r.user_id, 'parent_reminder', 'parent', format('parent_reminder:%s:%s', r.user_id, lower(r.parent_email::text)), '{}'::jsonb);
  end loop;
  return n;
end $$;

-- ------------------------------------------------------------------ learning analytics (the console, service role only)
-- Days are India's (Asia/Kolkata), the team's. An attempt "abandoned" is one not finished or quit and idle 2 hours.
-- The numbers are counts only: nothing here names a learner.

-- the platform over the last p_days days (7 to 365): totals, activity, a day-by-day series, retention, every lesson's
-- funnel, the Sparks economy, streaks, levels, who the learners are, and Max's emails
create or replace function public.analytics_overview(p_days int default 30)
returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  zone constant text := 'Asia/Kolkata';
  today date := (now() at time zone 'Asia/Kolkata')::date;
  nd int := least(greatest(coalesce(p_days, 30), 7), 365);
  d0 date;
  since timestamptz;
  idle constant interval := interval '2 hours';
  out jsonb;
begin
  d0 := today - (nd - 1);
  since := d0::timestamp at time zone zone;

  with
  users as (select u.id, (u.created_at at time zone zone)::date joined from auth.users u),
  act as (
    select distinct a.user_id, (v.t at time zone zone)::date as day
    from public.lesson_attempts a cross join lateral (values (a.started_at), (a.finished_at)) v(t)
    where v.t is not null),
  days as (select g::date as day from generate_series(d0, today, interval '1 day') g),
  joined_by as (select joined as day, count(*) c from users where joined >= d0 group by 1),
  active_by as (select day, count(*) c from act where day >= d0 group by 1),
  finished_by as (select (finished_at at time zone zone)::date as day, count(*) c from public.lesson_attempts
                  where finished_at >= since group by 1),
  quit_by as (select (quit_at at time zone zone)::date as day, count(*) c from public.lesson_attempts
              where quit_at >= since group by 1),
  lessons as (
    select 'first-circuit'::text id, 0 universe, -1 position, 'Your first circuit'::text title, 'Prologue'::text world,
           'lesson'::text kind, 'live'::text status
    union all
    select l.id, l.universe, l.position, l.title, u.world, l.kind, l.status
    from public.course_lessons l join public.course_universes u on u.n = l.universe
    where l.status <> 'draft'),
  live as (
    select lp.user_id, lp.level, case when lp.streak_last is not null
      and (now() at time zone coalesce(lp.tz, zone))::date - lp.streak_last - 1 <= lp.freezes then lp.streak_count else 0 end streak
    from public.learner_progress lp where lp.lessons <> '{}'::jsonb)
  select jsonb_build_object(
    'days', nd, 'from', d0, 'to', today,
    'totals', jsonb_build_object(
      'accounts', (select count(*) from users),
      'joined', (select count(*) from users where joined >= d0),
      'onboarded', (select count(*) from public.profiles where onboarded),
      'learners', (select count(*) from public.learner_progress where lessons <> '{}'::jsonb),
      'under18', (select count(*) from public.profiles where age < 18),
      'under18_approved', (select count(*) from public.profiles p join public.parent_consents c on c.user_id = p.id
                           where p.age < 18 and c.approved_at is not null)),
    'active', jsonb_build_object(
      'today', (select count(distinct user_id) from act where day = today),
      'week', (select count(distinct user_id) from act where day > today - 7),
      'month', (select count(distinct user_id) from act where day > today - 30)),
    'series', (select jsonb_agg(jsonb_build_object(
        'day', d.day, 'joined', coalesce(j.c, 0), 'active', coalesce(a.c, 0), 'finished', coalesce(f.c, 0), 'quit', coalesce(q.c, 0))
        order by d.day)
      from days d left join joined_by j on j.day = d.day left join active_by a on a.day = d.day
      left join finished_by f on f.day = d.day left join quit_by q on q.day = d.day),
    'retention', (select jsonb_agg(jsonb_build_object('after', k, 'eligible', e, 'returned', r) order by k) from (
        select kk.k, count(*) e,
               count(*) filter (where exists (select 1 from act where act.user_id = u.id and act.day >= u.joined + kk.k)) r
        from (values (1), (7), (30)) kk(k) join users u on u.joined <= today - kk.k
        group by kk.k) x),
    'lessons', (select jsonb_agg(jsonb_build_object(
        'id', x.id, 'universe', x.universe, 'world', x.world, 'title', x.title, 'kind', x.kind, 'status', x.status,
        'done', p.done, 'accuracy', p.acc,
        'started', s.started, 'finished', s.finished, 'quit', s.quit, 'abandoned', s.abandoned, 'open', s.open,
        'replays', s.replays, 'minutes', round(s.minutes::numeric, 1))
        order by x.universe, x.position)
      from lessons x
      left join lateral (
        select count(*) filter (where a.source <> 'backfill') started,
               count(*) filter (where a.finished_at is not null) finished,
               count(*) filter (where a.quit_at is not null) quit,
               count(*) filter (where a.finished_at is null and a.quit_at is null and a.seen_at <= now() - idle) abandoned,
               count(*) filter (where a.finished_at is null and a.quit_at is null and a.seen_at > now() - idle) open,
               count(*) filter (where a.replay) replays,
               percentile_cont(0.5) within group (order by extract(epoch from a.finished_at - a.started_at) / 60)
                 filter (where a.finished_at is not null and a.source in ('start', 'open')) minutes
        from public.lesson_attempts a where a.lesson_id = x.id and a.started_at >= since) s on true
      left join lateral (
        select count(*) done, round(avg(public.try_int(lp.lessons -> x.id ->> 'accuracy'))) acc
        from public.learner_progress lp where lp.lessons ? x.id) p on true),
    'sparks', (select coalesce(jsonb_agg(jsonb_build_object('reason', reason, 'earned', earned, 'spent', spent) order by reason), '[]')
      from (select reason, coalesce(sum(amount) filter (where amount > 0), 0) earned, coalesce(-sum(amount) filter (where amount < 0), 0) spent
            from public.sparks_ledger where created_at >= since group by reason) x),
    'hearts', jsonb_build_object(
      'used', (select coalesce(-sum(amount), 0) from public.hearts_ledger where reason = 'lesson' and created_at >= since),
      'bought', (select coalesce(sum(amount), 0) from public.hearts_ledger where reason = 'buy' and created_at >= since),
      'emptied', (select count(*) from (select user_id, (created_at at time zone zone)::date from public.hearts_ledger
                  where reason = 'lesson' and created_at >= since group by 1, 2 having -sum(amount) >= 3) z)),
    'freezes', jsonb_build_object(
      'won', (select coalesce(sum(amount), 0) from public.freeze_ledger where reason = 'goal' and created_at >= since),
      'bought', (select coalesce(sum(amount), 0) from public.freeze_ledger where reason = 'buy' and created_at >= since),
      'used', (select coalesce(-sum(amount), 0) from public.freeze_ledger where reason = 'used' and created_at >= since)),
    'store', (select coalesce(jsonb_agg(jsonb_build_object('item', item_id, 'sold', c, 'sparks', s) order by c desc), '[]')
      from (select item_id, count(*) c, sum(price) s from public.learner_items where bought_at >= since group by item_id) x),
    'streaks', (select jsonb_agg(jsonb_build_object('label', b.lbl, 'learners', coalesce(y.c, 0)) order by b.o)
      from (values (0, '0'), (1, '1–2'), (2, '3–6'), (3, '7–13'), (4, '14–29'), (5, '30+')) b(o, lbl)
      left join (select case when streak = 0 then 0 when streak < 3 then 1 when streak < 7 then 2 when streak < 14 then 3
                             when streak < 30 then 4 else 5 end o, count(*) c from live group by 1) y on y.o = b.o),
    'levels', (select jsonb_agg(jsonb_build_object('label', b.lbl, 'learners', coalesce(y.c, 0)) order by b.o)
      from (values (1, '1'), (2, '2'), (3, '3'), (4, '4'), (5, '5'), (6, '6–9'), (10, '10+')) b(o, lbl)
      left join (select case when level < 6 then greatest(level, 1) when level < 10 then 6 else 10 end o, count(*) c
                 from live group by 1) y on y.o = b.o),
    'ages', (select jsonb_agg(jsonb_build_object('label', b.lbl, 'people', coalesce(y.c, 0)) order by b.o)
      from (values (0, 'Under 13'), (1, '13–17'), (2, '18+'), (3, 'Not given')) b(o, lbl)
      left join (select case when age is null then 3 when age < 13 then 0 when age < 18 then 1 else 2 end o, count(*) c
                 from public.profiles where onboarded group by 1) y on y.o = b.o),
    'occupations', (select coalesce(jsonb_agg(jsonb_build_object('label', coalesce(occupation, 'Not given'), 'people', c) order by c desc), '[]')
      from (select occupation, count(*) c from public.profiles where onboarded group by 1) x),
    'mail', (select coalesce(jsonb_agg(jsonb_build_object('kind', kind, 'sent', c) order by c desc), '[]')
      from (select kind, count(*) c from public.mail_outbox where status = 'sent' and sent_at >= since group by kind) x)
  ) into out;
  return out;
end $$;

create or replace function public.try_int(s text)
returns int language plpgsql immutable set search_path = '' as $$
begin return s::numeric::int; exception when others then return null; end $$;
revoke execute on function public.try_int(text) from public, anon, authenticated;

-- one lesson over the last p_days days: its funnel, and step by step how many reached it, how many stopped there
-- (quit or walked away) and how many got it right first time
create or replace function public.analytics_lesson(p_lesson text, p_days int default 30)
returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  nd int := least(greatest(coalesce(p_days, 30), 7), 365);
  since timestamptz := (((now() at time zone 'Asia/Kolkata')::date - (nd - 1))::timestamp at time zone 'Asia/Kolkata');
  idle constant interval := interval '2 hours';
  l record;
  out jsonb;
begin
  if p_lesson = 'first-circuit' then
    select 'first-circuit' id, 'Your first circuit' title, 'Prologue' world, 0 universe, 'lesson' kind, null::jsonb steps into l;
  else
    select c.id, c.title, u.world, c.universe, c.kind, c.steps into l
    from public.course_lessons c join public.course_universes u on u.n = c.universe where c.id = p_lesson;
    if not found then return null; end if;
  end if;

  with att as (select * from public.lesson_attempts a where a.lesson_id = p_lesson and a.started_at >= since and a.source in ('start', 'open')),
  stopped as (select * from att where finished_at is null and (quit_at is not null or seen_at <= now() - idle))
  select jsonb_build_object(
    'id', l.id, 'title', l.title, 'world', l.world, 'universe', l.universe, 'kind', l.kind, 'days', nd,
    'started', (select count(*) from att),
    'finished', (select count(*) from att where finished_at is not null),
    'quit', (select count(*) from att where quit_at is not null),
    'abandoned', (select count(*) from att where finished_at is null and quit_at is null and seen_at <= now() - idle),
    'replays', (select count(*) from att where replay),
    'paid', (select count(*) from att where paid),
    'minutes', (select round((percentile_cont(0.5) within group (order by extract(epoch from finished_at - started_at) / 60))::numeric, 1)
                from att where finished_at is not null),
    'steps', (select coalesce(jsonb_agg(jsonb_build_object(
        'i', s.i - 1,
        'kind', s.v ->> 'kind',
        'label', left(coalesce(s.v ->> 'say', s.v ->> 'ask', ''), 120),
        'reached', (select count(*) from att where finished_at is not null or step >= s.i - 1),
        'stopped', (select count(*) from stopped where step = s.i - 1),
        'answered', (select count(*) from public.lesson_step_results r join att on att.id = r.attempt_id
                     where r.step = s.i - 1 and r.clean is not null),
        'clean', (select count(*) from public.lesson_step_results r join att on att.id = r.attempt_id
                  where r.step = s.i - 1 and r.clean))
        order by s.i), '[]')
      from jsonb_array_elements(coalesce(l.steps, '[]'::jsonb)) with ordinality s(v, i))
  ) into out;
  return out;
end $$;

revoke execute on function public.analytics_overview(int) from public, anon, authenticated;
revoke execute on function public.analytics_lesson(text, int) from public, anon, authenticated;
grant execute on function public.analytics_overview(int), public.analytics_lesson(text, int) to service_role;
