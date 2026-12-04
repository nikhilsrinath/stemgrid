'use client';

/* The frame for the learner auth pages (sign in, sign up, forgot and reset password), in the onboarding's look:
   a white page, a close button and a "Log in" / "Sign up" switch on top, one narrow column, and Max, who greets
   you and reads out anything that went wrong. Max is the onboarding's own (src/onboard/Max.tsx). */

import Link from 'next/link';
import { useEffect, type ReactNode } from 'react';
import { MaxProvider, MaxSpot, Say, useMax } from '@/onboard/Max';
import type { Mood } from '@/onboard/stage';
import o from '@/onboard/onboard.module.css';
import s from './signin.module.css';

export function AuthCard({ close, swap, children }: {
  close: string;
  swap?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <div className={o.page}>
      <MaxProvider screen="auth">
        <div className={s.shell}>
          <header className={s.top}>
            <div className={s.topIn}>
              <Link href={close} className={s.close} aria-label="Close">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
              </Link>
              {swap && <Link href={swap.href} className={s.switch}>{swap.label}</Link>}
            </div>
          </header>
          <main className={s.main}>{children}</main>
        </div>
      </MaxProvider>
    </div>
  );
}

/** Max beside his speech bubble. With oops set, the bubble turns rose and he looks sorry. */
export function MaxSays({ text, mood = 'happy', oops }: { text: string; mood?: Mood; oops?: boolean }) {
  const { guide } = useMax();
  useEffect(() => { guide?.enter('wave'); }, [guide]);
  return (
    <div className={s.hello}>
      <MaxSpot size={130} />
      <Say key={text} text={text} mood={oops ? 'sad' : mood} className={oops ? s.oops : undefined} />
    </div>
  );
}
