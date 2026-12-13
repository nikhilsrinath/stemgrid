import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import type { Audience } from './links';

/* The reader's choices about Max's emails (mail_settings), written with the secret key from signed links. */

export async function setMailOn(uid: string, aud: Audience, on: boolean) {
  const db = supabaseAdmin();
  if (!db) return;
  await db.from('mail_settings').upsert({ user_id: uid, [aud === 'parent' ? 'parent_on' : 'learner_on']: on }, { onConflict: 'user_id' });
}

export async function setParentHour(uid: string, hour: number) {
  const db = supabaseAdmin();
  if (!db || ![8, 13, 18, 20].includes(hour)) return;
  await db.from('mail_settings').upsert({ user_id: uid, remind_hour: hour }, { onConflict: 'user_id' });
}

export async function recordTap(uid: string, kind: string, choice: string) {
  const db = supabaseAdmin();
  if (!db) return;
  await db.from('mail_taps').insert({ user_id: uid, kind, choice });
  if (kind === 'goal') await db.from('mail_settings').upsert({ user_id: uid, goal: choice }, { onConflict: 'user_id' });
  if (kind === 'quit') await db.from('mail_settings').upsert({ user_id: uid, quit_reason: choice }, { onConflict: 'user_id' });
}
