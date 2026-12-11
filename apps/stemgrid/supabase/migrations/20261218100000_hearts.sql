-- Hearts: the daily lesson limit (the agreed reward plan, owner's go-ahead 11 Dec 2026). The same rules live in
-- src/lib/learner.ts (liveHearts()); keep the two in step.
--
--   Every learner gets 3 hearts a day for free: when their day turns (in their own time zone, learner_progress.tz)
--   they are topped back up to 3. Hearts bought on top of that are kept, up to 5 held.
--   A lesson the learner hasn't finished before costs 1 heart, taken when they press Start (start_lesson()). It is
--   paid once: opening the same lesson again, on any day, is free (hearts_paid). A replay of a finished lesson, and
--   the Prologue (first-circuit, the onboarding's lesson), never cost a heart.
--   With no hearts left, new lessons wait until tomorrow, or a heart from the store: 50 Sparks (store_items 'heart',
--   kind 'heart'), at most 2 bought a day.
--   The gate is Start (start_lesson() refuses with 'no hearts') and the lesson page, which sends a learner with none
--   left back to /learn. record_lesson() takes the heart for a new lesson that wasn't started through start_lesson()
--   (an older open page) if there is one, but a finished lesson is always saved: it never refuses one for hearts.
-- Every heart bought or used is written to hearts_ledger (the daily top-up is not).

alter table public.learner_progress
  add column hearts        int    not null default 3 check (hearts between 0 and 5),
  add column hearts_day    date,                                  -- the learner's day the hearts were last topped up
  add column hearts_bought int    not null default 0 check (hearts_bought >= 0),   -- bought on hearts_day
  add column hearts_paid   text[] not null default '{}';          -- lessons a heart has been paid for

create table public.hearts_ledger (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users (id) on delete cascade,
  amount     int  not null check (amount <> 0),
  reason     text not null check (reason in ('buy', 'lesson')),
  ref        text,                                   -- the lesson or the item
  created_at timestamptz not null default now()
);
create index hearts_ledger_user on public.hearts_ledger (user_id, created_at desc);
alter table public.hearts_ledger enable row level security;
create policy "Read own hearts" on public.hearts_ledger
  for select to authenticated using ((select auth.uid()) = user_id);
revoke insert, update, delete, truncate on public.hearts_ledger from anon, authenticated;
revoke all on public.hearts_ledger from anon;

-- ------------------------------------------------------------------ rules
-- the row with its hearts as they stand on day d: a new day tops them up to 3 and clears the day's purchases
create or replace function public.hearts_on(cur public.learner_progress, d date)
returns public.learner_progress language plpgsql immutable set search_path = '' as $$
begin
  if cur.hearts_day is null or d > cur.hearts_day then
    cur.hearts := greatest(cur.hearts, 3);
    cur.hearts_bought := 0;
    cur.hearts_day := d;
  end if;
  return cur;
end $$;

-- does opening this lesson cost a heart? (a new lesson, not the Prologue, not paid for yet)
create or replace function public.heart_due(cur public.learner_progress, p_lesson text)
returns boolean language sql immutable set search_path = '' as $$
  select p_lesson <> 'first-circuit' and not cur.lessons ? p_lesson and not p_lesson = any(cur.hearts_paid)
$$;

-- ------------------------------------------------------------------ the store sells hearts
alter table public.store_items drop constraint store_items_kind_check;
alter table public.store_items add constraint store_items_kind_check check (kind in ('item', 'freeze', 'heart'));
insert into public.store_items (id, section, price, kind) values ('heart', 'power-ups', 50, 'heart');

-- ------------------------------------------------------------------ starting a lesson
-- Pressing Start: takes a heart if the lesson needs one, and says how many are left. Raises 'no hearts' when it
-- needs one and there is none. p_tz as in record_lesson (the device's zone, taken only when it can't move the day).
create or replace function public.start_lesson(p_lesson text, p_tz text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); cur public.learner_progress; paid boolean := false;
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
    cur.hearts_paid := cur.hearts_paid || p_lesson;
    insert into public.hearts_ledger (user_id, amount, reason, ref) values (uid, -1, 'lesson', p_lesson);
    paid := true;
  end if;

  update public.learner_progress set
    tz = cur.tz, hearts = cur.hearts, hearts_day = cur.hearts_day, hearts_bought = cur.hearts_bought, hearts_paid = cur.hearts_paid
  where user_id = uid;
  return jsonb_build_object('hearts', cur.hearts, 'paid', paid);
end $$;
revoke execute on function public.start_lesson(text, text) from public, anon;
grant execute on function public.start_lesson(text, text) to authenticated;

-- ------------------------------------------------------------------ a finished lesson
-- As in 20261210100000_streak_freeze.sql, plus hearts: the day's top-up, and the heart for a new lesson that wasn't
-- paid for at Start, if one is left (a finished lesson is saved either way). Paid lessons drop out of hearts_paid.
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

  -- hearts: a new lesson not paid for at Start takes one now, if there is one
  cur := public.hearts_on(cur, d);
  if public.heart_due(cur, p_lesson) and cur.hearts > 0 then
    cur.hearts := cur.hearts - 1;
    insert into public.hearts_ledger (user_id, amount, reason, ref) values (uid, -1, 'lesson', p_lesson);
  end if;
  cur.hearts_paid := array_remove(cur.hearts_paid, p_lesson);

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
    gap := d - cur.streak_last - 1;
    if gap = 0 then
      cnt := cur.streak_count + 1;
    elsif gap >= 1 and gap <= cur.freezes then
      cur.freezes := cur.freezes - gap;
      cur.frozen_days := cur.frozen_days || array(select generate_series(cur.streak_last + 1, d - 1, interval '1 day')::date);
      insert into public.freeze_ledger (user_id, amount, reason, ref) values (uid, -gap, 'used', d::text);
      cnt := cur.streak_count + 1;
    else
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
    hearts_paid = cur.hearts_paid,
    frozen_days = (select coalesce(array_agg(distinct x order by x), '{}') from unnest(cur.frozen_days) x where x >= d - 13),
    active_days = (select coalesce(array_agg(distinct x order by x), '{}') from unnest(cur.active_days || d) x where x >= d - 13)
  where user_id = uid
  returning * into cur;
  return cur;
end $$;
revoke execute on function public.record_lesson(text, int, int, text) from public, anon;
grant execute on function public.record_lesson(text, int, int, text) to authenticated;

-- ------------------------------------------------------------------ the wallet and buying
create or replace function public.my_wallet()
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); cur public.learner_progress;
begin
  if uid is null then raise exception 'not signed in'; end if;
  insert into public.learner_progress (user_id) values (uid) on conflict (user_id) do nothing;
  select * into cur from public.learner_progress where user_id = uid;
  cur := public.hearts_on(cur, (now() at time zone cur.tz)::date);
  return jsonb_build_object(
    'sparks', cur.sparks,
    'freezes', cur.freezes,
    'hearts', cur.hearts,
    'heartsBought', cur.hearts_bought,
    'owned', (select coalesce(jsonb_agg(item_id order by bought_at), '[]'::jsonb) from public.learner_items where user_id = uid),
    'wearing', cur.wearing);
end $$;
revoke execute on function public.my_wallet() from public, anon;
grant execute on function public.my_wallet() to authenticated;

-- Buys an item for the caller. A one-off item must not be owned yet; a freeze can be bought again while under 5;
-- a heart while under 5 held and under 2 bought today ('limit').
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
  cur := public.hearts_on(cur, (now() at time zone cur.tz)::date);

  if it.kind = 'freeze' then
    if cur.freezes >= 5 then raise exception 'full'; end if;
  elsif it.kind = 'heart' then
    if cur.hearts >= 5 then raise exception 'full'; end if;
    if cur.hearts_bought >= 2 then raise exception 'limit'; end if;
  elsif exists (select 1 from public.learner_items where user_id = uid and item_id = it.id) then
    raise exception 'owned';
  end if;
  if cur.sparks < it.price then raise exception 'not enough sparks'; end if;

  update public.learner_progress set
    sparks = sparks - it.price,
    freezes = freezes + case when it.kind = 'freeze' then 1 else 0 end,
    hearts = cur.hearts + case when it.kind = 'heart' then 1 else 0 end,
    hearts_bought = cur.hearts_bought + case when it.kind = 'heart' then 1 else 0 end,
    hearts_day = cur.hearts_day
  where user_id = uid;
  if it.kind = 'freeze' then
    insert into public.freeze_ledger (user_id, amount, reason, ref) values (uid, 1, 'buy', it.id);
  elsif it.kind = 'heart' then
    insert into public.hearts_ledger (user_id, amount, reason, ref) values (uid, 1, 'buy', it.id);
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
revoke execute on function public.hearts_on(public.learner_progress, date) from public, anon, authenticated;
revoke execute on function public.heart_due(public.learner_progress, text) from public, anon, authenticated;
