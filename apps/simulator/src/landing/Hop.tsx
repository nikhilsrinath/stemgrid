'use client';

/* The third screen: three big words that Max hops along. Each one squashes and lights up as Max lands on it;
   point at a word (or tap it) to call Max over. The scene is hop-stage.js in the stemgrid-app repo (see Hero.tsx). */

import { useEffect, useRef, useState } from 'react';
import { STAGE } from './stage';
import s from './hop.module.css';

const WORDS = ['FUN.', 'EASY.', 'REAL.'];
const MOODS = ['laughing', 'cool', 'excited'];

export default function Hop() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const words = useRef<(HTMLSpanElement | null)[]>([]);
  const stage = useRef<{ to(i: number): void; destroy(): void } | null>(null);
  const [lit, setLit] = useState(-1);

  useEffect(() => {
    let dead = false, asked = false;
    // the middle of each word's top edge, and the height of its capitals
    const spots = () => {
      const box = canvas.current!.getBoundingClientRect(), ctx = document.createElement('canvas').getContext('2d')!;
      return words.current.map(el => {
        const c = getComputedStyle(el!); ctx.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`;
        const h = ctx.measureText('E').actualBoundingBoxAscent, r = el!.getBoundingClientRect(), dot = parseFloat(c.fontSize) * 0.2;
        const base = el!.parentElement!.querySelector('i')!.getBoundingClientRect().bottom;
        return { x: r.left + (r.width - dot) / 2 - box.left, y: base - h - box.top, h };
      });
    };
    const load = async () => {
      asked = true;
      try {
        const [{ hop }] = await Promise.all([import(/* webpackIgnore: true */ /* turbopackIgnore: true */ STAGE), document.fonts.ready]);
        if (dead || !canvas.current) return;
        stage.current = hop(canvas.current, {
          theme: 'orange', still: matchMedia('(prefers-reduced-motion: reduce)').matches, moods: MOODS, spots,
          onLand: (i: number) => { if (!dead) setLit(i); },
          onPress: (i: number, p: number) => { const el = words.current[i]; if (el) el.style.transform = `scale(${1 + p * 0.12}, ${1 - p})`; },
        });
      } catch { /* the words work without Max */ }
    };
    const io = new IntersectionObserver(es => { if (!asked && es.some(e => e.isIntersecting)) load(); }, { rootMargin: '100% 0px' });
    io.observe(section.current!);
    return () => { dead = true; io.disconnect(); stage.current?.destroy(); stage.current = null; };
  }, []);

  return (
    <section ref={section} className={s.hop} data-snap aria-labelledby="hop-h">
      <canvas ref={canvas} className={s.canvas} aria-hidden="true" />
      <h2 id="hop-h" className={s.words} aria-label="Fun. Easy. Real.">
        {WORDS.map((w, i) => (
          <span key={w} className={s.cell} aria-hidden="true" onPointerEnter={() => stage.current?.to(i)} onClick={() => stage.current?.to(i)}>
            <span ref={el => { words.current[i] = el; }} className={s.word} data-lit={lit === i || undefined}>{w}</span><i />
          </span>
        ))}
      </h2>
      <p className={s.text}>Learning with Max feels like play. Snap parts together, light things up and watch them move, in small steps anyone can follow. Everything works like the real thing, so you can go on to build your own robot.</p>
    </section>
  );
}
