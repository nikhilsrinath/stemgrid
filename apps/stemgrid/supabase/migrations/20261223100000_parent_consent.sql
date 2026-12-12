-- Parental consent for learners under 18 (owner, 13 Dec 2026; the privacy policy promises it, DPDP Act 2023).
-- /onboarding (and /profile) asks an under-18 learner for a parent's or guardian's name, email and mobile; the app
-- emails the parent a link (src/lib/parent-consent.ts) and /parent/approve records when they say yes.
--   The learner can read their row and write the parent's details, nothing else. The link's token (only its SHA-256
--   is kept), when it was sent and the approval are written by the server with the secret key, so a learner can
--   never approve themselves. Changing the parent's email starts again: the old link and any approval no longer count.
create table public.parent_consents (
  user_id      uuid primary key references public.profiles (id) on delete cascade,
  parent_name  text not null check (char_length(parent_name) between 2 and 80),
  parent_email extensions.citext not null check (char_length(parent_email) <= 160 and parent_email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  parent_phone text not null check (parent_phone ~ '^\+?[0-9 ()-]{7,20}$'),
  token_hash   text,
  sent_at      timestamptz,
  approved_at  timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

alter table public.parent_consents enable row level security;
create policy "Read own parent" on public.parent_consents for select to authenticated using (user_id = (select auth.uid()));
create policy "Add own parent" on public.parent_consents for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Change own parent" on public.parent_consents for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

revoke all on public.parent_consents from anon, authenticated;
grant select (user_id, parent_name, parent_email, parent_phone, sent_at, approved_at, created_at, updated_at) on public.parent_consents to authenticated;
grant insert (user_id, parent_name, parent_email, parent_phone), update (user_id, parent_name, parent_email, parent_phone)
  on public.parent_consents to authenticated;
grant all on public.parent_consents to service_role;

create or replace function public.parent_consent_changed()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  if new.parent_email is distinct from old.parent_email then
    new.token_hash := null; new.sent_at := null; new.approved_at := null;
  end if;
  return new;
end $$;

create trigger parent_consent_changed before update on public.parent_consents
  for each row execute function public.parent_consent_changed();

comment on table public.parent_consents is 'A parent''s or guardian''s details and consent for a learner under 18.';
