'use client';

/* The frame for the learner auth pages (sign in, sign up, forgot and reset password) and Max's mail pages: a two-sided
   screen. On one side a rounded day-sky panel (Battery Planet's light: white-blue sky, drifting clouds, a warm sun)
   with the logo, a headline and Max standing big on a little planet, talking from a bubble over his head; on the
   other the form, under a close button and a "Log in" / "Sign up" switch. On phones the sky shrinks to a band above
   the form, Max beside his bubble. Max is the onboarding's own (src/onboard/Max.tsx); <MaxSays>, written inside the
   form's children, is sent into the sky panel through a portal, so the pages keep one simple API. */

import Link from 'next/link';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { MaxProvider, MaxSpot, Say, useMax } from '@/onboard/Max';
import type { Mood } from '@/onboard/stage';
import BrandLogo from '@/ui/BrandLogo';
import { HOME_HREF } from '@/lib/hosts';
import o from '@/onboard/onboard.module.css';
import s from './signin.module.css';

const Stage = createContext<HTMLElement | null>(null);

export function AuthCard({ close, swap, children }: {
  close: string;
  swap?: { href: string; label: string };
  children: ReactNode;
}) {
  const [stage, setStage] = useState<HTMLElement | null>(null);
  return (
    <div className={o.page}>
      <MaxProvider screen="auth">
        <div className={s.split}>
          <aside className={s.side}>
            <div className={s.sky} aria-hidden="true"><i /><i /></div>
            <div className={s.sun} aria-hidden="true" />
            <div className={s.planet} aria-hidden="true" />
            <Link href={HOME_HREF} className={s.logo} aria-label="StemGrid home"><BrandLogo height={34} /></Link>
            <p className={s.tag}>Learn electronics<br />the <em>fun</em> way.</p>
            <div ref={setStage} className={s.stage} />
          </aside>

          <header className={s.top}>
            <Link href={close} className={s.close} aria-label="Close">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
            </Link>
            {swap && <Link href={swap.href} className={s.switch}>{swap.label}</Link>}
          </header>

          <Stage.Provider value={stage}>
            <main className={s.main}>{children}</main>
          </Stage.Provider>
        </div>
      </MaxProvider>
    </div>
  );
}

/** Max in the sky panel, talking from his bubble. With oops set, the bubble turns rose and he looks sorry. */
export function MaxSays({ text, mood = 'happy', oops }: { text: string; mood?: Mood; oops?: boolean }) {
  const { guide } = useMax();
  const stage = useContext(Stage);
  useEffect(() => { guide?.enter('wave'); }, [guide]);
  if (!stage) return null;
  return createPortal(
    <div className={s.hello}>
      <Say key={text} text={text} mood={oops ? 'sad' : mood} className={`${s.say} ${oops ? s.oops : ''}`} />
      <MaxSpot size={320} className={s.spot} />
    </div>,
    stage,
  );
}
