'use client';

/* The scenes and pictures of Universe 1, lesson 2 (Volts are the push), named in the lesson data like every scene.

   The physics, kept true at a child's level:
   - the number on a battery, in volts (V), is how hard it pushes the charges. The push meter reads it.
   - the same bulb on more volts: more current, so the charges go round faster, each one carries more energy (a
     brighter gold), and the bulb shines brighter (its power grows with the square of the volts)
   - a part made for 3 V burns out on 9 V; its broken filament opens the loop, so every charge stops at once
   - size is not push: D, AA and AAA are all 1.5 V (a big cell has more chemicals, so it lasts longer), while a small
     coin cell gives 3 V
   With reduced motion the charges stand still (in the same colours) and the meter jumps straight to its reading. */

import { useEffect, useId, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { sfx } from '@/onboard/sound';
import { MiniLoop, NineArt, Shades, press, reduced, type Task } from './kit';
import p from './play.module.css';

/* ---------------------------------------------------------------- the batteries */
export type CellId = 'aa' | 'aaa' | 'd' | 'coin' | 'nine';
/** Each battery's name, its volts, and the size of its picture (width, height), drawn standing on (0, 0). */
export const CELLS: Record<CellId, { name: string; long: string; v: number; w: number; h: number }> = {
  d: { name: 'D', long: 'D battery', v: 1.5, w: 64, h: 104 },
  aa: { name: 'AA', long: 'AA battery', v: 1.5, w: 30, h: 92 },
  aaa: { name: 'AAA', long: 'AAA battery', v: 1.5, w: 22, h: 76 },
  coin: { name: 'Coin cell', long: 'Coin cell', v: 3, w: 70, h: 66 },
  nine: { name: '9 V', long: '9 V battery', v: 9, w: 112, h: 108 },
};
export const volts = (v: number) => `${Math.round(v * 10) / 10} V`;

/** A battery standing up, centred on x = 0 with its base on y = 0. Uses the Shades with the same id. */
export function CellArt({ id, cell }: { id: string; cell: CellId }) {
  if (cell === 'nine') return <g transform="translate(-90 -120)"><NineArt id={id} /></g>;
  if (cell === 'coin') return (
    <g transform="translate(0 -33)">
      {/* a coin on its edge, turned a little: the rim, then the face */}
      <circle cx="4" cy="0" r="31" fill="#5d6375" />
      <circle cx="0" cy="0" r="31" fill={`url(#${id}face)`} />
      <circle cx="0" cy="0" r="25" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="1.5" />
      <text x="0" y="-11" textAnchor="middle" className={p.coinPlus}>+</text>
      <text x="0" y="12" textAnchor="middle" className={p.coinText}>3 V</text>
    </g>
  );
  // the top face sits low enough that the + bump on it ends at -h
  const { w, h } = CELLS[cell], r = w / 2, ry = Math.max(3, w * .17), top = -h + ry * 1.5;
  const body = `M${-r} ${top}V0A${r} ${ry} 0 0 0 ${r} 0V${top}Z`;
  const band = top + (h - ry) * .26, wide = w > 40;
  return (
    <g>
      <path d={body} fill="#26357d" />
      <path d={`M${-r} ${top}V${band}A${r} ${ry} 0 0 0 ${r} ${band}V${top}Z`} fill="var(--tone)" />
      <path d={body} fill={`url(#${id}sh)`} />
      <rect x={wide ? -r * .86 : -r * .62} y={top + 6} width={r * (wide ? .14 : .22)} height={h - ry * 3.6} rx={r * .07} fill="#fff" opacity=".35" />
      <ellipse cx="0" cy={top} rx={r} ry={ry} fill={`url(#${id}face)`} />
      {/* the + bump */}
      <path d={`M${-r * .36} ${top}V${top - ry * 1.1}H${r * .36}V${top}Z`} fill={`url(#${id}sh)`} />
      <path d={`M${-r * .36} ${top}V${top - ry * 1.1}H${r * .36}V${top}Z`} fill="#c5cad6" opacity=".7" />
      <ellipse cx="0" cy={top - ry * 1.1} rx={r * .36} ry={ry * .36} fill={`url(#${id}face)`} />
      {/* the label, in the dark part below the band (band to 0): across a fat cell, along a thin one */}
      {wide ? (
        <>
          <text x="0" y={band * .6} textAnchor="middle" className={p.cellBig}>{CELLS[cell].name}</text>
          <text x="0" y={band * .22} textAnchor="middle" className={p.cellV}>{volts(CELLS[cell].v)}</text>
        </>
      ) : (
        <text transform={`translate(${r * .12} ${band / 2}) rotate(-90)`} textAnchor="middle" dy=".35em"
          className={p.cellSide} style={{ fontSize: `${Math.min(13, w * .46)}px` }}>{volts(CELLS[cell].v)}</text>
      )}
    </g>
  );
}

/** A battery on its own, in a little SVG that fits it. */
export function CellPic({ cell, className }: { cell: CellId; className?: string }) {
  const id = useId().replace(/:/g, ''), { w, h } = CELLS[cell];
  return (
    <svg viewBox={`${-w / 2 - 4} ${-h - 4} ${w + 8} ${h + 8}`} className={className} aria-hidden="true">
      <Shades id={id} /><CellArt id={id} cell={cell} />
    </svg>
  );
}

/* ---------------------------------------------------------------- the push meter */
/** Counts a shown number towards its target, so the meter's reading rolls up like a real one. */
function useRoll(target: number) {
  const [n, setN] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (reduced()) { setN(target); from.current = target; return; }
    const a = from.current, t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / 650), e = 1 - (1 - k) ** 3, v = a + (target - a) * e;
      setN(v); from.current = v;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return n;
}

