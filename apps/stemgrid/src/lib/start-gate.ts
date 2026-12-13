import type { SupabaseClient } from '@supabase/supabase-js';
import { FIRST_LESSON } from './learner';

/* Has this account been through the guest onboarding at /start (Max, the questions, the first lesson and build)?
   A new account made anywhere but /start's "Save your progress" (Google or email from /login or /signup) hasn't, so
   it is sent through /start first, signed in, before the profile questions at /onboarding. Only asked while the
   profile isn't onboarded: an onboarded account never goes back. */
export async function hasDoneStart(supabase: SupabaseClient, uid: string): Promise<boolean> {
  const { data, error } = await supabase.from('learner_progress').select('lessons, guest_claimed').eq('user_id', uid).maybeSingle<{ lessons: Record<string, unknown> | null; guest_claimed: boolean | null }>();
  if (error) return true;                     // can't tell: don't block them
  return !!data && (!!data.guest_claimed || !!data.lessons?.[FIRST_LESSON]);
}
