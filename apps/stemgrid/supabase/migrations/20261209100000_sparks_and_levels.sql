-- Sparks and the new Maker level curve (the agreed reward plan, Phase 1). The same rules live in src/lib/learner.ts
-- for guests; keep the two in step.
--
--   Levels: XP to go from level L to L+1 = least(20 + 20 * L, 300). Level 2 at 40 XP, 3 at 100, 4 at 180 ...
--   Sparks: a new lesson 10, +5 if perfect (every exercise right first time), a replay 0.
--           Reaching level L (L >= 2): 10 * L, at most 100.
--           Streak milestones 3 / 7 / 14 / 30 days: 15 / 50 / 100 / 250, then 250 every 30 days; each once per streak.
--           Every learner starts with 50.
--   Store:  prices live in store_items (src/market/catalog.ts shows the same ones); buy_item() checks and charges.
--
-- Sparks only ever change inside these functions, and every change is written to sparks_ledger.

-- ------------------------------------------------------------------ rules
create or replace function public.level_for(p_xp int)
returns int language plpgsql immutable set search_path = '' as $$
declare lvl int := 1; reach int := 0;
begin
  if p_xp is null or p_xp <= 0 then return 0; end if;
  loop
    reach := reach + least(20 + 20 * lvl, 300);
    exit when p_xp < reach;
    lvl := lvl + 1;
  end loop;
  return lvl;
end $$;

-- Sparks for reaching levels a+1 .. b (level 1 is just starting, so it pays nothing)
create or replace function public.level_sparks(a int, b int)
returns int language sql immutable set search_path = '' as $$
  select coalesce(sum(least(100, 10 * l)), 0)::int from generate_series(greatest(a + 1, 2), b) l
$$;

-- Sparks for every streak milestone up to a streak of n days
create or replace function public.streak_sparks(n int)
returns int language sql immutable set search_path = '' as $$
  select (case when n >= 3 then 15 else 0 end + case when n >= 7 then 50 else 0 end
        + case when n >= 14 then 100 else 0 end + (greatest(n, 0) / 30) * 250)::int
$$;

-- ------------------------------------------------------------------ the balance and its history
alter table public.learner_progress
  add column sparks      int   not null default 50 check (sparks >= 0),
  add column streak_paid int   not null default 0 check (streak_paid >= 0),   -- streak milestones paid up to this day count
  add column wearing     jsonb not null default '{}'::jsonb check (jsonb_typeof(wearing) = 'object');  -- section -> item id

create table public.sparks_ledger (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users (id) on delete cascade,
  amount     int  not null check (amount <> 0),
  reason     text not null check (reason in ('start', 'lesson', 'perfect', 'level', 'streak', 'buy')),
  ref        text,                                   -- the lesson, level, streak day or item
  created_at timestamptz not null default now()
);
create index sparks_ledger_user on public.sparks_ledger (user_id, created_at desc);
alter table public.sparks_ledger enable row level security;
create policy "Read own sparks" on public.sparks_ledger
  for select to authenticated using ((select auth.uid()) = user_id);
revoke insert, update, delete, truncate on public.sparks_ledger from anon, authenticated;
revoke all on public.sparks_ledger from anon;

-- existing learners: the 50 to start, no back pay; milestones already reached in their current streak count as paid;
-- the new curve never lowers a level
insert into public.sparks_ledger (user_id, amount, reason) select user_id, 50, 'start' from public.learner_progress;
update public.learner_progress set streak_paid = streak_count, level = greatest(level, public.level_for(xp));

-- every new learner row starts with 50: write that down
create or replace function public.sparks_start()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.sparks_ledger (user_id, amount, reason) values (new.user_id, new.sparks, 'start');
  return new;
end $$;
revoke execute on function public.sparks_start() from public, anon, authenticated;
create trigger learner_progress_sparks_start after insert on public.learner_progress
  for each row execute function public.sparks_start();

-- ------------------------------------------------------------------ the store
create table public.store_items (
  id       text primary key,                         -- the id in src/market/catalog.ts; never change one once sold
  section  text not null,
  price    int  not null check (price >= 0),
  wearable boolean not null default false,           -- Max can wear it (one per section)
  active   boolean not null default true
);
alter table public.store_items enable row level security;
create policy "Anyone can read the store" on public.store_items for select to anon, authenticated using (true);
revoke insert, update, delete, truncate on public.store_items from anon, authenticated;
insert into public.store_items (id, section, price) values ('nikolas', 'characters', 1500);

create table public.learner_items (
  user_id   uuid not null references auth.users (id) on delete cascade,
  item_id   text not null references public.store_items (id),
  price     int  not null,
  bought_at timestamptz not null default now(),
  primary key (user_id, item_id)
);
alter table public.learner_items enable row level security;
create policy "Read own items" on public.learner_items
  for select to authenticated using ((select auth.uid()) = user_id);
revoke insert, update, delete, truncate on public.learner_items from anon, authenticated;
revoke all on public.learner_items from anon;

