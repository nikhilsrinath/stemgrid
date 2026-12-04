import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import Saved from './Saved';

export const metadata: Metadata = { title: 'Saving your progress · StemGrid' };

/* Where sign-up from the onboarding lands: the guest's progress moves onto the new account. */
export default async function SavedPage() {
  const { user } = await getSession();
  if (!user) redirect('/login?next=/start/saved');
  return <Saved />;
}
