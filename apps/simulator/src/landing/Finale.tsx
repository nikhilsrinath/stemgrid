'use client';

/* The final call: Max at the centre of an atom, the six parts circling him like electrons. His eyes follow the pointer;
   reaching for the button spins the orbits up and gets him cheering, and a tap on him makes him jump. It is
   orbit-stage.js in the stemgrid-app repo (see Hero.tsx). */

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { appHref } from '@/lib/hosts';
import { STAGE } from './stage';
import hero from './hero.module.css';
import s from './finale.module.css';

export default function Finale() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<{ cheer(on: boolean): void; destroy(): void } | null>(null);

  useEffect(() => {
    let dead = false, asked = false;
    const load = async () => {
      asked = true;
      try {
        const { orbit } = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ STAGE);
        if (dead || !canvas.current) return;
        stage.current = orbit(canvas.current, { theme: 'orange', still: matchMedia('(prefers-reduced-motion: reduce)').matches });
      } catch { /* the words work without the scene */ }
    };
    const io = new IntersectionObserver(es => { if (!asked && es.some(e => e.isIntersecting)) load(); }, { rootMargin: '100% 0px' });
    io.observe(section.current!);
    return () => { dead = true; io.disconnect(); stage.current?.destroy(); stage.current = null; };
  }, []);

  const cheer = (on: boolean) => () => stage.current?.cheer(on);

  return (
    <section ref={section} className={s.finale} data-snap aria-labelledby="finale-h">
      <canvas ref={canvas} className={s.canvas} role="img" aria-label="Max stands on a glowing plate while six little electronic parts circle him like electrons round an atom" />
      <div className={s.copy}>
        <h2 id="finale-h">Learn electronics with <span>Max</span></h2>
        <p>Snap, wire and code your first circuit today.</p>
        <Link href={appHref('/simulator')} className={`${hero.go} ${s.go}`} onMouseEnter={cheer(true)} onMouseLeave={cheer(false)} onFocus={cheer(true)} onBlur={cheer(false)}>
          <i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13.6 2 4.5 13.6h6L9.8 22l9.7-12.4h-6.3z" /></svg></i>
          Get started
        </Link>
      </div>
    </section>
  );
}
