'use client';

/* The last screen: the apps are coming, the web is ready. Max surfs a rocket phone from morning to night; the sky
   follows. Tap the scene for a trick. It is fly-stage.js in the stemgrid-app repo (see Hero.tsx). */

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { appHref } from '@/lib/hosts';
import { STAGE } from './stage';
import hero from './hero.module.css';
import s from './fly.module.css';

export default function Fly() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let dead = false, asked = false, stage: { destroy(): void } | null = null;
    const load = async () => {
      asked = true;
      try {
        const { fly } = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ STAGE);
        if (dead || !canvas.current) return;
        stage = fly(canvas.current, { theme: 'orange', still: matchMedia('(prefers-reduced-motion: reduce)').matches, onPhase: (n: number) => { if (!dead) setPhase(n); } });
      } catch { /* the words work without the scene */ }
    };
    const io = new IntersectionObserver(es => { if (!asked && es.some(e => e.isIntersecting)) load(); }, { rootMargin: '100% 0px' });
    io.observe(section.current!);
    return () => { dead = true; io.disconnect(); stage?.destroy(); };
  }, []);

  return (
    <section ref={section} className={s.fly} data-snap data-phase={phase} aria-labelledby="fly-h">
      {[0, 1, 2, 3].map(i => <div key={i} className={s.sky} data-on={i === phase || undefined} aria-hidden="true" />)}
      <canvas ref={canvas} className={s.canvas} role="img" aria-label="Max surfs a rocket-powered phone through the clouds, from morning to night" />
      <div className={s.copy}>
        <h2 id="fly-h">Take Max everywhere</h2>
        <p>Soon on your phone. Right now on the web.</p>
        <div className={s.row}>
          <span className={s.store}>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.7c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.8 3-.8s1.8.8 3 .7c1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.3-2.5 1.3-2.6 0 0-2.5-1-2.5-3.6zM14.2 5.8c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z" /></svg>
            <span><small>Coming soon on</small>App Store</span>
          </span>
          <span className={s.store}>
            <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path fill="#00C3FF" d="M3.6 2.3v19.4L13.3 12z" /><path fill="#00E06A" d="m3.6 2.3 9.7 9.7 3-3z" /><path fill="#FF3A44" d="m3.6 21.7 9.7-9.7 3 3z" /><path fill="#FFCE00" d="m16.3 9 4.6 2.5c.6.3.6.7 0 1L16.3 15l-3-3z" /></svg>
            <span><small>Coming soon on</small>Google Play</span>
          </span>
          <Link href={appHref('/simulator')} className={`${hero.go} ${s.go}`}>
            <i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13.6 2 4.5 13.6h6L9.8 22l9.7-12.4h-6.3z" /></svg></i>
            Continue on web
          </Link>
        </div>
      </div>
    </section>
  );
}
