import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import Shell from '@/learn/Shell';
import Market from '@/market/Market';

export const metadata: Metadata = { title: 'Marketplace · StemGrid' };

/* The marketplace, in the learner app's frame under the day sky. What it sells is in src/market/catalog.ts. */
export default async function MarketplacePage() {
  const { user, profile } = await getSession();
  if (!user) redirect('/login?next=/marketplace');
  if (!profile) redirect('/onboarding');
  const name = profile.display_name || profile.username || user.email?.split('@')[0] || '';

  return (
    <Shell name={name} avatarUrl={profile.avatar_url} active="/marketplace" space day>
      <Market owner={user.id} />
    </Shell>
  );
}