-- ------------------------------------------------------------------ a finished lesson
-- As before (known lessons only, XP once, p_day trusted within a day), now with the new level curve and Sparks.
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
  new_xp int; new_level int;
  earn int := 0; part int; l int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if cap = 0 then raise exception 'unknown lesson'; end if;
  if p_total is null or p_total < 1 or p_total > 50 or p_first_try is null or p_first_try < 0 or p_first_try > p_total then
    raise exception 'bad result';
  end if;
  if d is null or d < current_date - 1 or d > current_date + 1 then d := current_date; end if;

  insert into public.learner_progress (user_id) values (uid) on conflict (user_id) do nothing;
  select * into cur from public.learner_progress where user_id = uid for update;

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

  -- the streak, and its milestones (a new streak starts paying from zero again)
  if cur.streak_last is null or d > cur.streak_last then
    cnt := case when cur.streak_last = d - 1 then cur.streak_count + 1 else 1 end;
    if cnt = 1 then cur.streak_paid := 0; end if;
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
    streak_count = cur.streak_count,
    streak_last = cur.streak_last,
    streak_best = cur.streak_best,
    streak_paid = cur.streak_paid,
    active_days = (select coalesce(array_agg(distinct x order by x), '{}') from unnest(cur.active_days || d) x where x >= d - 13)
  where user_id = uid
  returning * into cur;
  return cur;
end $$;
revoke execute on function public.record_lesson(text, int, int, date) from public, anon;
grant execute on function public.record_lesson(text, int, int, date) to authenticated;

-- ------------------------------------------------------------------ a guest's progress, after sign-up
-- As before. Sparks are worked out here from what is claimed (a guest's own Sparks number is never trusted):
-- 10 (+5 perfect) for each lesson new to the account, the levels gained and the streak milestones reached.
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
  new_xp int; new_level int; new_count int; new_last date; paid int;
  earn int := 0; part int; l int;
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

  -- Sparks for the lessons this adds to the account
  for k, v in select * from jsonb_each(g_lessons) loop
    if not cur.lessons ? k then
      insert into public.sparks_ledger (user_id, amount, reason, ref) values (uid, 10, 'lesson', k);
      earn := earn + 10;
      if (v ->> 'accuracy')::int = 100 then
        insert into public.sparks_ledger (user_id, amount, reason, ref) values (uid, 5, 'perfect', k);
        earn := earn + 5;
      end if;
    end if;
  end loop;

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

  -- levels
  new_xp := greatest(cur.xp, total);
  new_level := greatest(cur.level, public.level_for(new_xp));
  for l in greatest(cur.level + 1, 2) .. new_level loop
    insert into public.sparks_ledger (user_id, amount, reason, ref) values (uid, least(100, 10 * l), 'level', l::text);
  end loop;
  earn := earn + public.level_sparks(cur.level, new_level);

  -- the streak after the merge, and its milestones
  new_count := case
    when g_last is null then cur.streak_count
    when cur.streak_last is null or g_last > cur.streak_last then g_count
    when g_last = cur.streak_last then greatest(cur.streak_count, g_count)
    else cur.streak_count end;
  new_last := case when g_last is not null and (cur.streak_last is null or g_last > cur.streak_last) then g_last else cur.streak_last end;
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
    streak_best = greatest(cur.streak_best, g_count, cur.streak_count),
    streak_paid = greatest(paid, new_count),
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

-- ------------------------------------------------------------------ buying and wearing
-- The caller's wallet, as the store shows it: Sparks, what they own and what Max is wearing.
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
    'owned', (select coalesce(jsonb_agg(item_id order by bought_at), '[]'::jsonb) from public.learner_items where user_id = uid),
    'wearing', cur.wearing);
end $$;
revoke execute on function public.my_wallet() from public, anon;
grant execute on function public.my_wallet() to authenticated;

-- Buys an item for the caller: it must be on sale, not owned yet, and affordable. Charges and adds it in one go.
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
  if exists (select 1 from public.learner_items where user_id = uid and item_id = it.id) then raise exception 'owned'; end if;
  if cur.sparks < it.price then raise exception 'not enough sparks'; end if;

  update public.learner_progress set sparks = sparks - it.price where user_id = uid;
  insert into public.learner_items (user_id, item_id, price) values (uid, it.id, it.price);
  if it.price > 0 then
    insert into public.sparks_ledger (user_id, amount, reason, ref) values (uid, -it.price, 'buy', it.id);
  end if;
  return public.my_wallet();
end $$;
revoke execute on function public.buy_item(text) from public, anon;
grant execute on function public.buy_item(text) to authenticated;

-- Puts an owned, wearable item on Max, or takes it off if he's already wearing it.
create or replace function public.wear_item(p_item text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); it public.store_items; cur public.learner_progress;
begin
  if uid is null then raise exception 'not signed in'; end if;
  select * into it from public.store_items where id = p_item and wearable;
  if not found then raise exception 'not wearable'; end if;
  if not exists (select 1 from public.learner_items where user_id = uid and item_id = it.id) then raise exception 'not owned'; end if;
  select * into cur from public.learner_progress where user_id = uid for update;
  update public.learner_progress set wearing = case
      when cur.wearing ->> it.section = it.id then cur.wearing - it.section
      else cur.wearing || jsonb_build_object(it.section, it.id) end
    where user_id = uid;
  return public.my_wallet();
end $$;
revoke execute on function public.wear_item(text) from public, anon;
grant execute on function public.wear_item(text) to authenticated;
