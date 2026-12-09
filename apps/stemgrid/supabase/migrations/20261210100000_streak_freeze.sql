-- Streak freezes, streak goals that pay them, and the learner's own day worked out on the server.
-- The same rules live in src/lib/learner.ts (advance()); keep the two in step.
--
--   The day:   the server works out the learner's "today" from their time zone (learner_progress.tz). The app only
--              says which time zone it is in; a new one is taken only at a moment when it shows the same date as
--              the old one, so changing time zones can never add or win back a day. The client's date is never used.
--   Freezes:   a learner holds at most 5. A missed day uses one, automatically, when they next finish a lesson
--              (one per missed day); the streak carries on but a frozen day doesn't add to it. If they missed more
--              days than they hold, the streak starts again and the freezes are kept.
--   Goals:     reaching the streak goal they chose pays freezes: 3 days 0, 7 days 1, 14 days 2, 30 days 4.
--              Then they pick a bigger goal (goal_floor); after 30 it carries on at 30 by itself (60, 90 ...).
--              A goal is reached when the streak count reaches goal_target. A streak that starts again resets both.
--   The store: a freeze costs 200 Sparks (store_items 'streak-freeze', kind 'freeze').
-- Every freeze won, bought or used is written to freeze_ledger.

alter table public.learner_progress
  add column tz          text   not null default 'Asia/Kolkata',
  add column freezes     int    not null default 0 check (freezes between 0 and 5),
  add column frozen_days date[] not null default '{}',     -- days a freeze covered (the last two weeks)
  add column goal_target int,                                -- the streak count that completes the current goal
  add column goal_floor  int    not null default 0;          -- the last goal reached in this streak: the next must be bigger

create table public.freeze_ledger (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users (id) on delete cascade,
  amount     int  not null check (amount <> 0),
  reason     text not null check (reason in ('goal', 'buy', 'used')),
  ref        text,                                   -- the goal, the item, or the day the freezes were used on
  created_at timestamptz not null default now()
);
create index freeze_ledger_user on public.freeze_ledger (user_id, created_at desc);
alter table public.freeze_ledger enable row level security;
create policy "Read own freezes" on public.freeze_ledger
  for select to authenticated using ((select auth.uid()) = user_id);
revoke insert, update, delete, truncate on public.freeze_ledger from anon, authenticated;
revoke all on public.freeze_ledger from anon;

-- ------------------------------------------------------------------ rules
create or replace function public.goal_freezes(g int)
returns int language sql immutable set search_path = '' as $$
  select case g when 7 then 1 when 14 then 2 when 30 then 4 else 0 end
$$;

-- the streak count that completes a goal of g days, for a streak now at n: the next multiple of g above n
create or replace function public.goal_target_for(g int, n int)
returns int language sql immutable set search_path = '' as $$
  select g * (greatest(n, 0) / g + 1)
$$;

-- the time zone to use: the new one only when it is a real zone that shows the same date as the old one right now
create or replace function public.pick_tz(cur text, want text)
returns text language plpgsql stable set search_path = '' as $$
begin
  if want is null or want = cur or char_length(want) > 64 then return cur; end if;
  if not exists (select 1 from pg_catalog.pg_timezone_names where name = want) then return cur; end if;
  if (now() at time zone want)::date <> (now() at time zone cur)::date then return cur; end if;
  return want;
end $$;

-- the streak as it stands on day d: still alive if the days missed since the last one can all be frozen
create or replace function public.live_streak(cur public.learner_progress, d date)
returns int language sql immutable set search_path = '' as $$
  select case when cur.streak_last is null then 0
              when d - cur.streak_last - 1 <= cur.freezes then cur.streak_count
              else 0 end
$$;

-- ------------------------------------------------------------------ the store sells freezes
alter table public.store_items
  add column kind text not null default 'item' check (kind in ('item', 'freeze'));   -- freeze: bought again and again
insert into public.store_items (id, section, price, kind) values ('streak-freeze', 'power-ups', 200, 'freeze');

-- ------------------------------------------------------------------ a finished lesson
-- As before (known lessons only, XP and Sparks once, replays keep the streak going), now with the learner's own day
-- from their time zone, streak freezes and streak goals.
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
    if gap = 0 then
      cnt := cur.streak_count + 1;
    elsif gap >= 1 and gap <= cur.freezes then            -- frozen: the streak carries on, the missed days don't add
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

    -- the goal: reaching it pays freezes; then a bigger goal (30 carries on at 30)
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

  -- streak milestones (Sparks)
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
    frozen_days = (select coalesce(array_agg(distinct x order by x), '{}') from unnest(cur.frozen_days) x where x >= d - 13),
    active_days = (select coalesce(array_agg(distinct x order by x), '{}') from unnest(cur.active_days || d) x where x >= d - 13)
  where user_id = uid
  returning * into cur;
  return cur;
