'use client';

import { useState } from 'react';
import { MaxProvider } from '@/onboard/Max';
import { LevelUp } from '@/onboard/Rewards';
import { useKeys } from '@/onboard/ui';
import o from '@/onboard/onboard.module.css';

export default function Preview({ level }: { level: number }) {
  const [run, setRun] = useState(0);   // Continue replays it
  useKeys();
  return (
    <div className={o.page}>
      <MaxProvider screen={`levelup:${run}`}>
        <LevelUp key={run} level={level} onNext={() => setRun(r => r + 1)} />
      </MaxProvider>
    </div>
  );
}
