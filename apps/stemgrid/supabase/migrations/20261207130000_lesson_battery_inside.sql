-- Universe 1 (Volta), lesson 1: battery-inside. Five exercises (one Do task and four checks), so at most 10 + 5 = 15 XP.
-- guest_lesson_xp() is the list of lessons the server knows, and the most XP each can give (record_lesson and
-- claim_guest_progress both read it). Keeps the fixed search_path from 20261207120000_function_hardening.sql.
create or replace function public.guest_lesson_xp(id text)
returns int language sql immutable set search_path = '' as $$
  select case id
    when 'first-circuit' then 15
    when 'battery-inside' then 15
    else 0
  end
$$;
