import type { Metadata } from 'next';
import { getSession } from '@/lib/supabase/server';
import { ResetForm } from '../learner';

export const metadata: Metadata = { title: 'Pick a new password · StemGrid' };

/* Reached from the reset email via /auth/callback, which signs the user in first. */
export default async function ResetPasswordPage() {
  const { user } = await getSession();
  return <ResetForm signedIn={!!user} />;
}
