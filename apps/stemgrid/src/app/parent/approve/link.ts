import 'server-only';
import { LINK_DAYS, hashToken } from '@/lib/parent-consent';
import { supabaseAdmin } from '@/lib/supabase/admin';

export type Link =
  | { state: 'bad' }                                   // unknown, already used, replaced by a newer email, or no secret key
  | { state: 'old' }                                   // older than LINK_DAYS
  | { state: 'ready'; userId: string; child: string; age: number | null; parent: string };

/** What an approval link points at. */
export async function findLink(t: string): Promise<Link> {
  const db = supabaseAdmin();
  if (!db || !/^[A-Za-z0-9_-]{40,60}$/.test(t)) return { state: 'bad' };
  const { data: row } = await db.from('parent_consents').select('user_id, parent_name, sent_at, approved_at')
    .eq('token_hash', hashToken(t)).maybeSingle<{ user_id: string; parent_name: string; sent_at: string | null; approved_at: string | null }>();
  if (!row || row.approved_at) return { state: 'bad' };
  if (row.sent_at && Date.now() - new Date(row.sent_at).getTime() > LINK_DAYS * 86_400_000) return { state: 'old' };
  const { data: p } = await db.from('profiles').select('display_name, age').eq('id', row.user_id).maybeSingle<{ display_name: string; age: number | null }>();
  if (!p) return { state: 'bad' };
  return { state: 'ready', userId: row.user_id, child: p.display_name.trim().split(/\s+/)[0] || 'your child', age: p.age, parent: row.parent_name };
}
