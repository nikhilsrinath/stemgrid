-- A streak that has gone out stays out: buying streak freezes afterwards no longer brings it back.
-- The same rules live in src/lib/learner.ts (advance(), settleStreak()); keep the two in step.
--
-- Before this, nothing checked when a freeze was got. A 20-day streak with 0 freezes and 3 missed days showed 0, but
-- buying 3 freezes in the store showed 20 again, and the next lesson made it 21 (paid streak repair, which the reward
-- plan leaves out). Now:
--   * settle_streak() ends a streak that is already out (more days missed than freezes held): the count goes to 0 and
--     the milestones and goal start again, as record_lesson() does. streak_last is kept, for the comeback emails.
--   * buy_item() settles the streak before it adds a freeze, so a freeze bought then protects the next streak.
--   * record_lesson() only spends freezes on a streak still running (streak_count > 0).
--   * rows already brought back by a freeze bought too late are settled once, below.

create or replace function public.settle_streak(cur public.learner_progress, d date)
returns public.learner_progress language plpgsql immutable set search_path = '' as $$
begin
  if cur.streak_count > 0 and cur.streak_last is not null and d - cur.streak_last - 1 > cur.freezes then
    cur.streak_count := 0;
    cur.streak_paid := 0;
    cur.goal_floor := 0;
    cur.goal_target := null;
  end if;
  return cur;
end $$;
revoke execute on function public.settle_streak(public.learner_progress, date) from public, anon, authenticated;

-- ------------------------------------------------------------------ a finished lesson
-- As in 20261218100000_hearts.sql; the only change: freezes are used only while the streak is still running.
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
    hearts_paid = cur.hearts_paid,
    frozen_days = (select coalesce(array_agg(distinct x order by x), '{}') from unnest(cur.frozen_days) x where x >= d - 13),
    active_days = (select coalesce(array_agg(distinct x order by x), '{}') from unnest(cur.active_days || d) x where x >= d - 13)
  where user_id = uid
  returning * into cur;
  return cur;
end $$;
revoke execute on function public.record_lesson(text, int, int, text) from public, anon;
grant execute on function public.record_lesson(text, int, int, text) to authenticated;

-- ------------------------------------------------------------------ buying
-- As in 20261218100000_hearts.sql, plus: a streak already out is ended before a freeze is added.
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

  if it.kind = 'freeze' then
    cur := public.settle_streak(cur, (now() at time zone cur.tz)::date);
  end if;

  update public.learner_progress set
    sparks = sparks - it.price,
    freezes = freezes + case when it.kind = 'freeze' then 1 else 0 end,
    hearts = cur.hearts + case when it.kind = 'heart' then 1 else 0 end,
    hearts_bought = cur.hearts_bought + case when it.kind = 'heart' then 1 else 0 end,
    hearts_day = cur.hearts_day,
    streak_count = cur.streak_count,
    streak_paid = cur.streak_paid,
    goal_floor = cur.goal_floor,
    goal_target = cur.goal_target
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

-- ------------------------------------------------------------------ rows already brought back
-- Only buys change freezes between lessons, so the freezes held before the first buy after the last lesson day are
-- freezes minus those buys. Walk the buys in order: if the streak was already out when one was made, end it.
do $$
declare r record; b record; f int; gone boolean;
begin
  for r in
    select lp.user_id, coalesce(lp.tz, 'Asia/Kolkata') tz, lp.streak_last, lp.freezes
    from public.learner_progress lp
    where lp.streak_count > 0 and lp.streak_last is not null
  loop
    select r.freezes - count(*) into f from public.freeze_ledger fl
      where fl.user_id = r.user_id and fl.reason = 'buy' and (fl.created_at at time zone r.tz)::date > r.streak_last;
    gone := false;
    for b in
      select (fl.created_at at time zone r.tz)::date as bought_on from public.freeze_ledger fl
      where fl.user_id = r.user_id and fl.reason = 'buy' and (fl.created_at at time zone r.tz)::date > r.streak_last
      order by fl.created_at
    loop
      if b.bought_on - r.streak_last - 1 > f then gone := true; exit; end if;
      f := f + 1;
    end loop;
    if gone then
      update public.learner_progress set streak_count = 0, streak_paid = 0, goal_floor = 0, goal_target = null
        where user_id = r.user_id;
    end if;
  end loop;
end $$;
