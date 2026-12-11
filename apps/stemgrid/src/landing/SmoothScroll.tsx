'use client';

/* Smooth, free scrolling for the landing page (no dependency). The page scrolls normally, as far as you scroll,
   never a screen at a time (owner's request, 11 Dec 2026: the old one-screen-per-gesture snapping felt like
   flipping slides). On a computer the mouse wheel and trackpad move a target, and the page eases towards it every
   frame, so a notchy wheel glides instead of jumping. Keys, the scrollbar and find-in-page scroll the browser's own
   way and the glide picks up from wherever they leave the page. Phones and tablets keep their native scrolling,
   which already feels right under a finger. Anchor links (#id) and smoothTo() glide to their place. After every
   frame it scrolls it fires 'sg:scroll' for anything that wants to follow in the same frame. Opt an element out with
   data-native-scroll. Off with reduced motion: then the page scrolls normally. */

import { useEffect } from 'react';

let api: { to: (y: number) => void } | null = null;

export function smoothTo(y: number) {
  if (api) api.to(y);
  else scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

const EASE = 0.11;           // share of the distance left covered each frame (at 60 fps): lower is softer
const LINE = 40;             // px per wheel "line" (Firefox's deltaMode 1)

export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const touchFirst = matchMedia('(hover: none) and (pointer: coarse)').matches;
    const root = document.documentElement;
    let raf = 0, target = scrollY, current = scrollY, last = 0, expected = -1;

    const maxY = () => root.scrollHeight - innerHeight;
    const clamp = (y: number) => Math.max(0, Math.min(maxY(), y));

    const frame = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16.7;
      last = now;
      const k = 1 - Math.pow(1 - EASE, dt / 16.7);              // the same feel at any refresh rate
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.5) current = target;
      expected = Math.round(current);
      scrollTo({ top: expected, behavior: 'instant' });
      dispatchEvent(new Event('sg:scroll'));
      if (current === target) { raf = 0; last = 0; expected = -1; }
      else raf = requestAnimationFrame(frame);
    };
    const run = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; last = 0; expected = -1; target = current = scrollY; };

    const to = (y: number) => {
      if (!raf) current = scrollY;
      target = clamp(Math.round(y));
      run();
    };
    api = { to };

    const onWheel = (e: WheelEvent) => {
      if (touchFirst || e.ctrlKey || e.defaultPrevented) return;          // pinch / ctrl+wheel zoom
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;                // sideways swipes
      if ((e.target as Element | null)?.closest?.('[data-native-scroll]')) return;
      e.preventDefault();
      const unit = e.deltaMode === 1 ? LINE : e.deltaMode === 2 ? innerHeight : 1;
      if (!raf) current = target = scrollY;                               // pick up from wherever the page is
      target = clamp(target + e.deltaY * unit);
      run();
    };

    // anything else moved the page (keys, scrollbar, find-in-page) while gliding: let it win
    const onScroll = () => { if (raf && Math.abs(scrollY - expected) > 2) stop(); };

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

    addEventListener('wheel', onWheel, { passive: false });
    addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick);
    return () => {
      cancelAnimationFrame(raf);
      api = null;
      removeEventListener('wheel', onWheel);
      removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick);
    };
  }, []);
  return null;
}
