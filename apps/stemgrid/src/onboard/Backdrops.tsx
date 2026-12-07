'use client';

/* Full-window backdrops behind a screen (Frame's backdrop slot), drawn with CSS only.
   Sky: behind the lesson-complete show. While Max flies in, pastel light drifts and speed streaks rush past; once he
   lands it warms into a party glow with twinkles; when he takes off the streaks come back as a vertical warp.
   Embers: behind the streak. A dark ember sky lit from below, rays of heat, a breathing glow and sparks rising. */

import { useMemo } from 'react';
import b from './backdrops.module.css';

const seeded = (i: number, n: number) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
const RAINBOW = ['#ff2a4d', '#ff7a00', '#ffcc00', '#22c55e', '#0ea5ff', '#4f46e5', '#a43cf5'];
type Css = React.CSSProperties & Record<`--${string}`, string | number>;

export function Sky({ stage }: { stage: 'fly' | 'show' | 'leave' }) {
  const streaks = useMemo(() => Array.from({ length: 22 }, (_, i) => ({
    left: seeded(i, 1) * 100, len: 80 + seeded(i, 2) * 140, dur: 0.55 + seeded(i, 3) * 0.7, delay: -seeded(i, 4) * 2,
    tint: i % 3 === 0 ? RAINBOW[i % RAINBOW.length] : '#ffffff', w: i % 4 === 0 ? 3 : 2,
  })), []);
  const twinkles = useMemo(() => Array.from({ length: 26 }, (_, i) => ({
    left: 4 + seeded(i, 5) * 92, top: 4 + seeded(i, 6) * 80, size: 10 + seeded(i, 7) * 18, delay: seeded(i, 8) * 2.4, dur: 1.6 + seeded(i, 9) * 1.6,
    color: RAINBOW[i % RAINBOW.length],
  })), []);
  return (
    <div className={b.sky} data-stage={stage} aria-hidden="true">
      <div className={b.aurora}><i /><i /><i /><i /><i /></div>
      <div className={b.party} />
      <div className={b.field}>
        {streaks.map((s, i) => (
          <b key={i} style={{ left: `${s.left}%`, height: s.len, width: s.w, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s`, '--tint': s.tint } as Css} />
        ))}
      </div>
      <div className={b.twinkles}>
        {twinkles.map((t, i) => (
          <i key={i} style={{ left: `${t.left}%`, top: `${t.top}%`, width: t.size, height: t.size, animationDelay: `${t.delay}s`, animationDuration: `${t.dur}s`, '--tint': t.color } as Css} />
        ))}
      </div>
    </div>
  );
}

export function Embers() {
  const sparks = useMemo(() => Array.from({ length: 46 }, (_, i) => ({
    left: seeded(i, 11) * 100, size: 2 + seeded(i, 12) * 5, dur: 3.2 + seeded(i, 13) * 4.5, delay: -seeded(i, 14) * 7,
    sway: (seeded(i, 15) - 0.5) * 120, hot: seeded(i, 16) > 0.6,
  })), []);
  return (
    <div className={b.embers} aria-hidden="true">
      <div className={b.heatRays} />
      <div className={b.haze}><i /><i /><i /></div>
      <div className={b.breath} />
      <div className={b.sparks}>
        {sparks.map((s, i) => (
          <i key={i} className={s.hot ? b.hot : ''} style={{ left: `${s.left}%`, width: s.size, height: s.size, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s`, '--sway': `${s.sway}px` } as Css} />
        ))}
      </div>
      <div className={b.floorGlow} />
    </div>
  );
}
