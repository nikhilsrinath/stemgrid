-- Universe 1 (Battery Planet): the rest of it. stacking-cells, battery-safety and the ending project power-station each
-- have five exercises, so at most 10 + 5 = 15 XP. guest_lesson_xp() is the list of lessons the server knows, and the
-- most XP each can give (record_lesson and claim_guest_progress both read it). Keeps the fixed search_path.
create or replace function public.guest_lesson_xp(id text)
returns int language sql immutable set search_path = '' as $$
  select case id
    when 'first-circuit' then 15
    when 'battery-inside' then 15
    when 'volts-push' then 15
    when 'stacking-cells' then 15
    when 'battery-safety' then 15
    when 'power-station' then 15
    else 0
  end
$$;
