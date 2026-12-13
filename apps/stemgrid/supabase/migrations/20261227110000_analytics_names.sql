-- analytics_overview() and analytics_lesson() again, as now in 20261227100000_lesson_attempts.sql: their variables
-- no longer share names with columns (tz, n), which made them fail when run.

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
