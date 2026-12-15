'use client';

/* Max, the voice of the onboarding. One canvas stays mounted for the whole flow and glides (transform only, so it
   stays smooth) to wherever the current screen puts a <MaxSpot>: big in the middle, small beside a question, or
   rising from the bottom edge. With no spot on the screen he fades out and his scene stops drawing.
   <Say> is his speech bubble: it types the line out while his mouth moves and he says it aloud
   (voice.ts: the browser's own speech for now), or with soft blips when the browser can't speak yet. */

import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { loadOnboard, type Guide, type Mood, type OnboardModule, type Party, type PartyEvent } from './stage';
import { sfx } from './sound';
import { loadVoice, playVoice, stopVoice, type Line } from './voice';
import o from './onboard.module.css';

const BASE = 320;                                    // the canvas's own size in CSS pixels; spots scale it

/** Max's big moments: on the first screen he rides in on his board and hops onto this screen's spot; on the rewards he
    flies in and lands on it, or takes off from it and flies away. While he moves, the page's own Max is hidden; the two
    hand over in the same place and pose. */
export type Show = {
  /** land: he touched down on the spot; done: the page's Max is back (he can talk now) */
  hello(cb: { land?: () => void; done?: () => void }): void;
  /** land: he touched down (show the rewards) */
  arrive(cb: { land?: () => void }): void;
  /** gone: he's away (move on) */
  leave(cb: { gone: () => void }): void;
  skip(): void;
  cancel(kind?: 'arrive' | 'leave' | 'hello'): void;
};

/** hide: hide the page's Max at once, or bring him straight back (another Max is drawn in his place, e.g. the warp).
    character: the learner's character, drawn in Max's place; the page's big scenes (ride, skate, send-off) pass it on. */
type Ctx = { guide: Guide | null; mod: OnboardModule | null; failed: boolean; show: Show | null; showOff: boolean; hide: (on: boolean) => void; character?: string };
const MaxCtx = createContext<Ctx>({ guide: null, mod: null, failed: false, show: null, showOff: false, hide: () => {} });
export const useMax = () => useContext(MaxCtx);

const SOUNDS: Record<PartyEvent, () => void> = {
  whoosh: sfx.zoom, pass: sfx.pass, spiral: sfx.spiral, land: sfx.land, ignite: sfx.ignite, launch: sfx.launch, twinkle: sfx.twinkle,
};

/** party: also set up the rewards' big show (useMax().show). character: the learner's pick from the store, drawn in
    Max's place here and in the big shows (packages/mascot buddy.js); Max if missing. */
