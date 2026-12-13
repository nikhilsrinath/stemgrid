-- The learner picks their character in the store's Characters tab (owner's redesign, 11 Dec 2026).
--   learner_progress.buddy: the picked character's id. Everyone starts with Max, who is free and always theirs.
--   pick_character(): picks Max or a character the learner owns.
--   my_wallet() also returns 'buddy'.
-- Max has a store_items row so the catalog stays one row per item, but it is not on sale (active = false), so
-- buy_item() refuses it.

insert into public.store_items (id, section, price, active) values ('max', 'characters', 0, false)
  on conflict (id) do nothing;

alter table public.learner_progress
  add column buddy text not null default 'max' references public.store_items (id);

create or replace function public.my_wallet()
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); cur public.learner_progress;
begin
  if uid is null then raise exception 'not signed in'; end if;
  insert into public.learner_progress (user_id) values (uid) on conflict (user_id) do nothing;
  select * into cur from public.learner_progress where user_id = uid;
  cur := public.hearts_on(cur, (now() at time zone cur.tz)::date);
  return jsonb_build_object(
    'sparks', cur.sparks,
    'freezes', cur.freezes,
    'hearts', cur.hearts,
    'heartsBought', cur.hearts_bought,
    'owned', (select coalesce(jsonb_agg(item_id order by bought_at), '[]'::jsonb) from public.learner_items where user_id = uid),
    'wearing', cur.wearing,
    'buddy', cur.buddy);
end $$;
revoke execute on function public.my_wallet() from public, anon;
grant execute on function public.my_wallet() to authenticated;

-- Picks the caller's character: Max, or a character they own.
create or replace function public.pick_character(p_item text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not signed in'; end if;
  if not exists (select 1 from public.store_items where id = p_item and section = 'characters') then
    raise exception 'not a character';
  end if;
  if p_item <> 'max' and not exists (select 1 from public.learner_items where user_id = uid and item_id = p_item) then
    raise exception 'not owned';
  end if;
  insert into public.learner_progress (user_id) values (uid) on conflict (user_id) do nothing;
  update public.learner_progress set buddy = p_item where user_id = uid;
  return public.my_wallet();
end $$;
revoke execute on function public.pick_character(text) from public, anon;
grant execute on function public.pick_character(text) to authenticated;
