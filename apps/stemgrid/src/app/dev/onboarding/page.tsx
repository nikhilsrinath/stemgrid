import { notFound } from 'next/navigation';
import Onboarding from '../../(app)/onboarding/Onboarding';

export const metadata = { title: 'Profile set-up preview · StemGrid (dev)' };

/* /onboarding without signing in, to build and check its look. Development only. ?name= sets the name it starts
   with and ?at=0 to 7 the step it opens on. The last step's Start learning needs a real session, so it fails here. */
export default async function OnboardingPreview({ searchParams }: { searchParams: Promise<{ name?: string; at?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound();
  const { name = 'ashvin kumar', at } = await searchParams;
  const now = new Date().toISOString();
  return (
    <Onboarding next="/learn" at={Math.min(7, Math.max(0, Number(at) || 0))} profile={{
      id: 'preview', username: null, display_name: name, avatar_url: null, role: null, bio: '', age: null, occupation: null, grade: null, school: '', city: '', onboarded: false, created_at: now, updated_at: now,
    }} />
  );
}
