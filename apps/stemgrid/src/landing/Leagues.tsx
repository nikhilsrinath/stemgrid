'use client';

/* The fifth screen: the eight weekly leagues. Max climbs a spiral tower of league platforms, from Copper at the
   bottom to Legend at the top, takes the crown and slides back down. The big badge, the ladder and the page colour
   follow the league he is standing on. It is league-stage.js in packages/mascot (see Hero.tsx); the colours
   below match its METALS. */

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { STAGE } from './stage';
import s from './leagues.module.css';

// name, rim, plate
const LEAGUES: [string, string, string][] = [
  ['Copper', '#b8551f', '#f0965a'], ['Bronze', '#7f4b1e', '#c88a4c'], ['Silver', '#8494a8', '#dde5ee'], ['Gold', '#d99400', '#ffd542'],
  ['Platinum', '#3f9c98', '#c2f0ea'], ['Diamond', '#2f7dff', '#bfe2ff'], ['Master', '#8a2be2', '#d7a8ff'], ['Legend', '#ff2d55', '#ffc53d'],
];
const hue = (i: number) => ({ '--rim': LEAGUES[i][1], '--plate': LEAGUES[i][2] }) as CSSProperties;

export default function Leagues() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const copy = useRef<HTMLDivElement>(null);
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
    // Hold the elements, not the refs: React nulls the refs as soon as the page unmounts (e.g. "Get started" to /start),
    // but the useEffect cleanup that disconnects the observers runs a little later, so one last resize can land in between.
    const sec = section.current!, words = copy.current!;
    const io = new IntersectionObserver(es => { if (!asked && es.some(e => e.isIntersecting)) load(); }, { rootMargin: '100% 0px' });
    io.observe(sec);
    // where the words end, so on phones the tower can fade out underneath them (leagues.module.css)
    const ro = new ResizeObserver(() => sec.style.setProperty('--copy', `${words.offsetTop + words.offsetHeight}px`));
    ro.observe(words);
    return () => { dead = true; io.disconnect(); ro.disconnect(); stage?.destroy(); };
  }, []);

  return (
    <section ref={section} className={s.leagues} data-snap data-league={at} style={hue(at)} aria-labelledby="leagues-h">
      <canvas ref={canvas} className={s.canvas} role="img" aria-label="Max hops up a spiral tower of eight league platforms, from Copper to Legend, and wins a crown at the top" />
      <div ref={copy} className={s.copy}>
        <p className={s.eyebrow}>Weekly leagues <span className={s.soonTag}>Coming soon</span></p>
        <h2 id="leagues-h">Climb from Copper to Legend</h2>
        <p className={s.text}>Every lesson earns you XP. Finish the week near the top of your league and you move up to the next one. Eight leagues stand between you and Legend. How high can you go?</p>

        <div className={s.now} aria-live="polite">
          <span className={s.badge} aria-hidden="true"><i key={at} /></span>
          <span className={s.nowText}>
            <small>League {at + 1} of 8</small>
            <strong key={at}>{LEAGUES[at][0]}</strong>
          </span>
        </div>

        <ol className={s.ladder} style={{ '--fill': at / 7 } as CSSProperties} aria-label="The eight leagues, lowest first">
          {LEAGUES.map(([name], i) => (
            <li key={name} style={hue(i)} data-done={i < at || undefined} data-on={i === at || undefined} aria-current={i === at ? 'step' : undefined}>
              <i aria-hidden="true" /><span>{name}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
