import { notFound } from 'next/navigation';
import Shell from '@/learn/Shell';
import Market from '@/market/Market';

export const metadata = { title: 'Marketplace preview · StemGrid (dev)' };

/* /marketplace without signing in, to build and check its look. Development only. The wallet is a pretend one with
   enough Sparks to buy something; buying only changes the page (reload to start again). */
export default function MarketPreview() {
  if (process.env.NODE_ENV === 'production') notFound();
  return (
    <Shell name="Max" avatarUrl={null} active="/marketplace" space day>
      <Market wallet={{ sparks: 1600, freezes: 1, hearts: 2, heartsBought: 0, owned: [], wearing: {}, buddy: 'max' }} live={false} />
    </Shell>
  );
}
