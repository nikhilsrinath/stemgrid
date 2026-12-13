'use client';

/* The Universes, said simply (owner's redesign, 11 Dec 2026: the first version had too much to read). One line on
   the idea, then the four live universes as big planets in a row (the app's own Planet), floating in deep space.
   When the section comes into view their rings light up one by one, a planet at a time, as lessons do in the app;
   then a trail of the 26 still to come runs off towards Arduino. Point at (or tap) a planet and it lights up again.
   With reduced motion every ring is simply lit. Update LIVE when a universe goes live. */

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Planet from '../learn/Planet';
import s from './universes.module.css';

type Theme = { c: string; dk: string; c2: string; ink: string };
const LIVE: { world: string; part: string; theme: Theme }[] = [
  { world: 'Battery Planet', part: 'Batteries', theme: { c: '#f7c948', dk: '#c9921a', c2: '#ff9f1c', ink: '#2b1d00' } },
  { world: 'Wire World', part: 'Wires', theme: { c: '#e8833a', dk: '#bb5b16', c2: '#f3462f', ink: '#201004' } },
  { world: 'LED Land', part: 'LEDs', theme: { c: '#ff4f8b', dk: '#c2185b', c2: '#8b5cff', ink: '#2a0414' } },
  { world: 'Resistor Rock', part: 'Resistors', theme: { c: '#a77bf3', dk: '#681dea', c2: '#7d74fa', ink: '#0e0321' } },
];
// the next universes' colours, for the trail (docs/universe-plan.html)
const NEXT = ['#2ec4b6', '#5ab8f0', '#cfd8e3', '#ff7a59', '#4cc38a', '#b4bccb', '#d9a441', '#f29e6d', '#7ae0ff', '#3f8cff', '#8fa3bf', '#ffb627'];

const RING_MS = 650;       // one ring lighting

export default function Universes() {
  const section = useRef<HTMLElement>(null);
  const [lit, setLit] = useState<number[]>([0, 0, 0, 0]);   // rings lit on each planet
  const [go, setGo] = useState(false);
  const [calm, setCalm] = useState(false);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCalm(reduce);
    if (reduce) { setLit([4, 4, 4, 4]); return; }
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setGo(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  // light the planets in turn, ring by ring
  useEffect(() => {
    if (!go || calm) return;
    const p = lit.findIndex(n => n < 4);
    if (p < 0) return;
    const t = setTimeout(() => setLit(l => l.map((n, i) => (i === p ? n + 1 : n))), lit[p] === 0 ? 500 : RING_MS);
    return () => clearTimeout(t);
  }, [go, calm, lit]);

  const relight = (i: number) => { if (!calm && lit.every(n => n === 4)) setLit(l => l.map((n, j) => (j === i ? 0 : n))); };

  return (
    <section ref={section} className={s.universes} data-snap aria-labelledby="uni-h">
      <div className={s.sky} aria-hidden="true" />
      <div className={s.head}>
        <p className={s.eyebrow}>The Universes</p>
        <h2 id="uni-h">One part. One universe.</h2>
        <p className={s.lede}>Every lesson lights a ring. Light all four, and you’ve mastered that part.</p>
      </div>

      <ol className={s.planets}>
        {LIVE.map((u, i) => (
          <li key={u.world} style={{ '--c': u.theme.c, '--i': i } as CSSProperties} data-done={lit[i] === 4 || undefined}
            onPointerEnter={() => relight(i)} onClick={() => relight(i)}>
            <div className={s.float}>
              <Planet key={lit[i]} theme={u.theme} size={260} lit={lit[i]} fresh={!calm && lit[i] > 0 ? lit[i] - 1 : undefined} alive={!calm} className={s.planet} />
            </div>
            <span className={s.part}>{u.part}</span>
            <h3>{u.world}</h3>
          </li>
        ))}
      </ol>

      <div className={s.trail}>
        <span className={s.dots} aria-hidden="true">
          {NEXT.map((c, i) => <i key={i} style={{ '--c': c, '--j': i } as CSSProperties} />)}
        </span>
        <p><b>+26</b> more on the way, all the way to <b>Arduino</b></p>
      </div>
    </section>
  );
}
