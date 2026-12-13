import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import { hasDoneStart } from '@/lib/start-gate';
import Flow from '@/onboard/Flow';

const DESCRIPTION = 'Meet Max and light up your first LED in a few minutes. No account needed.';
export const metadata: Metadata = {
  title: 'Build your first circuit',
  description: DESCRIPTION,
  alternates: { canonical: '/start' },
  openGraph: { type: 'website', siteName: 'StemGrid', title: 'Build your first circuit | StemGrid', description: DESCRIPTION, url: '/start', locale: 'en_IN' },
};

/* "Get started": the guest onboarding with Max (src/onboard). Signed-in learners already have a home, except a new
   account that skipped it (made with Google or email straight from /login or /signup): it plays it here signed in,
   and its progress is saved to the account at the end (/start/saved), before the profile questions. */
export default async function StartPage() {
  const { supabase, user, profile } = await getSession();
  if (user) {
    if (profile?.onboarded || (await hasDoneStart(supabase, user.id))) redirect('/learn');
    return <Flow account />;
  }
  return <Flow />;
}
