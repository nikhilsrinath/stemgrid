-- analytics_overview() once more (as in 20261227110000_analytics_names.sql), adding each lesson's `completed`: the
-- attempts seen from the start (start/open) that were finished, so a completion rate compares like with like.
-- `finished` still counts every finish in the range, older ones and those seen only at the end included.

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
        'started', s.started, 'completed', s.completed, 'finished', s.finished, 'quit', s.quit, 'abandoned', s.abandoned, 'open', s.open,
        'replays', s.replays, 'minutes', round(s.minutes::numeric, 1))
        order by x.universe, x.position)
      from lessons x
      left join lateral (
        select count(*) filter (where a.source in ('start', 'open')) started,
               count(*) filter (where a.source in ('start', 'open') and a.finished_at is not null) completed,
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

revoke execute on function public.analytics_overview(int) from public, anon, authenticated;
grant execute on function public.analytics_overview(int) to service_role;
