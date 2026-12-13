'use client';

import { useRouter } from 'next/navigation';
import { MaxProvider } from '@/onboard/Max';
import { LevelUp } from '@/onboard/Rewards';
import { useKeys } from '@/onboard/ui';
import o from '@/onboard/onboard.module.css';

/* The level-up email's "open my box": the app's own level-up mystery box, three taps, the level's Sparks (already
   in their wallet: the level paid them) rising out of it, then on to /learn. */
export default function Box({ level }: { level: number }) {
  const router = useRouter();
  useKeys();
  return (
    <div className={o.page}>
      <MaxProvider screen="mail-box">
        <LevelUp level={level} onNext={() => router.push('/learn')} />
      </MaxProvider>
    </div>
  );
}
