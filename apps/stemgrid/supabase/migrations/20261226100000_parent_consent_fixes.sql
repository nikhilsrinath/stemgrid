-- Parental consent fixes (14 Dec 2026). See 20261223100000_parent_consent.sql for how consent works.
--   1. An under-18 can no longer make themselves 18 or over (or blank their age) from their own session: that was a
--      way round the parent's consent. The team can still change it with the secret key, on request.
--   2. Approval links live in parent_links, one row per email sent, so a newer email (the 48-hour reminder, Send
--      again) no longer kills the older links. A link counts only while it is under 14 days old, the learner isn't
--      approved yet and it went to the parent email on file now. parent_consents.token_hash is no longer used.
--   3. parent_consents.mailed_at keeps every approval email sent in the last day, never cleared by an email change,
--      so the app can limit them (src/lib/parent-consent.ts): a learner can't make us email stranger after stranger.
--   4. The parent reminder goes once per parent email, so a new parent gets one too.

-- ------------------------------------------------------------------ 1. the age lock
create or replace function public.profiles_age_guard()
returns trigger language plpgsql set search_path = '' as $$
begin
  if current_user in ('authenticated', 'anon') and old.age is not null and old.age < 18
     and (new.age is null or new.age >= 18) then
    raise exception 'age locked' using errcode = 'P0001',
      hint = 'An under-18 account''s age can only be raised to 18 or over by the team (info@stemgrid.in).';
  end if;
  return new;
end $$;
create trigger profiles_age_guard before update of age on public.profiles
  for each row execute function public.profiles_age_guard();

-- ------------------------------------------------------------------ 2. approval links
create table public.parent_links (
  token_hash   text primary key,
  user_id      uuid not null references public.profiles (id) on delete cascade,
  parent_email extensions.citext not null,
  created_at   timestamptz not null default now()
);
create index parent_links_user on public.parent_links (user_id, created_at desc);
alter table public.parent_links enable row level security;
revoke all on public.parent_links from anon, authenticated;
grant all on public.parent_links to service_role;
comment on table public.parent_links is 'Approval links emailed to a parent (only the SHA-256 of each). Server only.';

-- the links already out keep working
insert into public.parent_links (token_hash, user_id, parent_email, created_at)
  select token_hash, user_id, parent_email, coalesce(sent_at, updated_at) from public.parent_consents
  where token_hash is not null and approved_at is null
on conflict do nothing;

-- ------------------------------------------------------------------ 3. the sending log
alter table public.parent_consents add column mailed_at timestamptz[] not null default '{}';
update public.parent_consents set mailed_at = array[sent_at] where sent_at is not null and sent_at > now() - interval '1 day';
-- (authenticated reads only the columns granted in 20261223100000, so this one stays server only)

-- ------------------------------------------------------------------ 4. one reminder per parent email
-- As in 20261224100000_mail.sql; only the parent reminder's dedupe key changes (it now carries the parent's email).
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
      select 1 from jsonb_each(r.lessons) e
      where (e.value->>'at') is not null and (e.value->>'at')::timestamptz > now() - interval '7 days') then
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

-- reminders already queued or sent keep counting for the parent they went to
update public.mail_outbox o set dedupe = format('parent_reminder:%s:%s', o.user_id, lower(c.parent_email::text))
  from public.parent_consents c
  where o.kind = 'parent_reminder' and c.user_id = o.user_id and o.dedupe = format('parent_reminder:%s', o.user_id);

-- ------------------------------------------------------------------ 3b. reserving a send, atomically
-- true (and the send is logged) when an approval email may go now: the learner isn't approved yet, and unless `force`
-- (our own 48-hour reminder), fewer than per_day went in the last day and none in the last gap_s seconds.
create or replace function public.parent_mail_reserve(uid uuid, per_day int, gap_s int, force boolean)
returns boolean language plpgsql security definer set search_path = '' as $$
declare m timestamptz[];
begin
  select array(select t from unnest(c.mailed_at) t where t > now() - interval '1 day') into m
    from public.parent_consents c where c.user_id = uid and c.approved_at is null for update;
  if not found then return false; end if;
  if not force and (coalesce(array_length(m, 1), 0) >= per_day
                    or exists (select 1 from unnest(m) t where t > now() - make_interval(secs => gap_s))) then
    return false;
  end if;
  update public.parent_consents set mailed_at = m || now() where user_id = uid;
  return true;
end $$;
revoke execute on function public.parent_mail_reserve(uuid, int, int, boolean) from public, anon, authenticated;
grant execute on function public.parent_mail_reserve(uuid, int, int, boolean) to service_role;
