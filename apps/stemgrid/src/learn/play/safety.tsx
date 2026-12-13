'use client';

/* The scenes and pictures of Universe 1, lesson 4 (Flat, dead and dangerous).

   The physics, kept true at a child's level:
   - a battery goes flat because its chemicals get used up, so its push fades. The charges are never used up: there
     are just as many in the loop at the end, crawling now that hardly anything pushes them
   - a short circuit is a wire straight from + to − with nothing to slow the charges: a huge current races round, the
     wire and the battery get hot, and the battery is drained fast. It's dangerous
   - a short beside a bulb steals the current: the charges take the easy way, and the bulb goes dark
   With reduced motion the charges stand still and changes happen at once. */

import { useEffect, useId, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { DockIcon, MiniLoop, Shades, press, reduced, type Task } from './kit';
import { CellArt, Meter, volts } from './volts';
import p from './play.module.css';

/** Moves charges round a path: `speed` (px a second, may be negative) is read every frame and eased towards, and
    `paint` styles each charge for where it is (s along the path of length L). Returns a stop function. */
export function runFlow(el: SVGPathElement, dots: (SVGCircleElement | null)[], speed: () => number, paint: (c: SVGCircleElement, s: number, L: number) => void) {
  const L = el.getTotalLength();
  let off = 0, cur = 0, last = performance.now(), raf = 0;
  const tick = (now: number) => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const target = reduced() ? 0 : speed();
    cur += (target - cur) * Math.min(1, dt * 6);
    off = (((off + cur * dt) % L) + L) % L;
    const n = dots.length;
    for (let i = 0; i < n; i++) {
      const c = dots[i]; if (!c) continue;
      const s = (off + (i * L) / n) % L, q = el.getPointAtLength(s);
      c.setAttribute('cx', q.x.toFixed(1)); c.setAttribute('cy', q.y.toFixed(1));
      paint(c, s, L);
    }
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

/* ---------------------------------------------------------------- a battery running down */
const LOOP = 'M50 92V58Q50 40 68 40H332Q350 40 350 58V182Q350 200 332 200H68Q50 200 50 182V92';
const N = 26, RUN = 5;     // charges in the loop; seconds of fast-forward
/** The push as the chemicals are used up (k from 0 to 1): it sags slowly, then falls away at the end. */
const pushAt = (k: number) => (k < .8 ? 1.5 - .3 * (k / .8) : 1.2 - .9 * ((k - .8) / .2));

/** A torch's loop on a fresh battery, cut open to show its two chemicals. Fast-forward: the hours tick by, the
    chemicals turn grey, the push meter falls and the bulb fades, while the count of charges in the loop never
    changes. Done when it's flat. */
export function Drain({ onTask }: { onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const [k, setK] = useState(0);
  const [running, setRunning] = useState(false);
  const path = useRef<SVGPathElement>(null), dots = useRef<(SVGCircleElement | null)[]>([]);
  const live = useRef(0); live.current = k;
  const v = pushAt(k), shine = (v / 1.5) ** 2;

  useEffect(() => {
    const el = path.current; if (!el) return;
    return runFlow(el, dots.current, () => pushAt(live.current) * 40, (c, s, L) => {
      const v = pushAt(live.current), inBay = s > L * .91 || s < L * .01;
      c.style.opacity = inBay ? '0' : '1';
      c.style.fill = v < .5 ? '#8f88b8' : s < L * .468 ? `color-mix(in srgb, #ffd54a ${Math.round((v / 1.5) * 100)}%, #8f88b8)` : '#a07a3a';
    });
  }, []);

  const stop = useRef<() => void>(() => {});
  useEffect(() => () => stop.current(), []);
  const go = () => {
    if (running || k >= 1) return;
    setRunning(true); sfx.whoosh();
    if (reduced()) { setK(1); setRunning(false); setTimeout(() => { sfx.wrong(); onTask?.(true); }, 400); return; }
    const t0 = performance.now();
    let raf = 0, ticks = 0;
    const step = (now: number) => {
      const kk = Math.min(1, (now - t0) / (RUN * 1000));
      setK(kk);
      if (Math.floor(kk * 10) > ticks) { ticks = Math.floor(kk * 10); sfx.tick(); }
      if (kk < 1) raf = requestAnimationFrame(step);
      else { setRunning(false); sfx.unclick(); setTimeout(() => onTask?.(true), 700); }
    };
    raf = requestAnimationFrame(step);
    stop.current = () => cancelAnimationFrame(raf);
  };

  const used = Math.min(1, k) * 70;
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 240" className={p.svg} role="img"
        aria-label={`A torch's loop after ${Math.round(k * 40)} hours: the battery's chemicals are ${k >= 1 ? 'used up' : k > 0 ? 'running low' : 'fresh'}, the push is ${volts(Math.round(v * 10) / 10)}, and there are still ${N} charges in the loop`}>
        <Shades id={id} />
        <defs>
          <radialGradient id={`${id}g`}><stop offset=".2" stopColor="#ffe27a" stopOpacity=".95" /><stop offset="1" stopColor="#ffb020" stopOpacity="0" /></radialGradient>
        </defs>
        <path ref={path} d={LOOP} className={p.wire} />
        <circle cx="350" cy="120" r="52" fill={`url(#${id}g)`} style={{ opacity: shine, transform: `scale(${.5 + .5 * shine})`, transformOrigin: '350px 120px' }} />
        {Array.from({ length: N }, (_, i) => <circle key={i} ref={c => { dots.current[i] = c; }} r="4.2" className={p.dot} cx="50" cy="92" />)}
        <circle cx="350" cy="120" r="18" className={p.bulb} style={{ fill: `color-mix(in srgb, #fff3c4 ${Math.round(shine * 100)}%, var(--off))` }} />
        <path d="M342 127l3-12 4 9 4-9 3 12" className={p.filament} style={{ stroke: shine > .2 ? '#ff9f1c' : undefined }} />

        <Meter id={id} v={Math.round(v * 100) / 100} cx={200} cy={160} r={54} />
        {/* what's left: the push fades, the charges don't */}
        <g transform="translate(78 54)">
          <rect width="104" height="26" rx="13" className={p.countPill} />
          <text x="52" y="17.5" textAnchor="middle" className={p.countText}><tspan className={p.countNum}>{N}</tspan> charges</text>
        </g>
        <g transform="translate(218 54)">
          <rect width="104" height="26" rx="13" className={p.countPill} />
          <text x="52" y="17.5" textAnchor="middle" className={p.countText}><tspan className={p.countNum}>{Math.round(k * 40)} h</tspan> of light</text>
        </g>

        {/* the battery, cut open: chemical 1 round the outside, chemical 2 in the core; used up from the top, grey */}
        <g>
          <rect x="44" y="76" width="12" height="8" rx="2" fill={`url(#${id}st)`} />
          <rect x="28" y="84" width="44" height="86" rx="7" fill="#1d1a2b" stroke="#c5cad6" strokeWidth="2.5" />
          <rect x="32" y="92" width="36" height="72" rx="3" fill={`url(#${id}c1)`} />
          <rect x="43" y="92" width="14" height="72" rx="2" fill={`url(#${id}c2)`} />
          <rect x="32" y="92" width="36" height={used.toFixed(1)} rx="3" className={p.usedUp} />
          <rect x="28" y="84" width="44" height="86" rx="7" fill={`url(#${id}sh)`} opacity=".6" />
          <rect x="28" y="84" width="44" height="10" rx="4" fill="var(--tone)" />
          <text x="80" y="186" className={k >= 1 ? p.hotText : p.tag}>{k >= 1 ? 'Flat!' : 'Fresh'}</text>
        </g>
      </svg>
      <div className={p.dock}>
        <button type="button" className={`${p.dockBtn} ${p.ffBtn}`} onClick={go} disabled={running || k >= 1}>
          <DockIcon name="ff" /><span><b>{k >= 1 ? 'Flat' : running ? 'Hours pass…' : 'Fast-forward'}</b>{k >= 1 ? '40 hours later' : 'through the hours'}</span>
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- a short circuit */
const AA_X = 130, AA_LEN = 140, AA_R = 30, AA_Y = 168;
const LOOSE = 'M116 168C60 168 60 70 200 70C306 70 330 92 318 126';
const SHORT = 'M116 168C60 168 60 70 200 70C340 70 340 168 290 168';

/** A big AA and a bare wire from its − end. Touch the wire to + : with nothing in the way the charges race round,
    the wire glows red-hot, the battery heats and smokes. Then break the loop and it cools. Done once broken. */
export function Short({ onTask }: { onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const [on, setOn] = useState(false);
  const [phase, setPhase] = useState<'start' | 'hot' | 'broken'>('start');
  const [heat, setHeat] = useState(0);
  const path = useRef<SVGPathElement>(null), dots = useRef<(SVGCircleElement | null)[]>([]);
  const live = useRef(false); live.current = on;
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // the heat climbs while shorted, and cools after
  useEffect(() => {
    let raf = 0, last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      setHeat(h => { const n = live.current ? Math.min(1, h + dt / 1.6) : Math.max(0, h - dt / 2.2); return Math.abs(n - h) < 1e-4 ? h : n; });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const el = path.current; if (!el) return;
    return runFlow(el, dots.current, () => (live.current ? -420 : 0), c => { c.style.fill = live.current ? '#fff1b8' : '#8f88b8'; c.style.opacity = live.current ? '1' : '0'; });
  }, [on]);        // the wire's shape changes when it touches +

  const act = () => {
    if (phase === 'start') {
      setOn(true); setPhase('hot'); sfx.snap(); setTimeout(() => sfx.zap(), 80); setTimeout(() => sfx.hum(), 200);
      timers.current.push(window.setTimeout(() => sfx.wrong(), 1600));
    } else if (phase === 'hot') {
      setOn(false); setPhase('broken'); sfx.unclick(); sfx.whoosh();
      timers.current.push(window.setTimeout(() => { sfx.match(); onTask?.(true); }, reduced() ? 300 : 1400));
    }
  };
  const h = reduced() ? (on ? 1 : 0) : heat;
  return (
    <div className={p.scene} style={{ ['--heat' as string]: h.toFixed(3) }}>
      <svg viewBox="0 0 400 250" className={p.svg} role="img"
        aria-label={on ? 'Short circuit: a bare wire joins + straight to −. The charges race round, the wire glows red-hot and the battery heats up'
          : phase === 'broken' ? 'The loop is broken: the wire is cooling down' : 'A battery with a bare wire from its − end, not yet touching +'}>
        <Shades id={id} />
        {/* heat shimmer over the battery */}
        <g className={p.shimmer} style={{ opacity: h }}>
          {[160, 200, 240].map((x, i) => <path key={x} d={`M${x} 128q-6-10 0-20t0-20`} style={{ ['--i' as string]: i }} />)}
        </g>
        <path ref={path} d={on ? SHORT : LOOSE} className={`${p.hotWire} ${p.tappable}`} {...(phase === 'broken' ? {} : press(act))}
          aria-label={phase === 'start' ? 'Touch the wire to the + end' : phase === 'hot' ? 'Pull the wire off' : undefined} />
        {!on && <circle cx="318" cy="126" r="6" className={phase === 'start' ? p.looseEnd : p.looseCold} />}
        {Array.from({ length: 22 }, (_, i) => <circle key={i} ref={c => { dots.current[i] = c; }} r="3.6" className={p.dot} cx="116" cy="168" style={{ opacity: 0 }} />)}
        <g transform={`translate(0 ${AA_Y})`}><AAHot id={id} /></g>
        <rect x={AA_X - 12} y={AA_Y - AA_R - 4} width={AA_LEN + 30} height={AA_R * 2 + 8} rx="30" className={p.hotGlow} style={{ opacity: h * .55 }} />
        {h > .55 && [0, 1, 2].map(i => <circle key={i} cx={190 + i * 22} cy={AA_Y - AA_R - 8} r={6 + i * 2} className={p.smoke} style={{ ['--i' as string]: i }} />)}
        {/* a thermometer */}
        <g transform="translate(356 40)">
          <rect x="-9" y="0" width="18" height="150" rx="9" fill="var(--chip)" stroke="var(--chip-rim)" strokeWidth="2" />
          <rect x="-4.5" y={(144 - 130 * (.12 + .88 * h)).toFixed(1)} width="9" height={(130 * (.12 + .88 * h)).toFixed(1)} rx="4.5" className={p.thermo} />
          <circle cx="0" cy="160" r="15" className={p.thermo} />
          {h > .6 && <text x="0" y="-10" textAnchor="middle" className={p.hotText}>HOT!</text>}
        </g>
      </svg>
      <div className={p.dock}>
        <button type="button" className={`${p.dockBtn} ${phase === 'hot' ? p.dangerBtn : ''}`} onClick={act} disabled={phase === 'broken'}>
          <DockIcon name={phase === 'hot' ? 'hand' : phase === 'broken' ? 'check' : 'bolt'} />
          <span><b>{phase === 'start' ? 'Touch + to −' : phase === 'hot' ? 'Break the loop!' : 'Loop broken'}</b>{phase === 'start' ? 'with the bare wire' : phase === 'hot' ? 'quick, it’s getting hot' : 'the wire cools down'}</span>
        </button>
      </div>
    </div>
  );
}
/** The big AA, lying on y = 0, + on the right. */
function AAHot({ id }: { id: string }) {
  const e = AA_X + AA_LEN, rx = AA_R * .3, body = `M${AA_X} ${-AA_R}H${e}V${AA_R}H${AA_X}A${rx} ${AA_R} 0 0 1 ${AA_X} ${-AA_R}Z`;
  return (
    <g>
      <ellipse cx={AA_X - 3} cy="0" rx={rx} ry={AA_R * .82} fill={`url(#${id}st)`} />
      <path d={body} fill="#26357d" />
      <path d={`M${e - AA_LEN * .24} ${-AA_R}H${e}V${AA_R}H${e - AA_LEN * .24}Z`} fill="var(--tone)" />
      <path d={body} fill={`url(#${id}sv)`} />
      <text x={AA_X + AA_LEN * .4} y="7" textAnchor="middle" className={p.aaLabel}>1.5 V</text>
      <ellipse cx={e} cy="0" rx={rx} ry={AA_R} fill={`url(#${id}face)`} />
      <rect x={e} y={-AA_R * .4} width={AA_R * .42} height={AA_R * .8} fill={`url(#${id}st)`} />
      <text x={AA_X + 8} y={-AA_R - 10} textAnchor="middle" className={p.endSign}>−</text>
      <text x={e - 4} y={-AA_R - 10} textAnchor="middle" className={p.endSign}>+</text>
    </g>
  );
}

/* ---------------------------------------------------------------- find the short */
type WireId = 'top' | 'right' | 'bottom' | 'short';
const WIRES: { id: WireId; d: string; name: string }[] = [
  { id: 'top', d: 'M70 92V60H170', name: 'the wire from + to the switch' },
  { id: 'right', d: 'M230 60H330V102', name: 'the wire from the switch to the bulb' },
  { id: 'bottom', d: 'M330 138V200H70V168', name: 'the wire from the bulb back to −' },
  { id: 'short', d: 'M132 60V200', name: 'the wire across the middle' },
];
const VIA_SHORT = 'M70 96V60H132V200H70V164', VIA_BULB = 'M70 96V60H330V200H70V164', BULB_BRANCH = 'M132 60H330V200H132';

/** A circuit board whose bulb won't light: a sneaky wire across the middle joins the + side straight to the − side,
    so the charges race through it and skip the bulb. Tap the wire to remove: the right one pops off and the bulb
    lights; a wire the bulb needs just flashes. Clean if the first wire tapped was the short. */
export function ShortFind({ onTask }: { onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const [gone, setGone] = useState(false);
  const [flash, setFlash] = useState<{ id: WireId; n: number } | null>(null);
  const [hint, setHint] = useState('');
  const wrongs = useRef(0);
  const fast = useRef<SVGPathElement>(null), full = useRef<SVGPathElement>(null);
  const a = useRef<(SVGCircleElement | null)[]>([]), b = useRef<(SVGCircleElement | null)[]>([]), still = useRef<(SVGCircleElement | null)[]>([]);
  const live = useRef(false); live.current = gone;

  useEffect(() => {
    const ef = fast.current, eb = full.current; if (!ef || !eb) return;
    const stop1 = runFlow(ef, a.current, () => (live.current ? 0 : 300), (c, s, L) => { c.style.opacity = live.current || s > L - 4 || s < 4 ? '0' : '1'; c.style.fill = '#fff1b8'; });
    const stop2 = runFlow(eb, b.current, () => (live.current ? 70 : 0), (c, s, L) => {
      c.style.opacity = !live.current || s > L - 4 || s < 4 ? '0' : '1';
      c.style.fill = s < L * .486 ? '#ffd54a' : '#a07a3a';
    });
    return () => { stop1(); stop2(); };
  }, []);
  // the charges in the bulb's branch sit still until the short is gone
  const branch = useRef<SVGPathElement>(null);
  useEffect(() => {
    const el = branch.current; if (!el) return;
    const L = el.getTotalLength();
    still.current.forEach((c, i) => { if (!c) return; const q = el.getPointAtLength(((i + .5) * L) / still.current.length); c.setAttribute('cx', q.x.toFixed(1)); c.setAttribute('cy', q.y.toFixed(1)); });
  }, []);

  const tap = (w: WireId) => {
    if (gone) return;
    if (w === 'short') {
      setGone(true); setHint(''); sfx.unclick(); setTimeout(() => sfx.pop(), 80); setTimeout(() => sfx.hum(), 300);
      setTimeout(() => { sfx.right(); onTask?.(wrongs.current === 0); }, reduced() ? 300 : 1300);
    } else {
      wrongs.current += 1; sfx.wrong();
      setFlash(f => ({ id: w, n: (f?.n ?? 0) + 1 }));
      setHint('The bulb needs that wire. Find the one that skips the bulb!');
    }
  };

  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 260" className={p.svg} role="img"
        aria-label={gone ? 'The short is gone: the charges go round through the bulb, and it lights' : 'A circuit board: a battery, a switch, a bulb that won’t light, and four wires'}>
        <Shades id={id} />
        <defs><radialGradient id={`${id}g`}><stop offset=".2" stopColor="#ffe27a" stopOpacity=".95" /><stop offset="1" stopColor="#ffb020" stopOpacity="0" /></radialGradient></defs>
        <rect x="10" y="14" width="380" height="234" rx="18" className={p.board} />
        <path ref={fast} d={VIA_SHORT} fill="none" stroke="none" />
        <path ref={full} d={VIA_BULB} fill="none" stroke="none" />
        <path ref={branch} d={BULB_BRANCH} fill="none" stroke="none" />

        {gone && <circle cx="330" cy="120" r="56" fill={`url(#${id}g)`} className={p.bulbWake} />}
        {WIRES.map(w => {
          const hot = w.id === 'short';
          if (hot && gone) return <path key={w.id} d={w.d} className={`${p.boardWire} ${p.wireOff}`} />;
          return (
            <g key={`${w.id}${flash?.id === w.id ? flash.n : ''}`} className={`${p.tappable} ${flash?.id === w.id ? p.wireNo : ''}`} {...press(() => tap(w.id))} {...(w.id === 'short' ? { 'data-hint': '', 'data-hint-late': '' } : {})} aria-label={`Remove ${w.name}`}>
              <path d={w.d} className={`${p.boardWire} ${hot ? p.sneaky : ''}`} />
              <path d={w.d} fill="none" stroke="transparent" strokeWidth="22" />
            </g>
          );
        })}
        {!gone && [[132, 60], [132, 200]].map(([x, y]) => <circle key={x + y} cx={x} cy={y} r="5" fill="#c8773a" />)}

        {Array.from({ length: 10 }, (_, i) => <circle key={`a${i}`} ref={c => { a.current[i] = c; }} r="3.6" className={p.dot} cx="70" cy="96" />)}
        {Array.from({ length: 22 }, (_, i) => <circle key={`b${i}`} ref={c => { b.current[i] = c; }} r="3.8" className={p.dot} cx="70" cy="96" style={{ opacity: 0 }} />)}
        {!gone && Array.from({ length: 12 }, (_, i) => <circle key={`s${i}`} ref={c => { still.current[i] = c; }} r="3.6" className={p.dot} cx="132" cy="60" style={{ fill: '#8f88b8' }} />)}

        {/* the switch, closed */}
        <circle cx="170" cy="60" r="5" fill="#cfd3e6" /><circle cx="230" cy="60" r="5" fill="#cfd3e6" />
        <path d="M170 60L228 54" stroke="#cfd3e6" strokeWidth="5" strokeLinecap="round" />
        {/* the bulb */}
        <circle cx="330" cy="120" r="18" className={p.bulb} style={{ fill: gone ? '#fff3c4' : undefined }} />
        <path d="M322 127l3-12 4 9 4-9 3 12" className={p.filament} style={{ stroke: gone ? '#ff9f1c' : undefined }} />
        {/* the battery, + at the top */}
        <g transform="translate(70 168) scale(.82)"><CellArt id={id} cell="aa" /></g>
        <text x="94" y="104" className={p.endSign}>+</text><text x="94" y="168" className={p.endSign}>−</text>
      </svg>
      <p className={p.hintText} role="status" aria-live="polite">{hint}</p>
    </div>
  );
}

/* ---------------------------------------------------------------- little pictures for check options */
export const SAFETY_PICS = {
  bulbLoop: () => <MiniLoop lit gold={() => true} after="dim" />,
  shorted: () => (
    <MiniLoop>
      <path d="M24 24C54 24 54 72 24 72" className={p.miniHot} />
      <g className={p.miniShimmer}><path d="M48 40q-3-5 0-10t0-10" /><path d="M56 44q-3-5 0-10t0-10" /></g>
    </MiniLoop>
  ),
  openLoop: () => (
    <MiniLoop wire={false}>
      <path d="M24 36V32Q24 20 36 20H58M82 20H104Q116 20 116 32V39M116 57V64Q116 76 104 76H36Q24 76 24 64V62" className={p.miniWire} />
      <circle cx="58" cy="20" r="3" fill="#c8773a" /><circle cx="82" cy="20" r="3" fill="#c8773a" />
    </MiniLoop>
  ),
  flatMeter: () => (
    <>
      <Shades id="sfF" />
      <rect x="64" y="10" width="12" height="7" rx="2" fill="url(#sfFst)" />
      <rect x="50" y="16" width="40" height="74" rx="6" fill="#1d1a2b" stroke="#c5cad6" strokeWidth="2" />
      <rect x="54" y="24" width="32" height="60" rx="3" fill="url(#sfFc1)" />
      <rect x="64" y="24" width="12" height="60" rx="2" fill="url(#sfFc2)" />
      <rect x="54" y="24" width="32" height="52" rx="3" className={p.usedUp} />
      <rect x="50" y="16" width="40" height="8" rx="3" fill="var(--tone)" />
    </>
  ),
};
