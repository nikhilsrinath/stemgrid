'use client';

/* The landing page's first screen: a title, one button, and the mascot floating among little electronics
   characters. The mascot plugs a cable into each part and makes it work; tap one to choose. Reaching for
   the button (hover or keyboard focus) powers every part at once.
   The scene is public/mascot/stage.js, built from packages/mascot (build-stage.mjs). It
   carries its own, newer three.js, so it is loaded at run time and never mixes with the simulator's. */

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { appHref } from '@/lib/hosts';
import { STAGE } from './stage';
import s from './hero.module.css';


export default function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<{ all(on: boolean): void; destroy(): void } | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');

  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const { mount } = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ STAGE);
        if (dead || !canvas.current) return;
        stage.current = mount(canvas.current, { theme: 'orange', still: matchMedia('(prefers-reduced-motion: reduce)').matches });
        setState('ready');
      } catch {
        if (!dead) setState('failed');
      }
    })();
    return () => { dead = true; stage.current?.destroy(); stage.current = null; };
  }, []);

  const power = (on: boolean) => () => stage.current?.all(on);

  return (
    <header className={s.hero} data-snap>
      <div className={s.copy}>
        <h1 className={s.title}>Learn electronics in the most fun and easiest way</h1>
        <p className={s.sub}>Short, animated lessons with Max. No kit and no experience needed.</p>
        <Link href={appHref('/start')} className={s.go} onMouseEnter={power(true)} onMouseLeave={power(false)} onFocus={power(true)} onBlur={power(false)}>
          <i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13.6 2 4.5 13.6h6L9.8 22l9.7-12.4h-6.3z" /></svg></i>
          Get started
        </Link>
      </div>
      <canvas ref={canvas} className={s.canvas} data-ready={state === 'ready' || undefined} role="img" aria-label="The StemGrid mascot, an orange robot, plugging a cable into an LED, a motor, a buzzer and other electronic parts" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {state === 'failed' && <img src="/mascot/hero.webp" alt="" className={s.canvas} data-ready="" data-scene="" draggable={false} />}
    </header>
  );
}
