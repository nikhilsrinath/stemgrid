'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { KEY, clearLearner, loadLearner } from '@/lib/learner';
import { claimGuestProgress } from '../actions';
import o from '@/onboard/onboard.module.css';

/* Hands the guest's progress to the server once, clears the guest copy, and goes on to the learner's home
   (the proxy sends a brand-new account through /onboarding first). If saving fails, the guest copy stays,
   and they can try again. Skipping goes to the profile questions (/onboarding; an onboarded account is sent on to
   /learn): /learn would send a new account that has saved nothing back through /start. */
export default function Saved() {
  const router = useRouter();
  const [state, setState] = useState<'saving' | 'saved' | 'failed'>('saving');
  const once = useRef(false);

  const run = async () => {
    setState('saving');
    const has = typeof localStorage !== 'undefined' && localStorage.getItem(KEY);
    if (!has) { router.replace('/learn'); return; }
    const res = await claimGuestProgress(loadLearner()).catch(() => ({ ok: false as const, error: 'network' }));
    if (!res.ok) { setState('failed'); return; }
    clearLearner(); setState('saved');
    setTimeout(() => router.replace('/learn'), 1400);
  };
  useEffect(() => { if (once.current) return; once.current = true; run(); });   // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={o.page}>
      <main className={`${o.main} ${o.mainCenter}`} style={{ minHeight: '100dvh', paddingBottom: 20 }}>
        <div className={o.reward}>
          {state === 'saving' && <><span className={o.spinner} /><p className={o.lead}>Saving your circuit, XP and streak…</p></>}
          {state === 'saved' && <><div className={o.streakNum} style={{ fontSize: 64 }}>✓</div><h1 className={o.bigTitle}>All saved!</h1><p className={o.lead}>Your progress is on your account now.</p></>}
          {state === 'failed' && (
            <>
              <h1 className={o.bigTitle}>We couldn’t save just now</h1>
              <p className={o.lead}>Your progress is still safe on this device.</p>
              <button type="button" className={`${o.btn} ${o.btn_primary}`} onClick={run}>Try again</button>
              <button type="button" className={o.linkBtn} onClick={() => router.replace('/onboarding')}>Skip for now</button>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
