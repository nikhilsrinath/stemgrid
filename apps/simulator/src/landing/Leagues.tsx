'use client';

/* The fifth screen: leagues. Max's pillar overtakes the parts one by one, takes the crown and moves up a league;
   the badge, the page colour and the list follow. It is league-stage.js in the stemgrid-app repo (see Hero.tsx). */

import { useEffect, useRef, useState } from 'react';
import { STAGE } from './stage';
import s from './leagues.module.css';

const LEAGUES = ['Copper', 'Silver', 'Gold', 'Quantum'];

export default function Leagues() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    let dead = false, asked = false, stage: { destroy(): void } | null = null;
    const load = async () => {
      asked = true;
      try {
        const { league } = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ STAGE);
        if (dead || !canvas.current) return;
        stage = league(canvas.current, { theme: 'orange', still: matchMedia('(prefers-reduced-motion: reduce)').matches, onLeague: (n: number) => { if (!dead) setAt(n); } });
      } catch { /* the words work without the scene */ }
    };
    const io = new IntersectionObserver(es => { if (!asked && es.some(e => e.isIntersecting)) load(); }, { rootMargin: '100% 0px' });
    io.observe(section.current!);
    return () => { dead = true; io.disconnect(); stage?.destroy(); };
  }, []);

  return (
    <section ref={section} className={s.leagues} data-league={at} aria-labelledby="leagues-h">
      <canvas ref={canvas} className={s.canvas} role="img" aria-label="Max climbs a leaderboard, overtaking the electronic parts one by one, and wins a crown" />
      <div className={s.copy}>
        <h2 id="leagues-h">Race your way to the top</h2>
        <p>Every lesson earns you points. Pass other learners on the weekly leaderboard, finish on top and move up a league, from Copper all the way to Quantum.</p>
        <ol className={s.list}>
          {LEAGUES.map((l, i) => <li key={l} data-on={i === at || undefined}><i aria-hidden="true" />{l}</li>)}
        </ol>
      </div>
    </section>
  );
}
