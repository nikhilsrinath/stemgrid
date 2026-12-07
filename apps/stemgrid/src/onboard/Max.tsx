'use client';

/* Max, the voice of the onboarding. One canvas stays mounted for the whole flow and glides (transform only, so it
   stays smooth) to wherever the current screen puts a <MaxSpot>: big in the middle, small beside a question, or
   rising from the bottom edge. With no spot on the screen he fades out and his scene stops drawing.
   <Say> is his speech bubble: it types the line out while his mouth moves, with soft voice blips. */

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { loadOnboard, type Guide, type Mood, type OnboardModule } from './stage';
import { sfx } from './sound';
import o from './onboard.module.css';

const BASE = 320;                                    // the canvas's own size in CSS pixels; spots scale it

type Ctx = { guide: Guide | null; mod: OnboardModule | null; failed: boolean };
const MaxCtx = createContext<Ctx>({ guide: null, mod: null, failed: false });
export const useMax = () => useContext(MaxCtx);

export function MaxProvider({ children, screen }: { children: ReactNode; screen: string }) {
  const host = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const [ctx, setCtx] = useState<Ctx>({ guide: null, mod: null, failed: false });
  const shown = useRef(false);

  useEffect(() => {
    let dead = false, g: Guide | null = null;
    loadOnboard().then(mod => {
      if (dead || !canvas.current) return;
      g = mod.guide(canvas.current, { theme: 'orange', still: matchMedia('(prefers-reduced-motion: reduce)').matches, onTap: () => sfx.tap() });
      setCtx({ guide: g, mod, failed: false });
    }).catch(() => { if (!dead) setCtx(c => ({ ...c, failed: true })); });
    return () => { dead = true; g?.destroy(); };
  }, []);

  // follow the screen's spot
  useLayoutEffect(() => {
    const el = host.current, root = el?.parentElement; if (!el || !root) return;
    let raf = 0, until = performance.now() + 900;
    const place = (instant = false) => {
      const spot = root.querySelector<HTMLElement>('[data-max-spot]');
      if (!spot) {
        el.style.opacity = '0'; el.style.pointerEvents = 'none'; shown.current = false; ctx.guide?.pause(true); return;
      }
      const r = spot.getBoundingClientRect(), R = root.getBoundingClientRect(), s = r.width / BASE;
      const x = r.left - R.left, y = r.top - R.top + (r.height - BASE * s);
      const rise = spot.dataset.maxSpot === 'rise';
      if (!shown.current || instant) {
        el.style.transition = 'none';
        el.style.transform = `translate(${x}px, ${y + (rise ? r.height * 0.9 : 24)}px) scale(${s})`;
        el.style.opacity = '0';
        void el.offsetWidth;
        el.style.transition = '';
      }
      shown.current = true; ctx.guide?.pause(false);
      el.style.transform = `translate(${x}px, ${y}px) scale(${s})`; el.style.opacity = '1'; el.style.pointerEvents = '';
    };
    place();
    const tick = () => { place(); if (performance.now() < until) raf = requestAnimationFrame(tick); };   // settle while the screen lays out
    raf = requestAnimationFrame(tick);
    const onResize = () => { until = performance.now() + 300; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    addEventListener('resize', onResize);
    // a spot can also come, go or be swapped for another inside a screen (Max popping up mid-lesson, the next question)
    let had = root.querySelector('[data-max-spot]');
    const mo = new MutationObserver(() => { const now = root.querySelector('[data-max-spot]'); if (now !== had) { had = now; onResize(); } });
    mo.observe(root, { childList: true, subtree: true });
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', onResize); mo.disconnect(); };
  }, [screen, ctx.guide]);

  return (
    <MaxCtx.Provider value={ctx}>
      {children}
      <div ref={host} className={o.maxHost} style={{ width: BASE, height: BASE, opacity: 0 }} aria-hidden="true">
        <canvas ref={canvas} className={o.maxCanvas} width={BASE} height={BASE} />
      </div>
    </MaxCtx.Provider>
  );
}

/** Where Max stands on this screen. size: CSS pixels wide. rise: he comes up from below. */
export function MaxSpot({ size, rise, className }: { size: number; rise?: boolean; className?: string }) {
  return <div data-max-spot={rise ? 'rise' : ''} className={`${o.maxSpot} ${className ?? ''}`} style={{ width: size, height: size }} />;
}

/** A line from Max: typed out, with his mouth moving. tail: which way the bubble points (at Max). */
export function Say({ text, mood, tail = 'left', delay = 0, onDone, className, children }: {
  text: string; mood?: Mood; tail?: 'left' | 'bottom' | 'none'; delay?: number; onDone?: () => void; className?: string; children?: ReactNode;
}) {
  const { guide } = useMax();
  const [n, setN] = useState(0);
  const done = useRef(onDone); done.current = onDone;
  const reduced = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (mood) guide?.mood(mood);
  }, [guide, mood, text]);

  useEffect(() => {
    setN(reduced ? text.length : 0);
    if (reduced) { done.current?.(); return; }
    let i = 0, timer = 0;
    const per = text.length > 90 ? 17 : 24;
    const start = window.setTimeout(() => {
      guide?.say(text.length * per + 150);
      timer = window.setInterval(() => {
        i += 1; setN(i);
        if (i % 3 === 1 && /\w/.test(text[i - 1] ?? '')) sfx.blip(i);
        if (i >= text.length) { clearInterval(timer); done.current?.(); }
      }, per);
    }, delay);
    return () => { clearTimeout(start); clearInterval(timer); guide?.hush(); };
  }, [text, guide, delay, reduced]);

  return (
    <div className={`${o.bubble} ${o['tail_' + tail]} ${className ?? ''}`} role="status" aria-live="polite">
      <span className={o.sr}>{text}</span>
      <span aria-hidden="true">
        <span>{text.slice(0, n)}</span><span className={o.ghostText}>{text.slice(n)}</span>
      </span>
      {children}
    </div>
  );
}
