-- Max's emails (the 15 approved designs, "StemGrid Email Designs.pdf", 13 Dec 2026).
--
-- Nothing here sends mail. The database decides WHAT is due and queues it in mail_outbox; the app's sender
-- (/api/cron/mail, src/mail/) renders each row and sends it through Resend, one email a day at most per inbox.
--   * wins (level up, streak milestone, universe complete, you can afford it) are queued by a trigger on
--     learner_progress the moment they happen, to go out the next morning in the learner's time zone;
--   * the welcome emails are queued by triggers on profiles (onboarded) and parent_consents (approved);
--   * the time-based ones (streak on the line, weekly, comebacks, the parent reminder) by mail_schedule(), run every
--     hour by pg_cron through mail_tick(), which then asks the app to send (pg_net, URL and secret from the Vault).
-- Under 18s never get anything but account emails: their parent gets the parent version, and only once approved.

create extension if not exists pg_cron;
create extension if not exists pg_net;

-- One row per learner: whether each kind of reader still wants Max's emails, and what they tapped in them.
create table public.mail_settings (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  learner_on  boolean  not null default true,                 -- emails to the learner (18+)
  parent_on   boolean  not null default true,                 -- emails to their parent (under 18)
  remind_hour smallint check (remind_hour between 0 and 23),  -- the parent's pick in the approval email; null = none
  goal        text,                                           -- "what do you wanna build first?" (welcome)
  quit_reason text,                                           -- "why'd you stop?" (Max goes quiet)
  updated_at  timestamptz not null default now()
);
create trigger mail_settings_updated_at before update on public.mail_settings
  for each row execute function public.set_updated_at();
alter table public.mail_settings enable row level security;
create policy "Read own mail settings" on public.mail_settings for select to authenticated using ((select auth.uid()) = user_id);
revoke insert, update, delete on public.mail_settings from anon, authenticated;

create table public.mail_outbox (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users (id) on delete cascade,
  kind       text not null,
  audience   text not null check (audience in ('learner', 'parent')),
  data       jsonb not null default '{}'::jsonb,
  dedupe     text not null unique,                       -- the same email is never queued twice
  send_after timestamptz not null default now(),
  status     text not null default 'queued' check (status in ('queued', 'sending', 'sent', 'skipped', 'failed')),
  attempts   int  not null default 0,
  note       text,
  sent_at    timestamptz,
  created_at timestamptz not null default now()
);
create index mail_outbox_due on public.mail_outbox (send_after) where status = 'queued';
create index mail_outbox_user on public.mail_outbox (user_id, sent_at);
alter table public.mail_outbox enable row level security;
revoke all on public.mail_outbox from anon, authenticated;

-- Every tap on an email's buttons and chips (quiz answers, goals, reasons): data we keep, never shared.
create table public.mail_taps (
  id      bigint generated always as identity primary key,
  user_id uuid references auth.users (id) on delete cascade,
  kind    text not null,
  choice  text,
  at      timestamptz not null default now()
);
alter table public.mail_taps enable row level security;
revoke all on public.mail_taps from anon, authenticated;

grant all on public.mail_settings, public.mail_outbox, public.mail_taps to service_role;

-- Who reads this learner's emails: 'learner' (18+, or age not given), 'parent' (under 18 with an approved parent)
-- or null (under 18 and no approval yet: nothing goes out).
create or replace function public.mail_audience(uid uuid)
returns text language sql stable security definer set search_path = '' as $$
  select case
    when p.age is null or p.age >= 18 then 'learner'
    when exists (select 1 from public.parent_consents c where c.user_id = uid and c.approved_at is not null) then 'parent'
  end
  from public.profiles p where p.id = uid
$$;

-- hour:00 on the learner's next morning: today if it's still before 8 there, else tomorrow
create or replace function public.mail_next(tz text, hour int, today_before int default 8)
returns timestamptz language sql stable set search_path = '' as $$
  select ((case when extract(hour from now() at time zone tz) < today_before
                then (now() at time zone tz)::date else (now() at time zone tz)::date + 1 end)
          + make_interval(hours => hour)) at time zone tz
$$;

create or replace function public.mail_queue(uid uuid, kind text, aud text, dedupe text, data jsonb, at timestamptz default now())
returns void language sql security definer set search_path = '' as $$
  insert into public.mail_outbox (user_id, kind, audience, dedupe, data, send_after)
  values (uid, kind, aud, dedupe, coalesce(data, '{}'::jsonb), at)
  on conflict (dedupe) do nothing
$$;

-- The wins, as they happen.
create or replace function public.mail_on_progress()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  aud text := public.mail_audience(new.user_id);
  tz  text := coalesce(new.tz, 'Asia/Kolkata');
  done text;  u int;
  item record;
