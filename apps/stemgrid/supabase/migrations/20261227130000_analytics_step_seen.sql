-- analytics_lesson() again (as in 20261227110000_analytics_names.sql): its step-by-step view now counts only attempts
-- the lesson player saw. An attempt the player never opened (Start pressed but the lesson page never loaded, or a
-- paid heart backfilled from before attempts were kept) has no `steps`, so where it stopped isn't known: it was being
-- counted as stopping at step 1, and "Most stop at step 1" was wrong. Those are now `unseen`: still in the totals
-- (started, quit, walked away), left out of `reached` and `stopped`.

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
  -- the player opened it (open_attempt sets steps) or it was finished: where it got to is known
  seen as (select * from att where steps is not null or finished_at is not null),
  stopped as (select * from att where finished_at is null and (quit_at is not null or seen_at <= now() - idle))
  select jsonb_build_object(
    'id', l.id, 'title', l.title, 'world', l.world, 'universe', l.universe, 'kind', l.kind, 'days', nd,
    'started', (select count(*) from att),
    'finished', (select count(*) from att where finished_at is not null),
    'quit', (select count(*) from att where quit_at is not null),
    'abandoned', (select count(*) from att where finished_at is null and quit_at is null and seen_at <= now() - idle),
    'unseen', (select count(*) from stopped where steps is null),
    'replays', (select count(*) from att where replay),
    'paid', (select count(*) from att where paid),
    'minutes', (select round((percentile_cont(0.5) within group (order by extract(epoch from finished_at - started_at) / 60))::numeric, 1)
                from att where finished_at is not null),
    'steps', (select coalesce(jsonb_agg(jsonb_build_object(
        'i', s.i - 1,
        'kind', s.v ->> 'kind',
        'label', left(coalesce(s.v ->> 'say', s.v ->> 'ask', ''), 120),
        'reached', (select count(*) from seen where finished_at is not null or step >= s.i - 1),
        'stopped', (select count(*) from stopped where steps is not null and step = s.i - 1),
        'answered', (select count(*) from public.lesson_step_results r join att on att.id = r.attempt_id
                     where r.step = s.i - 1 and r.clean is not null),
        'clean', (select count(*) from public.lesson_step_results r join att on att.id = r.attempt_id
                  where r.step = s.i - 1 and r.clean))
        order by s.i), '[]')
      from jsonb_array_elements(coalesce(l.steps, '[]'::jsonb)) with ordinality s(v, i))
  ) into out;
  return out;
end $$;

revoke execute on function public.analytics_lesson(text, int) from public, anon, authenticated;
grant execute on function public.analytics_lesson(text, int) to service_role;
