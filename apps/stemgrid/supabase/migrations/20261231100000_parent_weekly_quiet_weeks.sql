-- The parent's weekly report goes out on quiet weeks too (16 Dec 2026). The landing promises parents a report "every
-- week": until now mail_schedule() queued both weekly emails only when a lesson was finished in the last 7 days, so a
-- week with no lessons sent the parent nothing. Now:
--   * parent_weekly (under 18s, approved parent only, as mail_audience() decides): every Sunday at the parent's hour,
--     with or without lessons, while the child's last lesson day is under 30 days ago. At 30 days Max sends his
--     farewell ("I'll stop emailing about them"), so the Sunday report stops with it and starts again when they do;
--   * weekly (18+): unchanged, only after a week with a lesson (adults get the comebacks instead).
-- Everything else is as in 20261227100000_lesson_attempts.sql.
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

    -- 11 / 12 the week: Sunday 6 PM (a parent's at the time they picked). An adult's only after a week with a lesson;
    -- a parent's every week, quiet ones too, until the 30-day farewell
    wk := 18; wkind := 'weekly';
    if aud = 'parent' then wk := coalesce(r.remind_hour, 18); wkind := 'parent_weekly'; end if;
    if dow = 0 and lh = wk and (
      exists (select 1 from public.lesson_attempts a
              where a.user_id = r.user_id and a.finished_at > now() - interval '7 days')
      or (aud = 'parent' and away < 30)) then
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


revoke execute on function public.mail_schedule() from public, anon, authenticated;
grant execute on function public.mail_schedule() to service_role;
