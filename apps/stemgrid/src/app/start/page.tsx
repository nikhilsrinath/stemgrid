import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import Flow from '@/onboard/Flow';

export const metadata: Metadata = { title: 'Build your first circuit · StemGrid', description: 'Meet Max and light up your first LED in a few minutes. No account needed.' };

/* "Get started": the guest onboarding with Max (src/onboard). Signed-in learners already have a home. */
export default async function StartPage() {
  const { user } = await getSession();
  if (user) redirect('/tinkerai');
  return <Flow />;
}
