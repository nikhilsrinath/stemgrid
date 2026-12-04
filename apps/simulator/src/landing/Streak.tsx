'use client';

/* The fourth screen: the daily streak. Max tosses a spark onto each day, the big flame grows with the count, and
   every seventh day it burns blue. Tap the scene to add a day. It is streak-stage.js in the stemgrid-app repo (see Hero.tsx). */

import { useEffect, useRef, useState } from 'react';
import { STAGE } from './stage';
import s from './streak.module.css';

export default function Streak() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [hot, setHot] = useState(false);

  useEffect(() => {
    let dead = false, asked = false, stage: { destroy(): void } | null = null;
    const load = async () => {
      asked = true;
      try {
        const [{ streak }] = await Promise.all([import(/* webpackIgnore: true */ /* turbopackIgnore: true */ STAGE), document.fonts.ready]);
        if (dead || !canvas.current) return;
        stage = streak(canvas.current, { theme: 'orange', still: matchMedia('(prefers-reduced-motion: reduce)').matches, onHot: (on: boolean) => { if (!dead) setHot(on); } });
      } catch { /* the words work without the scene */ }
    };
    const io = new IntersectionObserver(es => { if (!asked && es.some(e => e.isIntersecting)) load(); }, { rootMargin: '100% 0px' });
    io.observe(section.current!);
    return () => { dead = true; io.disconnect(); stage?.destroy(); };
  }, []);

  return (
    <section ref={section} className={s.streak} data-snap data-hot={hot || undefined} aria-labelledby="streak-h">
      <canvas ref={canvas} className={s.canvas} role="img" aria-label="Max tosses a spark onto each day of the week, and the streak flame grows day by day" />
      <div className={s.copy}>
        <h2 id="streak-h">Keep your fire burning</h2>
        <p>A few minutes a day is all it takes. Every day you learn feeds your streak, the flame grows, and Max cheers you on. Make it a whole week and it burns blue.</p>
      </div>
    </section>
  );
}
