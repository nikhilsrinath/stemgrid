import type { Metadata } from 'next';
import { providerButtons } from '@/lib/origin';
import { safeNext } from '@/lib/safe-next';
import { InstitutionFlow } from '../forms';
import { SignupForm } from '../learner';

export async function generateMetadata({ searchParams }: PageProps<'/signup'>): Promise<Metadata> {
  const as = (await searchParams).as;
  return { title: as === 'institution' ? { absolute: 'Partner with StemGrid' } : 'Create your profile' };
}

/* /signup is the learner sign-up. /signup?as=institution is the separate enquiry form for schools and organisations
   (linked from the footer and the onboarding); the learner page never shows it. */
export default async function SignupPage({ searchParams }: PageProps<'/signup'>) {
  const q = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  if (one(q.as) === 'institution') return <InstitutionFlow />;
  return <SignupForm next={safeNext(one(q.next))} error={one(q.error)?.slice(0, 200)} providers={await providerButtons()} />;
}