end $$;
revoke execute on function public.record_lesson(text, int, int, text) from public, anon;
grant execute on function public.record_lesson(text, int, int, text) to authenticated;

-- The old call (with the app's date) still works while an older page is open, but its date is ignored now.
create or replace function public.record_lesson(p_lesson text, p_first_try int, p_total int, p_day date)
returns public.learner_progress
language sql security definer set search_path = '' as $$
  select public.record_lesson(p_lesson, p_first_try, p_total, null::text)
$$;
revoke execute on function public.record_lesson(text, int, int, date) from public, anon;
grant execute on function public.record_lesson(text, int, int, date) to authenticated;

-- ------------------------------------------------------------------ choosing a streak goal
-- One of 3 / 7 / 14 / 30, bigger than the last goal reached in this streak; a goal already running can only be raised.
create or replace function public.set_streak_goal(g int)
returns public.learner_progress
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  cur public.learner_progress;
  n int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if g is null or g not in (3, 7, 14, 30) then raise exception 'bad goal'; end if;

  insert into public.learner_progress (user_id) values (uid) on conflict (user_id) do nothing;
  select * into cur from public.learner_progress where user_id = uid for update;

  n := public.live_streak(cur, (now() at time zone cur.tz)::date);
  if n = 0 then cur.goal_floor := 0; end if;               -- the streak has gone out: any goal again
  if g <= cur.goal_floor and g <> 30 then raise exception 'goal too small'; end if;
  if cur.streak_goal is not null and g < cur.streak_goal then raise exception 'goal too small'; end if;
  if cur.streak_goal = g then return cur; end if;

  update public.learner_progress set
    streak_goal = g,
    goal_target = public.goal_target_for(g, n),
    goal_floor = cur.goal_floor
  where user_id = uid
  returning * into cur;
  return cur;
end $$;
revoke execute on function public.set_streak_goal(int) from public, anon;
grant execute on function public.set_streak_goal(int) to authenticated;

-- ------------------------------------------------------------------ the wallet and buying
create or replace function public.my_wallet()
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); cur public.learner_progress;
begin
  if uid is null then raise exception 'not signed in'; end if;
  insert into public.learner_progress (user_id) values (uid) on conflict (user_id) do nothing;
  select * into cur from public.learner_progress where user_id = uid;
  return jsonb_build_object(
    'sparks', cur.sparks,
    'freezes', cur.freezes,
    'owned', (select coalesce(jsonb_agg(item_id order by bought_at), '[]'::jsonb) from public.learner_items where user_id = uid),
    'wearing', cur.wearing);
end $$;
revoke execute on function public.my_wallet() from public, anon;
grant execute on function public.my_wallet() to authenticated;

-- Buys an item for the caller. A one-off item must not be owned yet; a freeze can be bought again while under 5.
create or replace function public.buy_item(p_item text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); cur public.learner_progress; it public.store_items;
begin
  if uid is null then raise exception 'not signed in'; end if;
  select * into it from public.store_items where id = p_item and active;
  if not found then raise exception 'unknown item'; end if;

  insert into public.learner_progress (user_id) values (uid) on conflict (user_id) do nothing;
  select * into cur from public.learner_progress where user_id = uid for update;

  if it.kind = 'freeze' then
    if cur.freezes >= 5 then raise exception 'full'; end if;
  elsif exists (select 1 from public.learner_items where user_id = uid and item_id = it.id) then
    raise exception 'owned';
  end if;
  if cur.sparks < it.price then raise exception 'not enough sparks'; end if;

  update public.learner_progress set
    sparks = sparks - it.price,
    freezes = freezes + case when it.kind = 'freeze' then 1 else 0 end
  where user_id = uid;
  if it.kind = 'freeze' then
    insert into public.freeze_ledger (user_id, amount, reason, ref) values (uid, 1, 'buy', it.id);
  else
    insert into public.learner_items (user_id, item_id, price) values (uid, it.id, it.price);
  end if;
  if it.price > 0 then
    insert into public.sparks_ledger (user_id, amount, reason, ref) values (uid, -it.price, 'buy', it.id);
  end if;
  return public.my_wallet();
end $$;
revoke execute on function public.buy_item(text) from public, anon;
grant execute on function public.buy_item(text) to authenticated;

-- the rule helpers are only for these functions
revoke execute on function public.pick_tz(text, text) from public, anon, authenticated;
revoke execute on function public.live_streak(public.learner_progress, date) from public, anon, authenticated;
