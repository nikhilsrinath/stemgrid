import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/* Supabase with the secret key: past Row Level Security, so server code only, and only for what a signed-in user
   must never do themselves (the parent approval). null when SUPABASE_SECRET_KEY isn't set. */
let admin: SupabaseClient | null = null;
export function supabaseAdmin(): SupabaseClient | null {
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!key) return null;
  admin ??= createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return admin;
}