begin
  if aud is null then return new; end if;

  if new.level > old.level and new.level >= 2 then
    perform public.mail_queue(new.user_id, 'level_up', aud, format('level_up:%s:%s', new.user_id, new.level),
      jsonb_build_object('level', new.level), public.mail_next(tz, 10));
  end if;

  if new.streak_count > old.streak_count
     and (new.streak_count in (7, 14, 30) or (new.streak_count > 30 and new.streak_count % 30 = 0)) then
    perform public.mail_queue(new.user_id, 'streak_milestone', aud,
      format('streak_milestone:%s:%s:%s', new.user_id, new.streak_count, new.streak_last),
      jsonb_build_object('days', new.streak_count), public.mail_next(tz, 10));
  end if;

  -- a project newly done completes its universe
  for done in select k from jsonb_object_keys(new.lessons) k where not old.lessons ? k loop
    select l.universe into u from public.course_lessons l where l.id = done and l.kind = 'project';
    if u is not null then
      perform public.mail_queue(new.user_id, 'universe_complete', aud, format('universe_complete:%s:%s', new.user_id, u),
        jsonb_build_object('universe', u), public.mail_next(tz, 10));
    end if;
  end loop;

  -- Sparks now reach a character they don't own (adults only: no store nudges for children)
  if aud = 'learner' and new.sparks > old.sparks then
    for item in
      select s.id, s.price from public.store_items s
      where s.active and s.section = 'characters' and s.price > old.sparks and s.price <= new.sparks
        and not exists (select 1 from public.learner_items li where li.user_id = new.user_id and li.item_id = s.id)
    loop
      perform public.mail_queue(new.user_id, 'afford', aud, format('afford:%s:%s', new.user_id, item.id),
        jsonb_build_object('item', item.id), public.mail_next(tz, 18, 0));
    end loop;
  end if;
  return new;
end $$;
create trigger mail_on_progress after update on public.learner_progress
  for each row execute function public.mail_on_progress();

-- Welcome, the moment an adult finishes /onboarding (under 18s: their parent is welcomed once they approve).
create or replace function public.mail_on_onboarded()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.onboarded and not coalesce(old.onboarded, false) and (new.age is null or new.age >= 18) then
    perform public.mail_queue(new.id, 'welcome', 'learner', format('welcome:%s', new.id), '{}'::jsonb);
  end if;
  return new;
end $$;
create trigger mail_on_onboarded after update of onboarded on public.profiles
  for each row execute function public.mail_on_onboarded();

create or replace function public.mail_on_approved()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.approved_at is not null and old.approved_at is null then
    perform public.mail_queue(new.user_id, 'parent_welcome', 'parent',
      format('parent_welcome:%s:%s', new.user_id, new.parent_email), '{}'::jsonb);
  end if;
  return new;
end $$;
create trigger mail_on_approved after update of approved_at on public.parent_consents
  for each row execute function public.mail_on_approved();

-- The time-based emails. Run every hour; each one fires in one local hour, and dedupe keeps it to once.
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
    select c.user_id, c.sent_at from public.parent_consents c
    where c.approved_at is null and c.sent_at < now() - interval '48 hours' and c.sent_at > now() - interval '14 days'
  loop
    perform public.mail_queue(r.user_id, 'parent_reminder', 'parent', format('parent_reminder:%s', r.user_id), '{}'::jsonb);
  end loop;
  return n;
end $$;

-- pg_cron's job: queue what's due, then ask the app to send it. The app's URL and its CRON_SECRET live in the Vault
-- (names mail_cron_url, mail_cron_secret); without them the queue just waits.
create or replace function public.mail_tick()
returns void language plpgsql security definer set search_path = '' as $$
declare url text; secret text;
begin
  perform public.mail_schedule();
  select decrypted_secret into url from vault.decrypted_secrets where name = 'mail_cron_url';
  select decrypted_secret into secret from vault.decrypted_secrets where name = 'mail_cron_secret';
  if url is not null and secret is not null then
    perform net.http_post(url := url, body := '{}'::jsonb,
      headers := jsonb_build_object('Authorization', 'Bearer ' || secret, 'Content-Type', 'application/json'),
      timeout_milliseconds := 30000);
  end if;
end $$;

revoke execute on function public.mail_audience(uuid), public.mail_next(text, int, int),
  public.mail_queue(uuid, text, text, text, jsonb, timestamptz), public.mail_schedule(), public.mail_tick(),
  public.mail_on_progress(), public.mail_on_onboarded(), public.mail_on_approved()
  from public, anon, authenticated;
grant execute on function public.mail_schedule(), public.mail_tick() to service_role;

select cron.schedule('mail-tick', '0 * * * *', 'select public.mail_tick()');
