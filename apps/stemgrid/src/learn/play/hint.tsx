'use client';

/* The tap hint: a hand that shows the learner what to press (owner's request, 10 Dec 2026: every activity that needs
   a tap shows one). The player puts one over each task's scene; it finds the target itself, so a scene only has to
   mark it:
   - `data-hint` on the element to tap next (several marked: the first one wins). Change which element carries it as
     the task moves on (the hand follows within a moment).
   - with `data-hint-to` on a second element, the hand drags from the first to it (drag here, or tap then tap).
   - nothing marked: the scene's first enabled button or tappable shape.
   - `data-hint-late` with `data-hint` (a "find it" task, where pointing at once would give it away): the hand only
     comes after the learner has been stuck a while.
   It comes after a short pause, goes as soon as the learner touches the scene, and comes back if they sit still. Off
   with reduced motion (a still hand is shown instead). */

import { useEffect, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import p from './play.module.css';

const FIRST = 1200, AGAIN = 4000, LATE = 8000; // ms before the hand shows, before it comes back after a touch, and for a late hint

type Spot = { x: number; y: number; tx?: number; ty?: number; late?: boolean };

const usable = (el: Element) => {
  if ((el as HTMLButtonElement).disabled || el.getAttribute('aria-disabled') === 'true') return false;
  const r = el.getBoundingClientRect();
  return r.width + r.height > 4;            // a straight wire is a box 0 wide: still a target
};

/* where to point, in the window's coordinates (the hand is a fixed layer over the page) */
function find(root: HTMLElement): Spot | null {
  // a scene that marks its target never falls back to a guess, even while the target is out of reach for a moment
  const all = root.querySelectorAll('[data-hint]'), marked = [...all].filter(usable);
  const el = all.length ? marked[0] : [...root.querySelectorAll('button, [role="button"]')].find(usable);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const spot: Spot = { x: r.left + r.width / 2, y: r.top + r.height / 2, late: el.hasAttribute('data-hint-late') };
  const to = marked.length ? root.querySelector('[data-hint-to]') : null;
  if (to && usable(to)) { const t = to.getBoundingClientRect(); spot.tx = t.left + t.width / 2; spot.ty = t.top + t.height / 2; }
  return spot;
}

/** `root` holds the scene (it may be `display: contents`); the hand points at its target while `active`. */
export function TapHint({ root, active }: { root: RefObject<HTMLElement | null>; active: boolean }) {
  const [spot, setSpot] = useState<Spot | null>(null);
  const [shown, setShown] = useState(false);
  const [stuck, setStuck] = useState(false);     // long enough without a touch for a late hint

  useEffect(() => {
    const el = root.current;
    if (!active || !el) { setShown(false); return; }
    let wait = window.setTimeout(() => setShown(true), FIRST), long = window.setTimeout(() => setStuck(true), LATE);
    const touched = () => {
      setShown(false); setStuck(false); clearTimeout(wait); clearTimeout(long);
      wait = window.setTimeout(() => setShown(true), AGAIN); long = window.setTimeout(() => setStuck(true), LATE);
    };
    el.addEventListener('pointerdown', touched);
    el.addEventListener('keydown', touched);
    // follow the target: it moves as the task goes on, the window resizes, the scene animates in
    const look = () => setSpot(s => {
      const n = find(el);
      if (!n) return null;
      const near = (a?: number, b?: number) => (a == null && b == null) || (a != null && b != null && Math.abs(a - b) < 1);
      return s && near(s.x, n.x) && near(s.y, n.y) && near(s.tx, n.tx) && near(s.ty, n.ty) && s.late === n.late ? s : n;
    });
    look();
    const tick = window.setInterval(look, 300);
    addEventListener('scroll', look, { passive: true, capture: true }); addEventListener('resize', look);
    return () => {
      clearTimeout(wait); clearTimeout(long); clearInterval(tick); el.removeEventListener('pointerdown', touched); el.removeEventListener('keydown', touched);
      removeEventListener('scroll', look, { capture: true }); removeEventListener('resize', look);
    };
  }, [active, root]);

  if (!active || !shown || !spot || (spot.late && !stuck)) return null;
  const drag = spot.tx != null && spot.ty != null;
  const key = `${Math.round(spot.x)},${Math.round(spot.y)},${drag ? `${Math.round(spot.tx!)},${Math.round(spot.ty!)}` : ''}`;
  return createPortal(
    <div key={key} className={`${p.hint} ${drag ? p.hintDrag : ''}`} aria-hidden="true"
      style={{ left: spot.x, top: spot.y, ['--dx' as string]: `${drag ? spot.tx! - spot.x : 0}px`, ['--dy' as string]: `${drag ? spot.ty! - spot.y : 0}px` }}>
      <span className={p.hintRing} />
      <svg className={p.hintHand} viewBox="0 0 64 72">
        {/* a gloved pointing hand, fingertip at (20, 4): white with a dark outline, so it reads on any scene */}
        <path d="M20 4c-3.3 0-6 2.7-6 6v26.5l-3.6-3.9a6 6 0 0 0-8.6 8.4l13.7 15.6C19.8 61.6 25.3 66 33 66h7c11 0 18-8.5 18-19V33.5c0-3.3-2.7-6-6-6-1.4 0-2.6.5-3.6 1.2A6 6 0 0 0 43 25c-1.6 0-3 .6-4.1 1.6A6 6 0 0 0 33 22.5c-1.1 0-2.1.3-3 .8V10c0-3.3-2.7-6-6-6z"
          fill="#fff" stroke="#1d2433" strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M30 24v13M39 27v10M48.5 29v8" stroke="#1d2433" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M17 12h0" stroke="#c9d3e3" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>,
    document.body,
  );
}
