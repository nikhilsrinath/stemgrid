import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import { safeNext } from '@/lib/safe-next';
import Onboarding, { OnboardingShell } from './Onboarding';

export const metadata: Metadata = { title: 'Welcome' };

export default async function OnboardingPage({ searchParams }: PageProps<'/onboarding'>) {
  const { user, profile } = await getSession();
  if (!user) redirect('/login?next=/onboarding');
  const q = await searchParams;
  const next = safeNext(Array.isArray(q.next) ? q.next[0] : q.next);
  // an account onboarded before the age was asked comes back once to answer it (and, under 18, give a parent)
  if (profile?.onboarded && profile.age != null) redirect(next);
  if (!profile) {
    return (
      <OnboardingShell>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ margin: 0, fontSize: 19, fontWeight: 600 }}>We couldn&apos;t load your profile</h1>
          <p style={{ margin: '4px 0 0', color: '#71717A' }}>Reload the page in a moment.</p>
        </div>
      </OnboardingShell>
    );
  }
  // what they picked in the guest onboarding (/start), if they came that way and it answers "What do you do?"
  const { supabase } = await getSession();
  const { data: lp } = await supabase.from('learner_progress').select('answers').eq('user_id', user.id).maybeSingle<{ answers: { role?: string } }>();
  const guessed = ({ school: 'school', college: 'college', teacher: 'teacher', working: 'working', business: 'business' } as Record<string, string>)[lp?.answers?.role ?? ''] ?? null;
  return <Onboarding profile={{ ...profile, occupation: profile.occupation ?? guessed }} known={profile.occupation ? null : guessed} next={next} again={!!profile.onboarded} />;
}
