import 'server-only';
import { LINK_DAYS, hashToken } from '@/lib/parent-consent';
import { supabaseAdmin } from '@/lib/supabase/admin';

export type Link =
  | { state: 'bad' }                                   // unknown, already used, for an older parent email, or no secret key
  | { state: 'old' }                                   // older than LINK_DAYS
  | { state: 'ready'; userId: string; child: string; age: number | null; parent: string };

/** What an approval link points at. Every email has its own link (parent_links), so an older one still works after a
    newer email, as long as it went to the parent email on file now and the account isn't approved yet. */
export async function findLink(t: string): Promise<Link> {
  const db = supabaseAdmin();
  if (!db || !/^[A-Za-z0-9_-]{40,60}$/.test(t)) return { state: 'bad' };
  const { data: link } = await db.from('parent_links').select('user_id, parent_email, created_at')
    .eq('token_hash', hashToken(t)).maybeSingle<{ user_id: string; parent_email: string; created_at: string }>();
  if (!link) return { state: 'bad' };
  const { data: row } = await db.from('parent_consents').select('parent_name, parent_email, approved_at')
    .eq('user_id', link.user_id).maybeSingle<{ parent_name: string; parent_email: string; approved_at: string | null }>();
  if (!row || row.approved_at || row.parent_email.toLowerCase() !== link.parent_email.toLowerCase()) return { state: 'bad' };
  if (Date.now() - new Date(link.created_at).getTime() > LINK_DAYS * 86_400_000) return { state: 'old' };
  const { data: p } = await db.from('profiles').select('display_name, age').eq('id', link.user_id).maybeSingle<{ display_name: string; age: number | null }>();
  if (!p) return { state: 'bad' };
  return { state: 'ready', userId: link.user_id, child: p.display_name.trim().split(/\s+/)[0] || 'your child', age: p.age, parent: row.parent_name };
}
