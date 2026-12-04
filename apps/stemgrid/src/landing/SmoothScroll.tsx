'use client';

/* Full-screen snap scrolling for the landing page (no dependency).
   Every screen of the page is exactly one viewport tall and marked with data-snap (Meet, which plays three
   lines while it stays put, has a mark for each line). On a computer one wheel or trackpad gesture, or one key
   (arrows, Page Up/Down, Space, Home, End), glides to the next or previous mark with a slow ease-in-out; a
   scrollbar drag settles on the nearest mark when it ends. A gesture moves exactly one screen, however big it is:
   everything after it (wheel spin, trackpad momentum, which keeps firing long after the fingers lift) is
   swallowed, and the wheel only counts again after it has been completely still for QUIET_MS, or when it turns
   the other way. Nothing counts while a slide is still gliding.
   Phones and tablets use native CSS scroll snapping instead (landing.module.css), which feels right under a
   finger. After every frame it scrolls it fires 'sg:scroll' for anything that wants to follow in the same frame.
   Opt an element out with data-native-scroll. Off with reduced motion: then the page scrolls normally. */

import { useEffect } from 'react';

let api: { to: (y: number) => void } | null = null;

export function smoothTo(y: number) {
  if (api) api.to(y);
  else scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

const SLIDE_MS = 1250;       // one screen: slow and smooth
const EXTRA_MS = 220;        // added per extra screen on longer jumps (Home / End), up to MAX_MS
const MAX_MS = 2200;
const QUIET_MS = 320;        // wheel silence that ends a gesture
const TRIGGER = 24;          // px of wheel travel that starts a slide (ignores trackpad jitter)
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const touchFirst = matchMedia('(hover: none) and (pointer: coarse)').matches;
    const root = document.documentElement;
    let raf = 0, tween: { from: number; to: number; t0: number; dur: number } | null = null, expected = -1;

    const maxY = () => root.scrollHeight - innerHeight;
    const points = () => {
      const ys = [...document.querySelectorAll<HTMLElement>('[data-snap]')]
        .filter(el => el.getClientRects().length)
        .map(el => Math.min(maxY(), Math.round(el.getBoundingClientRect().top + scrollY)));
      return [...new Set(ys)].sort((a, b) => a - b);
    };
    const nearest = () => {
      const ps = points(), y = scrollY;
      return ps.reduce((best, p) => (Math.abs(p - y) < Math.abs(best - y) ? p : best), ps[0] ?? 0);
    };

    const frame = (now: number) => {
      if (!tween) { raf = 0; return; }
      const u = Math.min(1, (now - tween.t0) / tween.dur);
      expected = Math.round(tween.from + (tween.to - tween.from) * easeInOut(u));
      scrollTo(0, expected);
      dispatchEvent(new Event('sg:scroll'));
      if (u >= 1) { tween = null; raf = 0; expected = -1; }
      else raf = requestAnimationFrame(frame);
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; tween = null; expected = -1; };

    const to = (y: number) => {
      const from = scrollY, dest = Math.max(0, Math.min(maxY(), Math.round(y)));
      if (Math.abs(dest - from) < 1) return;
      stop();
      const screens = Math.abs(dest - from) / innerHeight;
      tween = { from, to: dest, t0: performance.now(), dur: Math.min(MAX_MS, SLIDE_MS + EXTRA_MS * Math.max(0, screens - 1)) };
      raf = requestAnimationFrame(frame);
    };
    api = { to };

    // the next mark below (dir 1) or above (dir -1) where we are
    const step = (dir: 1 | -1) => {
      const ps = points(), y = scrollY;
      const next = dir > 0 ? ps.find(p => p > y + 2) : [...ps].reverse().find(p => p < y - 2);
      if (next !== undefined) to(next);
    };

    // ---- wheel and trackpad: one slide per gesture, never two
    let lastT = 0, acc = 0, armed = true, slideDir = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented) return;                    // pinch / ctrl+wheel zoom
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;            // sideways swipes
      if ((e.target as Element | null)?.closest?.('[data-native-scroll]')) return;
      e.preventDefault();
      const now = performance.now();
      const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1;
      const dy = e.deltaY * unit;
      const gap = now - lastT;
      lastT = now;
      if (tween) return;                                              // mid-slide: swallow, and keep the gesture alive
      // a new gesture: the wheel was still for a while, or it turned round (momentum never changes direction)
      if (!armed && (gap > QUIET_MS || Math.sign(dy) === -slideDir)) { armed = true; acc = 0; }
      if (!armed) return;
      if (gap > QUIET_MS) acc = 0;
      acc += dy;
      if (Math.abs(acc) < TRIGGER) return;
      armed = false;
      slideDir = acc > 0 ? 1 : -1;
      step(slideDir as 1 | -1);
      if (!tween) armed = true;                                       // already at the first or last screen: nothing moved
      acc = 0;
    };

    // ---- keys
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"], [data-native-scroll]')) return;
      let dir: 1 | -1 | 0 = 0;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) dir = 1;
      else if (e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) dir = -1;
      else if (e.key === 'Home') { e.preventDefault(); to(0); return; }
      else if (e.key === 'End') { e.preventDefault(); to(maxY()); return; }
      if (!dir) return;
      if (e.key === ' ' && t?.closest?.('a, button')) return;          // Space presses buttons
      e.preventDefault();
      if (!tween) step(dir);
    };

    // ---- anything else (scrollbar drag, find-in-page): stop gliding, then settle on the nearest screen
    let settleTimer = 0;
    const settle = () => {
      if (tween || touchFirst) return;
      const p = nearest();
      if (Math.abs(p - scrollY) > 2) to(p);
    };
    const onScroll = () => {
      if (tween && Math.abs(scrollY - expected) > 2) stop();           // the user grabbed the page mid-glide
      if (!('onscrollend' in window)) { clearTimeout(settleTimer); settleTimer = +setTimeout(settle, 220); }
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const id = a?.getAttribute('href')!.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      to(el.getBoundingClientRect().top + scrollY);
      history.pushState(null, '', `#${id}`);
    };

    // a new window size moves every mark: jump to the nearest one, no glide
    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = +setTimeout(() => { if (!tween && !touchFirst) scrollTo(0, nearest()); }, 150);
    };

    addEventListener('wheel', onWheel, { passive: false });
    addEventListener('keydown', onKey);
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('scrollend', settle);
    addEventListener('resize', onResize);
    document.addEventListener('click', onClick);
    return () => {
      stop();
      api = null;
      clearTimeout(settleTimer); clearTimeout(resizeTimer);
      removeEventListener('wheel', onWheel);
      removeEventListener('keydown', onKey);
      removeEventListener('scroll', onScroll);
      removeEventListener('scrollend', settle);
      removeEventListener('resize', onResize);
      document.removeEventListener('click', onClick);
    };
  }, []);
  return null;
}
