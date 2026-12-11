import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { START_SPARKS } from '@/lib/learner';
import { getSession, supabaseServer } from '@/lib/supabase/server';
import Shell from '@/learn/Shell';
import Market from '@/market/Market';
import type { Wallet } from '@/market/wallet';

export const metadata: Metadata = { title: 'Marketplace · StemGrid' };

/* The marketplace, in the learner app's frame under the day sky. What it sells is in src/market/catalog.ts; the
   learner's Sparks and items come from my_wallet(). */
export default async function MarketplacePage() {
  const { user, profile } = await getSession();
  if (!user) redirect('/login?next=/marketplace');
  if (!profile) redirect('/onboarding');
  const name = profile.display_name || profile.username || user.email?.split('@')[0] || '';
  const supabase = await supabaseServer();
  const { data } = await supabase.rpc('my_wallet');
  const wallet = (data as Wallet | null) ?? { sparks: START_SPARKS, freezes: 0, hearts: 3, heartsBought: 0, owned: [], wearing: {}, buddy: 'max' };

  return (
    <Shell name={name} avatarUrl={profile.avatar_url} active="/marketplace" space day>
      <Market wallet={wallet} />
    </Shell>
  );
}