export function MaxProvider({ children, screen, party: withParty, character }: { children: ReactNode; screen: string; party?: boolean; character?: string }) {
  const host = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), stageCanvas = useRef<HTMLCanvasElement>(null);
  const [base, setBase] = useState<{ guide: Guide | null; mod: OnboardModule | null; failed: boolean; party: Party | null; still: boolean }>(
    { guide: null, mod: null, failed: false, party: null, still: false });
  const shown = useRef(false);

  useEffect(() => {
    let dead = false, g: Guide | null = null, p: Party | null = null;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    loadOnboard().then(mod => {
      if (dead || !canvas.current) return;
      g = mod.guide(canvas.current, { theme: 'orange', still, onTap: () => sfx.tap(), character });
      if (withParty && !still && stageCanvas.current) { try { p = mod.party(stageCanvas.current, { theme: 'orange', onEvent: e => SOUNDS[e]?.(), character }); } catch { p = null; } }
      setBase({ guide: g, mod, failed: false, party: p, still });
    }).catch(() => { if (!dead) setBase(c => ({ ...c, failed: true })); });
    return () => { dead = true; p?.destroy(); g?.destroy(); };
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps

  const ctx = useMemo<Ctx>(() => {
    const { guide, party } = base;
    const spot = () => host.current?.parentElement?.querySelector<HTMLElement>('[data-max-spot]')?.getBoundingClientRect() ?? null;
    // hide the page's Max, or bring him back at once (no fade: the other Max is in exactly his place)
    const away = (on: boolean) => {
      const el = host.current; if (!el) return;
      if (on) { el.dataset.away = ''; return; }
      el.style.transition = 'none'; delete el.dataset.away; void el.offsetWidth; el.style.transition = '';
    };
    const show: Show | null = party && guide ? {
      hello({ land, done }) {
        if (!spot()) { land?.(); done?.(); return; }
        away(true); guide.look(0, 0);
        party.hello(spot, {
          // both Maxes start waving at the same moment, so they are in step by the hand-over
          land: () => { guide.mood('wave'); land?.(); },
          done: () => { away(false); guide.look(null); done?.(); },
        });
      },
      arrive({ land }) {
        if (!spot()) { land?.(); return; }
        away(true); guide.look(0, 0);
        party.arrive(spot, {
          land: () => { guide.mood('celebrating'); land?.(); },
          done: () => { away(false); guide.look(null); },
        });
      },
      leave({ gone }) {
        if (!spot()) { gone(); return; }
        guide.mood('cool'); guide.look(0, 0);
        party.leave(spot, {
          swap: () => away(true),
          gone: () => {
            // he comes back on the next screen as if new: no gliding over from this spot
            const el = host.current;
            if (el) { shown.current = false; el.style.transition = 'none'; el.style.opacity = '0'; delete el.dataset.away; void el.offsetWidth; el.style.transition = ''; }
            guide.look(null); gone();
          },
        });
      },
      skip: () => party.skip(),
      cancel: kind => { party.cancel(kind); away(false); guide.look(null); },
    } : null;
    return { guide, mod: base.mod, failed: base.failed, show, showOff: base.failed || base.still || (!!base.guide && !party), hide: away, character };
  }, [base]);   // eslint-disable-line react-hooks/exhaustive-deps

  // follow the screen's spot
  useLayoutEffect(() => {
    const el = host.current, root = el?.parentElement; if (!el || !root) return;
    let raf = 0, until = performance.now() + 900;
    const place = (instant = false) => {
      const spot = root.querySelector<HTMLElement>('[data-max-spot]');
      if (!spot || !spot.offsetWidth) {   // none, or hidden by the layout (the lesson player on a phone): hide him and stop drawing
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
    // the spot can also move while the window keeps its size: the box it sits in grows or shrinks (a longer line, a
    // font arriving late, a hot reload), so follow any change in size of the spot or of anything it sits in
    const ro = new ResizeObserver(() => onResize());
    const watch = () => {
      ro.disconnect(); ro.observe(root);
      for (let e = root.querySelector<HTMLElement>('[data-max-spot]'); e && e !== root; e = e.parentElement) ro.observe(e);
    };
    watch();
    document.fonts?.addEventListener('loadingdone', onResize);
    // a spot can also come, go or be swapped for another inside a screen (Max popping up mid-lesson, the next question)
    let had = root.querySelector('[data-max-spot]');
    const mo = new MutationObserver(() => { const now = root.querySelector('[data-max-spot]'); if (now !== had) { had = now; watch(); onResize(); } });
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(raf); removeEventListener('resize', onResize); mo.disconnect(); ro.disconnect();
      document.fonts?.removeEventListener('loadingdone', onResize);
    };
  }, [screen, ctx.guide]);

  return (
    <MaxCtx.Provider value={ctx}>
      {children}
      <div ref={host} className={o.maxHost} style={{ width: BASE, height: BASE, opacity: 0 }} aria-hidden="true">
        <canvas ref={canvas} className={o.maxCanvas} width={BASE} height={BASE} />
      </div>
      {withParty && <canvas ref={stageCanvas} className={o.partyCanvas} aria-hidden="true" />}
    </MaxCtx.Provider>
  );
}

/** Where Max stands on this screen. size: CSS pixels wide. rise: he comes up from below. */
export function MaxSpot({ size, rise, className }: { size: number; rise?: boolean; className?: string }) {
  return <div data-max-spot={rise ? 'rise' : ''} className={`${o.maxSpot} ${className ?? ''}`} style={{ width: size, height: size }} />;
}

/** How long each letter takes to type, in ms. */
const TYPE_MS = 14;

/** A line from Max: typed out, with his mouth moving. tail: which way the bubble points (at Max). hold: keep its place
    on the page but hidden, and start when it turns off. instant: the whole line shows at once (no typing; the lesson
    player, owner's request 15 Dec 2026); Max still talks it, and onDone comes when he has. */
export function Say({ text, mood, tail = 'left', delay = 0, hold = false, instant = false, onDone, className, children }: {
  text: string; mood?: Mood; tail?: 'left' | 'bottom' | 'none'; delay?: number; hold?: boolean; instant?: boolean; onDone?: () => void; className?: string; children?: ReactNode;
}) {
  const { guide } = useMax();
  const [n, setN] = useState(0);
  const done = useRef(onDone); done.current = onDone;
  const reduced = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (mood) guide?.mood(mood);
  }, [guide, mood, text]);

  useEffect(() => {
    if (hold) { setN(0); return; }
    setN(reduced || instant ? text.length : 0);
    let i = 0, timer = 0, gone = false, audio: Line | null = null;
    const voice = loadVoice(text);                    // starts loading now, so the delay overlaps it
    // Max talks for `talk` ms; the words type out faster than that (TYPE_MS a letter) so nobody waits on them.
    // With no voice, soft blips stand in for it.
    const type = (talk: number, blips: boolean) => {
      guide?.say(talk + 150);
      if (reduced) { done.current?.(); return; }
      if (instant) { timer = window.setTimeout(() => done.current?.(), talk) as unknown as number; return; }
      const per = Math.min(TYPE_MS, talk / text.length);
      timer = window.setInterval(() => {
        i += 1; setN(i);
        if (blips && i % 3 === 1 && /\w/.test(text[i - 1] ?? '')) sfx.blip(i);
        if (i >= text.length) { clearInterval(timer); done.current?.(); }
      }, per);
    };
    const start = window.setTimeout(async () => {
      const a = await voice;
      if (gone) return;
      if (a && await playVoice(a)) {
        if (gone) { a.pause(); return; }
        audio = a;
        type(Math.max(400, a.duration * 1000 * 0.92), false);   // the words land just ahead of his voice
      } else type(text.length * TYPE_MS, true);
    }, delay);
    return () => { gone = true; clearTimeout(start); clearInterval(timer); clearTimeout(timer); if (audio) { stopVoice(audio); audio.pause(); } guide?.hush(); };
  }, [text, guide, delay, reduced, hold, instant]);

  return (
    <div className={`${o.bubble} ${o['tail_' + tail]} ${hold ? o.held : ''} ${className ?? ''}`} role="status" aria-live="polite">
      <span className={o.sr}>{text}</span>
      <span aria-hidden="true">
        <span>{text.slice(0, n)}</span><span className={o.ghostText}>{text.slice(n)}</span>
      </span>
      {children}
    </div>
  );
}
