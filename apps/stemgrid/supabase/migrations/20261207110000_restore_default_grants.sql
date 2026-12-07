-- Newer Supabase projects no longer grant anon, authenticated and service_role access to new tables automatically.
-- The migrations before this one were written for a project that did (RLS on every table does the filtering), so on
-- such a project profiles and projects were unreachable, learner_progress unreadable, and the service role (the
-- portal's server code) could touch nothing. This restores exactly what the older default gave, keeping every
-- deliberate revoke in the earlier migrations: tables with their own grants (enquiries, contacts, tutorials, portal
-- tables, addons, pricing_settings) are left as they are.

grant usage on schema public to anon, authenticated, service_role;

-- the simulator's own tables kept the default grants (RLS limits rows to their owner)
grant all on public.profiles, public.projects to anon, authenticated;
-- learner progress: read your own row; writes only through record_lesson() / claim_guest_progress()
grant select on public.learner_progress to anon, authenticated;

-- the service role (server-side only) reaches everything, as before
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;
grant usage, select on all sequences in schema public to anon, authenticated;

-- and new tables, sequences and functions get the classic defaults again, so later migrations behave as written
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