/** A station gauge, 0 to 9 V across a half circle, pivot at (cx, cy): a glowing arc up to the reading, a needle that
    swings there with a little overshoot, and the reading in big numbers. `v` null shows a dash. `zone` marks the
    target volts with a green band just outside the scale (the reading turns green on it). */
export function Meter({ id, v, cx, cy, r, zone, label = true }: { id: string; v: number | null; cx: number; cy: number; r: number; zone?: number; label?: boolean }) {
  const MAX = 9, val = v ?? 0, shown = useRoll(val);
  const pt = (x: number, rr: number) => { const a = Math.PI * (1 - x / MAX); return `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy - rr * Math.sin(a)).toFixed(1)}`; };
  const at = (x: number, rr: number) => { const a = Math.PI * (1 - x / MAX); return [+(cx + rr * Math.cos(a)).toFixed(1), +(cy - rr * Math.sin(a)).toFixed(1)]; };
  const arc = `M${pt(0, r)}A${r} ${r} 0 0 1 ${pt(MAX, r)}`, len = Math.PI * r;
  const R = r + 16, B = cy + r * .52;     // the panel's outer radius and its bottom edge
  return (
    <g className={p.meter} style={{ ['--heat' as string]: Math.min(1, val / MAX) }}>
      <defs>
        <linearGradient id={`${id}arc`} gradientUnits="userSpaceOnUse" x1={cx - r} y1="0" x2={cx + r} y2="0">
          <stop offset="0" stopColor="var(--tone-2)" /><stop offset=".55" stopColor="var(--tone)" /><stop offset="1" stopColor="#fff6c8" />
        </linearGradient>
        <radialGradient id={`${id}mface`} cx=".5" cy="1" r="1">
          <stop offset="0" stopColor="var(--face1)" /><stop offset="1" stopColor="var(--face2)" />
        </radialGradient>
      </defs>
      {/* the panel: a half disc with a rim and four rivets */}
      <path d={`M${cx - R} ${B - 10}V${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}V${B - 10}Q${cx + R} ${B} ${cx + R - 10} ${B}H${cx - R + 10}Q${cx - R} ${B} ${cx - R} ${B - 10}Z`}
        fill={`url(#${id}mface)`} stroke="var(--chip-rim)" strokeWidth="2" />
      {[[cx - R + 10, B - 10], [cx + R - 10, B - 10]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" fill="var(--tick)" />)}
      {/* the track, and the glowing part up to the reading */}
      <path d={arc} fill="none" stroke="rgba(var(--w), .1)" strokeWidth={r * .16} strokeLinecap="round" />
      <path d={arc} fill="none" stroke={`url(#${id}arc)`} strokeWidth={r * .16} strokeLinecap="round" className={p.meterFill}
        style={{ strokeDasharray: len, strokeDashoffset: len * (1 - val / MAX) }} />
      {zone != null && (() => {
        const z0 = Math.max(0, zone - .3), z1 = Math.min(MAX, zone + .3), rr = r * 1.1;
        return <path d={`M${pt(z0, rr)}A${rr} ${rr} 0 0 1 ${pt(z1, rr)}`} fill="none" strokeWidth={r * .07} strokeLinecap="round"
          className={v != null && Math.abs(val - zone) < .01 ? p.zoneOn : p.zone} />;
      })()}
      {/* ticks every 1.5 V, numbers at 0, 3, 6, 9 */}
      {[0, 1.5, 3, 4.5, 6, 7.5, 9].map(t => {
        const big = t % 3 === 0, [x1, y1] = at(t, r * .83), [x2, y2] = at(t, r * (big ? .7 : .75)), [tx, ty] = at(t, r * .56);
        return (
          <g key={t}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={val >= t && v != null ? 'var(--tone)' : 'var(--tick)'} strokeWidth={big ? 2.4 : 1.6} strokeLinecap="round" />
            {big && <text x={tx} y={ty + 4} textAnchor="middle" className={p.meterTick} style={{ fontSize: `${Math.max(9, Math.round(r * .13))}px` }}>{t}</text>}
          </g>
        );
      })}
      {/* the needle: the see-through circle centres its box on the pivot, so it turns about the pivot */}
      <g className={p.needle} style={{ transform: `rotate(${(val / MAX) * 180 - 90}deg)` }}>
        <circle cx={cx} cy={cy} r={r} fill="transparent" />
        <path d={`M${cx - r * .045} ${cy}L${cx} ${cy - r * .8}L${cx + r * .045} ${cy}Z`} fill="#ff5d5d" />
      </g>
      <circle cx={cx} cy={cy} r={r * .09} fill="#e9ecf3" stroke="var(--chip-rim)" strokeWidth="2" />
      {r >= 80 && <text x={cx} y={+(cy - r * .3).toFixed(1)} textAnchor="middle" className={p.meterName} style={{ fontSize: `${Math.max(8, Math.round(r * .11))}px` }}>PUSH</text>}
      {label && <text x={cx} y={+(cy + r * .4).toFixed(1)} textAnchor="middle"
        className={`${p.meterNum} ${zone != null && v != null && Math.abs(val - zone) < .01 ? p.meterGood : ''}`} style={{ fontSize: `${Math.round(r * .28)}px` }}>
        {v == null ? '– V' : volts(shown)}
      </text>}
    </g>
  );
}

/* ---------------------------------------------------------------- test batteries on the push meter */
const SETS: Record<string, CellId[]> = { trio: ['aa', 'coin', 'nine'], sizes: ['d', 'aaa'] };
const BASE = 286;

/** Batteries on a shelf under the push meter: tap one and a spark runs up to the meter, the needle swings to its
    volts. The task is done once every battery has been tested. */
export function VoltsBench({ set, onTask }: { set: string; onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const cells = SETS[set] ?? SETS.trio;
  const xs = cells.length === 3 ? [86, 200, 314] : [124, 276];
  const [now, setNow] = useState<CellId | null>(null);
  const [reading, setReading] = useState<number | null>(null);
  const [tested, setTested] = useState<CellId[]>([]);
  const [shot, setShot] = useState(0);
  const told = useRef(false), timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const test = (c: CellId) => {
    sfx.tap(); setNow(c); setShot(s => s + 1);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { setReading(CELLS[c].v); sfx.zap(); }, reduced() ? 0 : 380);
    const next = tested.includes(c) ? tested : [...tested, c];
    setTested(next);
    if (next.length === cells.length && !told.current) { told.current = true; setTimeout(() => { sfx.match(); onTask?.(true); }, 1100); }
  };
  const k = now ? cells.indexOf(now) : -1;
  const beam = k >= 0 ? `M${xs[k]} ${BASE - CELLS[now!].h * (now === 'd' ? .9 : .82) - 14}C${xs[k]} 200 200 214 200 176` : '';

  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 300" className={p.svg} role="img"
        aria-label={reading == null ? 'A push meter reading nothing, and batteries on a shelf' : `The push meter reads ${volts(reading)}`}>
        <Shades id={id} />
        <Meter id={id} v={reading} cx={200} cy={122} r={100} />
        {/* the shelf */}
        <path d={`M14 ${BASE}H386`} stroke="var(--chip-rim)" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="200" cy={BASE + 6} rx="190" ry="6" fill="#000" opacity=".35" />

        {now && <g key={shot} className={p.beam}>
          <path d={beam} pathLength={1} />
          {!reduced() && <circle r="5"><animateMotion dur=".38s" path={beam} fill="freeze" /></circle>}
        </g>}

        {cells.map((c, i) => {
          const on = now === c, done = tested.includes(c), { w, h } = CELLS[c];
          return (
            <g key={c} className={`${p.cellBtn} ${p.tappable} ${on ? p.cellOn : ''}`} {...press(() => test(c))}
              {...(cells.find(x => !tested.includes(x)) === c ? { 'data-hint': '' } : {})} aria-label={`Test the ${CELLS[c].name} battery`}>
              <ellipse cx={xs[i]} cy={BASE - 1} rx={w * .62 + 6} ry="7" className={done ? p.padDone : p.pad} />
              {!done && <ellipse cx={xs[i]} cy={BASE - 1} rx={w * .62 + 6} ry="7" className={p.padPulse} />}
              <g transform={`translate(${xs[i]} ${BASE - 2})`}>
                <g key={on ? shot : 'rest'} className={on ? p.hop : undefined}><CellArt id={id} cell={c} /></g>
              </g>
              <rect x={xs[i] - w / 2 - 10} y={BASE - h - 16} width={w + 20} height={h + 22} fill="transparent" />
              {done && <g className={p.okBadge}><circle cx={xs[i] + w / 2 + 2} cy={BASE - h - 4} r="10" fill="#21a84a" />
                <path d={`M${xs[i] + w / 2 - 3} ${BASE - h - 4}l3.5 3.5 6-7`} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></g>}
            </g>
          );
        })}
      </svg>
      <div className={p.caption} aria-live="polite">
        {now
          ? <p key={`${now}${shot}`} className={p.fact}><b>{CELLS[now].long}</b>{volts(CELLS[now].v)} of push</p>
          : <p className={p.factHint}>Tap a battery to test it</p>}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- the push lab: one bulb, swap the battery */
const LOOP = 'M50 92V58Q50 40 68 40H292Q310 40 310 58V182Q310 200 292 200H68Q50 200 50 182V92';
const N = 26;
const PER_VOLT = 40;           // px a second of charge speed for each volt: the same bulb lets more current through
const BULB_V = 3;              // the bulb is made for 3 V
/** How a charge looks, by the push behind it: more volts, more energy each (brighter, a little bigger). */
const ENERGY: Record<number, { fill: string; r: number }> = { 1.5: { fill: '#e2bd55', r: 3.9 }, 3: { fill: '#ffd54a', r: 4.3 }, 9: { fill: '#fff4c2', r: 5.2 } };
/** Where each battery sits in the bay: a nudge down to its base, and a scale. */
const BAY: Partial<Record<CellId, { y: number; s: number }>> = { aa: { y: 154, s: .7 }, coin: { y: 141, s: .62 }, nine: { y: 142, s: .4 } };

/** Lesson 1's loop with a 3 V bulb and an empty battery bay, the push meter inside the loop. Snap a battery in: the
    charges flow at a speed set by its volts and the bulb glows to match. With `nine`, the 3 V battery starts in the
    bay and the 9 V can be tried: the bulb flares, pops and the loop stops dead. */
export function PushLab({ nine, onTask }: { nine: boolean; onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const dock: CellId[] = nine ? ['aa', 'coin', 'nine'] : ['aa', 'coin'];
  const [cell, setCell] = useState<CellId | null>(nine ? 'coin' : null);
  const [blown, setBlown] = useState(false);
  const [flare, setFlare] = useState(false);
  const path = useRef<SVGPathElement>(null);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const live = useRef({ v: 0, blown: false }); live.current = { v: cell ? CELLS[cell].v : 0, blown };
  const tried = useRef(new Set<CellId>(nine ? ['coin'] : []));
  const timers = useRef<number[]>([]);
  const told = useRef(false);
  const task = useRef(onTask); task.current = onTask;
  const tell = () => { if (!told.current) { told.current = true; task.current?.(true); } };
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const later = (ms: number, f: () => void) => { timers.current.push(window.setTimeout(f, reduced() ? Math.min(ms, 300) : ms)); };
  useEffect(() => clear, []);

  useEffect(() => {
    const el = path.current; if (!el) return;
    const L = el.getTotalLength();
    const near = (x: number, y: number) => {
      let best = 0, d = Infinity;
      for (let s = 0; s < L; s += 2) { const q = el.getPointAtLength(s), e = (q.x - x) ** 2 + (q.y - y) ** 2; if (e < d) { d = e; best = s; } }
      return best;
    };
    const sBulb = near(310, 120), sIn = near(50, 152);
    const still = reduced();
    let off = 0, speed = 0, last = performance.now(), raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const { v, blown } = live.current, flowing = v > 0 && !blown;
      const target = flowing && !still ? v * PER_VOLT : 0;
      speed += (target - speed) * Math.min(1, dt * (blown ? 30 : 10));   // a broken loop stops every charge at once
      if (target === 0 && speed < 0.5) speed = 0;
      off = (off + speed * dt) % L;
      const look = ENERGY[v] ?? ENERGY[3];
      for (let i = 0; i < N; i++) {
        const c = dots.current[i]; if (!c) continue;
        const s = (off + (i * L) / N) % L, q = el.getPointAtLength(s);
        c.setAttribute('cx', q.x.toFixed(1)); c.setAttribute('cy', q.y.toFixed(1));
        c.style.opacity = s > sIn ? '0' : '1';
        c.setAttribute('r', String(flowing ? look.r : 4.2));
        c.style.fill = !flowing ? '#8f88b8' : s < sBulb ? look.fill : '#a07a3a';
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const put = (c: CellId) => {
    if (c === cell && !blown) return;
    clear(); setFlare(false);
    sfx.snap();
    if (blown) setBlown(false);                  // a fresh bulb goes in with the new battery
    setCell(c); tried.current.add(c);
    if (c === 'nine') {
      later(150, () => sfx.hum());
      later(850, () => { setFlare(true); sfx.zap(); });
      later(1350, () => { setBlown(true); setFlare(false); sfx.pop(); });
      if (nine) later(2100, tell);
    } else {
      later(90, () => sfx.hum());
      if (!nine && tried.current.has('aa') && tried.current.has('coin')) later(1300, tell);
    }
  };

  const v = cell ? CELLS[cell].v : 0;
  const shine = blown || !cell ? 0 : Math.min(1.4, (v / BULB_V) ** 2);
  const bay = cell ? BAY[cell]! : null;

  return (
    <div className={p.scene}>
      <svg viewBox="0 0 360 230" className={p.svg} role="img"
        aria-label={blown ? 'The bulb has burnt out: the loop is broken and every charge has stopped'
          : cell ? `A ${volts(v)} battery pushes the charges round; the bulb is ${shine >= 1 ? 'bright' : 'dim'}` : 'An empty battery bay: the charges sit still'}>
        <Shades id={id} />
        <defs>
          <radialGradient id={`${id}g`}>
            <stop offset=".2" stopColor="#ffe27a" stopOpacity=".95" /><stop offset="1" stopColor="#ffb020" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}w`}>
            <stop offset=".1" stopColor="#fff" stopOpacity="1" /><stop offset=".5" stopColor="#fff6c8" stopOpacity=".7" /><stop offset="1" stopColor="#ffe27a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path ref={path} d={LOOP} className={p.wire} />
        <Meter id={id} v={cell ? v : null} cx={180} cy={150} r={58} />

        {/* the bulb's glow: dim on 1.5 V, full on 3 V; on 9 V a white flash, then nothing */}
        <circle cx="310" cy="120" r="58" fill={`url(#${id}g)`} className={p.glow}
          style={{ opacity: Math.min(1, shine), transform: `scale(${0.55 + 0.45 * Math.min(1, shine)})`, transformOrigin: '310px 120px' }} />
        <circle cx="310" cy="120" r="96" fill={`url(#${id}w)`} className={`${p.flare} ${flare ? p.flareOn : ''}`} />

        {Array.from({ length: N }, (_, i) => <circle key={i} ref={c => { dots.current[i] = c; }} r="4.2" className={p.dot} cx="50" cy="92" />)}

        {/* the bulb */}
        <circle cx="310" cy="120" r="20" className={p.bulb} style={{ fill: blown ? '#1d1a2e' : shine > 0 ? `color-mix(in srgb, #fff3c4 ${Math.round(Math.min(1, shine) * 100)}%, var(--off))` : undefined }} />
        {blown ? (
          <g className={p.broke}>
            <path d="M301 128l4-14 3 7M319 128l-4-14-2 5" className={p.filament} />
            <path d="M298 106l7 6-3 5 6 4M318 104l-4 7 5 3" fill="none" stroke="#cfd3e6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity=".8" />
            {[0, 1, 2].map(i => <circle key={i} cx={304 + i * 6} cy="96" r={5 + i} className={p.smoke} style={{ ['--i' as string]: i }} />)}
            {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <circle key={`b${i}`} cx="310" cy="120" r="2.6" className={p.popBit} style={{ ['--dx' as string]: `${Math.cos(a) * 40}px`, ['--dy' as string]: `${Math.sin(a) * 40}px` }} />; })}
          </g>
        ) : (
          <path d="M301 128l4-14 4 10 4-10 4 14" className={p.filament} style={{ stroke: shine > 0 ? (shine >= 1 ? '#ff9f1c' : '#c9862e') : undefined }} />
        )}
        <circle cx="310" cy="120" r="20" fill={`url(#${id}sv)`} opacity=".7" pointerEvents="none" />
        <ellipse cx="302" cy="110" rx="6" ry="4" fill="#fff" opacity=".45" transform="rotate(-30 302 110)" pointerEvents="none" />
        <g>
          <rect x="283" y="72" width="54" height="20" rx="10" fill="var(--chip)" stroke="var(--chip-rim)" strokeWidth="1.5" />
          <text x="310" y="86" textAnchor="middle" className={p.tag}>3 V bulb</text>
        </g>

        {/* the battery bay: dashed while empty */}
        <rect x="27" y="84" width="46" height="76" rx="12" className={cell ? p.bayFull : p.bayEmpty} />
        {cell && bay && (
          <g key={`${cell}${blown}`} className={p.slotIn}>
            <g transform={`translate(50 ${bay.y}) scale(${bay.s})`}><CellArt id={id} cell={cell} /></g>
          </g>
        )}
        {!cell && <text x="50" y="126" textAnchor="middle" className={p.bayQ}>?</text>}
      </svg>

      <div className={p.dock} role="group" aria-label="Batteries">
        {dock.map(c => (
          <button key={c} type="button" className={`${p.dockBtn} ${cell === c ? p.dockOn : ''} ${cell === c && blown ? p.dockBurnt : ''}`}
            {...((nine ? 'nine' : dock.find(x => !tried.current.has(x))) === c && cell !== c ? { 'data-hint': '' } : {})}
            aria-pressed={cell === c} onClick={() => put(c)} aria-label={`Snap in the ${CELLS[c].name} battery, ${volts(CELLS[c].v)}`}>
            <CellPic cell={c} className={p.dockPic} />
            <span><b>{volts(CELLS[c].v)}</b>{c === 'nine' ? '' : CELLS[c].name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- the station's machines */
type MachineId = 'rover' | 'watch' | 'alarm';
const MACHINES: { id: MachineId; name: string; needs: number }[] = [
  { id: 'rover', name: 'rover', needs: 1.5 },
  { id: 'watch', name: 'watch', needs: 3 },
  { id: 'alarm', name: 'smoke alarm', needs: 9 },
];
const TRAY: CellId[] = ['nine', 'aa', 'coin'];

function MachineArt({ id, alive }: { id: MachineId; alive: boolean }) {
  if (id === 'rover') return (
    <svg viewBox="0 0 140 104" className={p.machSvg} aria-hidden="true">
      {alive && <g className={p.speed}><path d="M4 50h14M0 62h16M6 74h10" /></g>}
      <g className={alive ? p.bob : undefined}>
        <path d="M96 40L108 16" stroke="#cfd3e6" strokeWidth="3" strokeLinecap="round" />
        <circle cx="108" cy="14" r="5.5" className={alive ? p.blinkRed : undefined} fill="#ff5d5d" />
        <path d="M42 42a28 24 0 0 1 56 0Z" fill="#bfe6ff" />
        <path d="M50 38a20 17 0 0 1 22-14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
        <rect x="20" y="40" width="102" height="32" rx="14" fill="#5ab8f0" />
        <rect x="20" y="40" width="102" height="32" rx="14" fill="url(#machSheen)" />
        <circle cx="116" cy="54" r="5" fill={alive ? '#fff3a0' : '#556'} />
        {alive && <circle cx="122" cy="54" r="12" fill="#fff3a0" opacity=".35" />}
      </g>
      {[38, 71, 104].map(x => (
        <g key={x} className={alive ? p.wheel : undefined}>
          <circle cx={x} cy="80" r="12" fill="var(--off2)" stroke="#8f88b8" strokeWidth="3" />
          <path d={`M${x - 7} 80h14M${x} 73v14`} stroke="#8f88b8" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
  if (id === 'watch') return (
    <svg viewBox="0 0 140 104" className={p.machSvg} aria-hidden="true">
      <rect x="54" y="0" width="32" height="104" rx="9" fill="var(--chip-rim)" />
      <rect x="54" y="0" width="32" height="104" rx="9" fill="url(#machSheen)" opacity=".6" />
      <rect x="99" y="46" width="8" height="12" rx="2" fill="#aeb4c4" />
      <circle cx="70" cy="52" r="34" fill="#c5cad6" />
      <circle cx="70" cy="52" r="34" fill="url(#machSheen)" />
      <circle cx="70" cy="52" r="27" fill={alive ? '#0f3440' : '#1b1832'} className={p.dial} />
      {alive && <circle cx="70" cy="52" r="27" fill="none" stroke="#5ff0e0" strokeWidth="2" opacity=".7" />}
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M70 28v4" stroke={alive ? '#9ff7ee' : '#5d5885'} strokeWidth="2" strokeLinecap="round" transform={`rotate(${i * 30} 70 52)`} />)}
      <path d="M70 52V38" stroke={alive ? '#e9fffc' : 'var(--tick)'} strokeWidth="3" strokeLinecap="round" />
      <path d="M70 52l9 5" stroke={alive ? '#e9fffc' : 'var(--tick)'} strokeWidth="3" strokeLinecap="round" />
      <g className={alive ? p.sweep : undefined}><path d="M70 56V31" stroke="#ff5d5d" strokeWidth="1.6" strokeLinecap="round" /></g>
      <circle cx="70" cy="52" r="2.6" fill="#ff5d5d" />
    </svg>
  );
  return (
    <svg viewBox="0 0 140 104" className={p.machSvg} aria-hidden="true">
      {alive && <g className={p.waves}><path d="M48 30q22-16 44 0" /><path d="M38 20q32-22 64 0" /></g>}
      <ellipse cx="70" cy="70" rx="56" ry="18" fill="#9aa0b3" />
      <ellipse cx="70" cy="62" rx="56" ry="18" fill="#eef1f7" />
      <ellipse cx="70" cy="62" rx="56" ry="18" fill="url(#machSheen)" opacity=".5" />
      <ellipse cx="70" cy="58" rx="32" ry="10" fill="#dfe3ec" />
      {[24, 16, 8].map(rx => <ellipse key={rx} cx="70" cy="58" rx={rx} ry={rx * .3} fill="none" stroke="#aab0c2" strokeWidth="1.6" />)}
      <circle cx="108" cy="64" r="4" fill={alive ? '#ff3b3b' : '#5d6375'} className={alive ? p.blinkRed : undefined} />
      {alive && <circle cx="108" cy="64" r="9" fill="#ff3b3b" opacity=".3" className={p.blinkRed} />}
    </svg>
  );
}

/** Three of the station's machines, each showing the volts it needs, and a tray of batteries. Drag a battery onto a
    machine, or tap a battery then a machine. The right one powers it up; too little push makes it sputter, too much
    makes it spark, and the battery goes back to the tray. Clean if every match was right first time. */
export function Machines({ onTask }: { onTask?: Task }) {
  const [powered, setPowered] = useState<Partial<Record<MachineId, CellId>>>({});
  const [held, setHeld] = useState<CellId | null>(null);
  const [drag, setDrag] = useState<{ cell: CellId; x: number; y: number } | null>(null);
  const [over, setOver] = useState<MachineId | null>(null);
  const [fault, setFault] = useState<{ id: MachineId; kind: 'low' | 'high'; n: number } | null>(null);
  const [hint, setHint] = useState('');
  const wrongs = useRef(0), down = useRef<{ cell: CellId; x: number; y: number; moved: boolean } | null>(null), dragged = useRef(false);
  const used = new Set(Object.values(powered));
  // the tap hint: the next machine still dark, and the battery that suits it
  const nextM = MACHINES.find(m => !powered[m.id] && (!held || CELLS[held].v === m.needs)) ?? null;
  const nextC = nextM ? (held ?? TRAY.find(c => !used.has(c) && CELLS[c].v === nextM.needs) ?? null) : null;

  const drop = (cell: CellId, m: MachineId) => {
    setHeld(null); setDrag(null); setOver(null);
    if (powered[m]) return;
    const need = MACHINES.find(x => x.id === m)!, v = CELLS[cell].v;
    if (v === need.needs) {
      sfx.snap(); setTimeout(() => sfx.match(), 80); setTimeout(() => sfx.hum(), 160);
      const next = { ...powered, [m]: cell }; setPowered(next); setHint(''); setFault(null);
      if (Object.keys(next).length === MACHINES.length) setTimeout(() => onTask?.(wrongs.current === 0), 900);
    } else {
      wrongs.current += 1;
      const kind = v < need.needs ? 'low' : 'high';
      if (kind === 'high') { sfx.zap(); setTimeout(() => sfx.wrong(), 120); } else sfx.wrong();
      setFault(f => ({ id: m, kind, n: (f?.n ?? 0) + 1 }));
      setHint(kind === 'low' ? `Not enough push! The ${need.name} needs ${volts(need.needs)}.` : `Too much push! The ${need.name} needs just ${volts(need.needs)}.`);
    }
  };

  const machineAt = (x: number, y: number) =>
    (document.elementFromPoint(x, y)?.closest('[data-machine]') as HTMLElement | null)?.dataset.machine as MachineId | undefined;
  const onDown = (cell: CellId) => (e: RPointerEvent) => {
    if (e.button !== 0) return;
    down.current = { cell, x: e.clientX, y: e.clientY, moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: RPointerEvent) => {
    const d = down.current; if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return;
    if (!d.moved) { d.moved = true; sfx.pick(); setHeld(null); }
    setDrag({ cell: d.cell, x: e.clientX, y: e.clientY });
    setOver(machineAt(e.clientX, e.clientY) ?? null);
  };
  const onUp = (e: RPointerEvent) => {
    const d = down.current; down.current = null;
    if (!d?.moved) return;
    dragged.current = true;
    const m = machineAt(e.clientX, e.clientY);
    if (m) drop(d.cell, m); else { setDrag(null); setOver(null); }
  };
  const tapCell = (c: CellId) => {
    if (dragged.current) { dragged.current = false; return; }
    sfx.pick(); setHeld(h => (h === c ? null : c));
  };

  return (
    <div className={`${p.scene} ${p.machScene}`}>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <linearGradient id="machSheen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".35" /><stop offset=".4" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".3" />
          </linearGradient>
        </defs>
      </svg>
      <div className={p.machines}>
        {MACHINES.map(m => {
          const on = powered[m.id], f = fault?.id === m.id ? fault : null;
          return (
            <button key={m.id} type="button" data-machine={m.id} disabled={!!on}
              {...(nextM?.id === m.id ? (held ? { 'data-hint': '' } : { 'data-hint-to': '' }) : {})}
              className={`${p.mach} ${on ? p.machOn : p.machOff} ${(held || drag) && !on ? p.machWait : ''} ${over === m.id && !on ? p.machOver : ''}`}
              onClick={() => held && drop(held, m.id)}
              aria-label={on ? `The ${m.name} is powered` : `The ${m.name}, needs ${volts(m.needs)}${held ? `: give it the ${CELLS[held].name}` : ''}`}>
              <span key={f ? `${f.kind}${f.n}` : 'ok'} className={`${p.machArt} ${f ? (f.kind === 'low' ? p.sputter : p.zapped) : ''}`}>
                <MachineArt id={m.id} alive={!!on} />
                {f?.kind === 'high' && <span className={p.sparks4} aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>}
              </span>
              <span className={p.need}>
                {on ? <CellPic cell={on} className={p.needPic} /> : <i className={p.socket} aria-hidden="true" />}
                <span>{on ? '' : 'needs '}<b>{volts(m.needs)}</b>{on ? ' ✓' : ''}</span>
              </span>
            </button>
          );
        })}
      </div>
      <p className={p.hintText} role="status" aria-live="polite">{hint}</p>
      <div className={p.tray} role="group" aria-label="Batteries">
        {TRAY.map(c => (
          <button key={c} type="button" className={`${p.trayBtn} ${held === c ? p.trayHeld : ''} ${used.has(c) ? p.trayUsed : ''} ${drag?.cell === c ? p.trayLifted : ''}`}
            disabled={used.has(c)} aria-pressed={held === c} aria-label={`${CELLS[c].name} battery, ${volts(CELLS[c].v)}`}
            {...(!held && nextC === c ? { 'data-hint': '' } : {})}
            onPointerDown={onDown(c)} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => { down.current = null; setDrag(null); setOver(null); }}
            onClick={() => tapCell(c)}>
            <CellPic cell={c} className={p.trayPic} />
            <b>{volts(CELLS[c].v)}</b>
          </button>
        ))}
      </div>
      {/* the battery under the pointer, in the body: the scene's entrance animation would otherwise hold it */}
      {drag && createPortal(
        <div className={p.ghost} style={{ left: drag.x, top: drag.y }} aria-hidden="true">
          <CellPic cell={drag.cell} className={p.trayPic} />
        </div>, document.body,
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- little pictures for check options */
/** A battery standing in a check picture (140 × 96), scaled to `s`. */
function Stand({ cell, s, id }: { cell: CellId; s: number; id: string }) {
  return (
    <>
      <Shades id={id} />
      <ellipse cx="70" cy="91" rx={CELLS[cell].w * s * .6 + 6} ry="3.5" fill="#000" opacity=".35" />
      <g transform={`translate(70 90) scale(${s})`}><CellArt id={id} cell={cell} /></g>
    </>
  );
}
/** "9 V" by the tiny loop's battery and "3 V" by its bulb: a 3 V bulb on a 9 V battery. */
const Tags = () => (
  <>
    <text x="38" y="52" className={p.miniTag}>9 V</text>
    <text x="101" y="52" textAnchor="end" className={p.miniTagDim}>3 V</text>
  </>
);

export const VOLT_PICS = {
  bigD: () => <Stand cell="d" s={.82} id="vpD" />,
  aaCell: () => <Stand cell="aa" s={.84} id="vpA" />,
  coinCell: () => <Stand cell="coin" s={1.05} id="vpC" />,
  nineCell: () => <Stand cell="nine" s={.52} id="vpN" />,
  blown: () => (
    <MiniLoop>
      <Tags />
      <path d="M111 42l4 5-3 4 5 3M121 41l-3 6" fill="none" stroke="#cfd3e6" strokeWidth="1.3" strokeLinecap="round" />
      {[[110, 30], [117, 26], [124, 30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.4" className={p.miniPuff} style={{ ['--i' as string]: i }} />)}
    </MiniLoop>
  ),
  dim: () => <MiniLoop lit={.35} gold={() => true} after="dim"><Tags /></MiniLoop>,
  justRight: () => <MiniLoop lit gold={() => true} after="dim"><Tags /></MiniLoop>,
};
