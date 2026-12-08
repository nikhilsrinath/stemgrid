import { notFound } from 'next/navigation';
import Shell from '@/learn/Shell';
import Market from '@/market/Market';

export const metadata = { title: 'Marketplace preview · StemGrid (dev)' };

/* /marketplace without signing in, to build and check its look. Development only. The wallet is a separate
   "dev" one in this browser: clear localStorage['sg:wallet:dev'] to start again. */
export default function MarketPreview() {
  if (process.env.NODE_ENV === 'production') notFound();
  return (
    <Shell name="Max" avatarUrl={null} active="/marketplace" space day>
      <Market owner="dev" />
    </Shell>
  );
}
