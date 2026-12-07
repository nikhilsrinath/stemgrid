-- Clears the database advisor warnings left by earlier migrations. Nothing here changes what the app can do.

-- Fixed search_path (advisor 0011). Both bodies use only built-ins (now(), case), which pg_catalog always supplies,
-- so an empty search_path changes nothing they do and stops a caller's search_path from swapping in other objects.
alter function public.set_updated_at() set search_path = '';
alter function public.guest_lesson_xp(text) set search_path = '';

-- handle_new_user() is the trigger that creates a profile for each new auth.users row (advisors 0028 / 0029). It was
-- also callable as /rest/v1/rpc/handle_new_user, by anyone. Postgres checks EXECUTE only when a trigger is created,
-- not when it fires, so the signup trigger keeps working without it.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
