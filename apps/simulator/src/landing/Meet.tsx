'use client';

/* The second screen: Max introduces himself. The screen stays put while you scroll through three lines,
   and Max acts each one out: jumps in and waves, juggles the parts, then the parts build themselves into a
   robot that switches on and fills the screen with light. Without motion, all three lines and the finished
   robot are shown at once. The scene is meet-stage.js in the stemgrid-app repo (see Hero.tsx). */

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { STAGE } from './stage';
import s from './meet.module.css';

const LINES = ['Hi, I’m Max.', 'I’ll teach you electronics in the most fun and coolest way possible.', 'You’ll end up building a robot!'];
const WORD = 150;                       // ms between spoken words
const talkFor = (beat: number) => (LINES[beat]?.split(' ').length ?? 0) * WORD + 250;

export default function Meet() {
  const track = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [beat, setBeat] = useState(-1);
  const [still, setStill] = useState(false);
  const [light, setLight] = useState<[number, number] | null>(null);
  const stage = useRef<{ beat(n: number, ms?: number): void; destroy(): void } | null>(null);
  const now = useRef(-1);

  useEffect(() => {
    const el = track.current!, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dead = false, asked = false;
    setStill(calm);
    const load = async () => {
      asked = true;
      try {
        const { meet } = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ STAGE);
        if (dead || !canvas.current) return;
        stage.current = meet(canvas.current, { theme: 'orange', still: calm, onBoot: (at: [number, number] | null) => { if (!dead) setLight(at); } });
        stage.current!.beat(now.current, talkFor(now.current));
      } catch { /* the words still work without the scene */ }
    };
    const read = () => {
      const r = el.getBoundingClientRect(), H = innerHeight;
      if (!asked && r.top < H * 1.6) load();
      const p = -r.top / Math.max(1, r.height - H);   // 0, .5 and 1 at the three snap marks
      const b = calm ? 2 : r.top > H * 0.45 ? -1 : p < 0.27 ? 0 : p < 0.6 ? 1 : 2;
      if (b === now.current) return;
      now.current = b; setBeat(b); stage.current?.beat(b, talkFor(b));
    };
    read();
    addEventListener('scroll', read, { passive: true }); addEventListener('resize', read);
    return () => { dead = true; removeEventListener('scroll', read); removeEventListener('resize', read); stage.current?.destroy(); stage.current = null; };
  }, []);

  return (
    <section ref={track} className={s.track} data-still={still || undefined} aria-label="Meet Max">
      {[0, 1, 2].map(i => <i key={i} className={s.mark} data-snap aria-hidden="true" />)}
      <div className={s.pin} data-lit={light ? '' : undefined} style={light ? ({ '--x': `${light[0] * 100}%`, '--y': `${light[1] * 100}%` } as CSSProperties) : undefined}>
        <div className={s.light} aria-hidden="true"><i /></div>
        <div className={s.lines}>
          {LINES.map((line, i) => (
            <p key={line} className={s.line} data-on={still || beat === i || undefined}>
              {line.split(' ').map((w, j) => <span key={j}><span className={s.word} style={{ '--d': `${j * WORD}ms` } as CSSProperties}>{w}</span> </span>)}
            </p>
          ))}
        </div>
        <canvas ref={canvas} className={s.canvas} role="img" aria-label="Max the robot waves, juggles electronic parts, and the parts build themselves into a little flying robot" />
      </div>
    </section>
  );
}
