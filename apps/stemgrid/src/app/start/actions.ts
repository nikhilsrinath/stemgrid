'use server';

import { supabaseServer } from '@/lib/supabase/server';

/* Merges a guest's progress (localStorage['sg:learner']) into the signed-in user's learner_progress row.
   claim_guest_progress() checks everything it is given, so this only passes it on. */
export async function claimGuestProgress(progress: unknown): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!progress || typeof progress !== 'object' || JSON.stringify(progress).length > 20_000) return { ok: false, error: 'Nothing to save.' };
  const supabase = await supabaseServer();
  const { error } = await supabase.rpc('claim_guest_progress', { p: progress });
  return error ? { ok: false, error: error.message } : { ok: true };
}
