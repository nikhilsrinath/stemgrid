'use client';

/* The light that carries the learner from the Universes map into a universe. The map's show ends with the tapped
   planet's light filling the window; this keeps that light on screen while the app changes page (it is a plain element
   on <body>, outside React, so it outlives the map) until /learn has drawn the universe and calls uncover(), which
   fades it away. If nothing uncovers it (the page went somewhere else), it fades by itself after LONGEST.
   Only opacity changes, so it stays smooth on every device. */

const LONGEST = 8000;
let veil: HTMLDivElement | null = null, timer = 0;

/** Fades the light in over `ms`; resolves when the window is all light. */
export function cover(background: string, ms = 380): Promise<void> {
  drop();
  const el = document.createElement('div');
  el.setAttribute('aria-hidden', 'true');
  Object.assign(el.style, {
    position: 'fixed', inset: '0', zIndex: '70', pointerEvents: 'none', background,
    opacity: '0', transition: `opacity ${ms}ms cubic-bezier(.4, 0, .6, 1)`, willChange: 'opacity',
  });
  document.body.appendChild(el);
  veil = el;
  void el.offsetWidth;
  el.style.opacity = '1';
  timer = window.setTimeout(() => uncover(), LONGEST);
  return new Promise(res => setTimeout(res, ms));
}

/** Is the light up (a page arriving from the map)? */
export const covered = () => !!veil;

/** Fades the light away, showing the page under it. */
export function uncover(ms = 520) {
  const el = veil; if (!el) return;
  veil = null; clearTimeout(timer);
  el.style.transition = `opacity ${ms}ms cubic-bezier(.3, 0, .2, 1)`;
  el.style.opacity = '0';
  setTimeout(() => el.remove(), ms + 50);
}

function drop() { if (veil) { veil.remove(); veil = null; clearTimeout(timer); } }

/** The light a universe fills the window with: its colour, bright in the middle, settling into the page it opens
    (the white-blue day sky, or its night). */
export const lightOf = (t: { c: string; dk: string; day?: boolean }) => t.day
  ? `radial-gradient(circle at 50% 50%, #fff 0%, color-mix(in srgb, ${t.c} 45%, #fff) 30%, #d6eeff 75%, #e4f4ff 100%)`
  : `radial-gradient(circle at 50% 50%, #fff 0%, color-mix(in srgb, ${t.c} 70%, #fff) 22%, ${t.c} 46%, color-mix(in srgb, ${t.dk} 40%, #08071a) 100%)`;
