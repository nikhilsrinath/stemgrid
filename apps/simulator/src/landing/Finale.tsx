'use client';

/* The final call: parts rain into a box, Max ducks in after them, and robots come out. Reaching for the button
   gets everyone dancing. It is box-stage.js in the stemgrid-app repo (see Hero.tsx). */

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
        const { box } = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ STAGE);
        if (dead || !canvas.current) return;
        stage.current = box(canvas.current, { theme: 'orange', still: matchMedia('(prefers-reduced-motion: reduce)').matches });
      } catch { /* the words work without the scene */ }
    };
    const io = new IntersectionObserver(es => { if (!asked && es.some(e => e.isIntersecting)) load(); }, { rootMargin: '100% 0px' });
    io.observe(section.current!);
    return () => { dead = true; io.disconnect(); stage.current?.destroy(); stage.current = null; };
  }, []);

  const cheer = (on: boolean) => () => stage.current?.cheer(on);

  return (
    <section ref={section} className={s.finale} aria-labelledby="finale-h">
      <canvas ref={canvas} className={s.canvas} role="img" aria-label="Electronic parts rain into a box, Max dives in after them, and little robots pop out" />
      <div className={s.copy}>
        <h2 id="finale-h">Learn electronics with Stemgrid</h2>
        <Link href={appHref('/simulator')} className={`${hero.go} ${s.go}`} onMouseEnter={cheer(true)} onMouseLeave={cheer(false)} onFocus={cheer(true)} onBlur={cheer(false)}>
          <i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13.6 2 4.5 13.6h6L9.8 22l9.7-12.4h-6.3z" /></svg></i>
          Get started
        </Link>
      </div>
    </section>
  );
}
