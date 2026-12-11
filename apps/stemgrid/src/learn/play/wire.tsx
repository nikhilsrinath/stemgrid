'use client';

/* The scenes and pictures of Universe 2, Wire World, lessons 1 and 2 (Conductors and insulators, Close the loop).

   The physics, kept true at a child's level:
   - a wire is copper inside a plastic coat. Copper is a conductor: its charges are free to move along it. Plastic is an
     insulator: it holds its charges, so none flow through it. Metals conduct; plastic, rubber, wood and glass don't;
     pencil lead (graphite) conducts a little, so a bulb glows dimly through it
   - charges flow only round a whole loop, out of + and back into −. One wire to the bulb is not enough, and a gap
     anywhere stops every charge in the loop at once; closing the last gap starts them all together
   With reduced motion the charges stand still, in the same colours. */

import { useEffect, useId, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { DockIcon, MiniLoop, PartSteps, Shades, press, reduced, type Task } from './kit';
import { CellArt } from './volts';
import { runFlow } from './safety';
import p from './play.module.css';

/* ---------------------------------------------------------------- shared pieces */
/** The bulb's warm glow, as a gradient (id + 'g'). */
export const GlowDef = ({ id }: { id: string }) => (
  <defs>
    <radialGradient id={`${id}g`}><stop offset=".2" stopColor="#ffe27a" stopOpacity=".95" /><stop offset="1" stopColor="#ffb020" stopOpacity="0" /></radialGradient>
    <linearGradient id={`${id}cu`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#8a4a1c" /><stop offset=".3" stopColor="#f6b27a" /><stop offset=".55" stopColor="#d27a3a" /><stop offset="1" stopColor="#7a3c12" />
    </linearGradient>
  </defs>
);

/** A small coiled filament from x − w to x + w at height y: a row of tight loops, like a real bulb's. */
function coil(x: number, y: number, w: number) {
  const n = 6, step = (2 * w) / n, h = Math.max(2.2, w * .32);
  let d = `M${x - w} ${y}`;
  for (let i = 0; i < n; i++) d += `c${step * .15} ${-h} ${step * .85} ${-h} ${step} 0c${-step * .2} ${h * .7} ${step * .2} ${h * .7} 0 0`;
  return d;
}

/** A bulb at x, y: glow is 0 (off) to 1 (full). Uses GlowDef with the same id. */
export function Bulb({ id, x, y, glow, r = 18 }: { id: string; x: number; y: number; glow: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r * 2.9} fill={`url(#${id}g)`} style={{ opacity: glow, transition: 'opacity .3s' }} pointerEvents="none" />
      <circle cx={x} cy={y} r={r} className={p.bulb} style={{ fill: glow > 0 ? `color-mix(in srgb, #fff3c4 ${Math.round(glow * 100)}%, var(--off))` : undefined }} />
      {/* two support wires up from the base, and the coiled filament strung between them */}
      <path d={`M${x - r * .32} ${y + r}V${y + r * .05}M${x + r * .32} ${y + r}V${y + r * .05}`} stroke="#9aa1b4" strokeWidth="1.4" fill="none" />
      <path d={coil(x, y + r * .05, r * .32)} className={p.filament} style={{ stroke: glow > .15 ? '#ff9f1c' : undefined, filter: glow > .5 ? 'drop-shadow(0 0 2px #ffcf4a)' : undefined }} />
      <ellipse cx={x - r * .4} cy={y - r * .45} rx={r * .3} ry={r * .2} fill="#fff" opacity=".45" transform={`rotate(-30 ${x - r * .4} ${y - r * .45})`} pointerEvents="none" />
    </g>
  );
}

/** An AA standing with its base at (x, y), + at the top, scaled by k (92 × k tall). Uses the Shades with the same id. */
export const Cell = ({ id, x, y, k = .8 }: { id: string; x: number; y: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}><CellArt id={id} cell="aa" /></g>
);

/** Where along a path a point is (its distance from the start), to the nearest 2 px. */
export function along(el: SVGPathElement, x: number, y: number) {
  const L = el.getTotalLength();
  let best = 0, d = Infinity;
  for (let s = 0; s < L; s += 2) { const q = el.getPointAtLength(s), e = (q.x - x) ** 2 + (q.y - y) ** 2; if (e < d) { d = e; best = s; } }
  return best;
}

/** A charge's colour: still (grey), full of energy before the bulb (gold), or having given it to the bulb (dim gold). */
export const chargeFill = (moving: boolean, before: boolean) => (!moving ? '#8f88b8' : before ? '#ffd54a' : '#a07a3a');

/* ---------------------------------------------------------------- a wire, sliced open */
type WirePart = 'copper' | 'coat';
const WIRE_PARTS: { id: WirePart; name: string; fact: string; at: [number, number]; tag: [number, number] }[] = [
  { id: 'copper', name: 'Copper core', fact: 'A conductor: its charges are free to flow along it.', at: [210, 112], tag: [210, 34] },
  { id: 'coat', name: 'Plastic coat', fact: 'An insulator: it holds its charges in, and keeps your fingers safe.', at: [150, 140], tag: [150, 200] },
];
const STRANDS = [-12, -8, -4, 0, 4, 8, 12];
const FREE = Array.from({ length: 18 }, (_, i) => [96 + ((i * 53) % 228), 112 + ((i * 7) % 5 - 2) * 5.2]);

/** A thick wire lying down: its plastic coat, a stripped end with copper strands, and its end cut across. Tap to
    slice it open: the top of the coat lifts away and shows the copper, full of charges that are free to move (they
    jiggle; the plastic's never do). Then tap each part to read about it. Done once it's open. */
export function WireCut({ onTask, told }: { onTask?: Task; told?: number }) {
  const id = useId().replace(/:/g, '');
  const [opened, setOpen] = useState(false);
  const [picked, setPick] = useState<WirePart | null>(null);
  // told: beat 1 slices it open, then one part per beat, then both
  const telling = told !== undefined;
  const open = telling ? told >= 1 : opened;
  const pick = telling ? WIRE_PARTS[told - 2]?.id ?? null : picked;
  useEffect(() => {
    if (!telling) return;
    if (told === 1) { sfx.whoosh(); const t = setTimeout(() => sfx.twinkle(), 600); return () => clearTimeout(t); }
    if (told >= 2) sfx.pick();
  }, [telling, told]);
  const slice = () => {
    if (open || telling) return;
    setOpen(true); sfx.whoosh(); setTimeout(() => sfx.twinkle(), 600);
    onTask?.(true);
  };
  const choose = (k: WirePart) => { if (!open || telling) return; sfx.pick(); setPick(k === pick ? null : k); };
  const free = open && !telling;
  const now = WIRE_PARTS.find(x => x.id === pick);
  const coat = 'M84 78H326V146H84A12 34 0 0 1 84 78Z';
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 236" className={`${p.svg} ${open ? p.isOpen : ''}`} data-pick={pick ?? undefined} role="img"
        aria-label={open ? 'A wire sliced open: copper strands in the middle, full of charges, inside a plastic coat' : 'A wire with a plastic coat and a stripped copper end'}>
        <Shades id={id} />
        <GlowDef id={id} />
        <clipPath id={`${id}top`}><rect x="0" y="0" width="400" height="112" /></clipPath>
        <clipPath id={`${id}bot`}><rect x="0" y="112" width="400" height="140" /></clipPath>
        <ellipse cx="205" cy="176" rx="150" ry="9" className={p.ground} />

        <g className={p.floaty}>
          {/* the stripped end: bare strands fanning out a little */}
          {STRANDS.map((y, i) => <path key={i} d={`M322 ${112 + y * .9}Q346 ${112 + y * 1.1} ${362 + (i % 2) * 4} ${112 + y * 1.5}`} stroke={`url(#${id}cu)`} strokeWidth="3.4" fill="none" strokeLinecap="round" />)}
          {/* the copper core, strand by strand */}
          <g className={`${p.part} ${free ? p.tappable : ''} ${pick === 'copper' ? p.partOn : ''}`} {...(free ? press(() => choose('copper')) : {})} aria-label={open ? 'Copper core' : undefined}>
            <rect x="84" y="96" width="242" height="32" rx="6" fill={`url(#${id}cu)`} />
            {STRANDS.map(y => <path key={y} d={`M88 ${112 + y}H322`} stroke="#ffd2a8" strokeOpacity=".35" strokeWidth="1.2" />)}
            {open && FREE.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.8" className={p.freeCharge} style={{ ['--i' as string]: i }} />)}
          </g>
          {/* the coat's bottom half stays, cut face showing; the top half lifts away when it's sliced */}
          <g className={`${p.part} ${free ? p.tappable : ''} ${pick === 'coat' ? p.partOn : ''}`} {...(free ? press(() => choose('coat')) : {})} aria-label={open ? 'Plastic coat' : undefined}>
            <path d={coat} fill="var(--tone)" clipPath={`url(#${id}bot)`} />
            <path d={coat} fill={`url(#${id}sv)`} clipPath={`url(#${id}bot)`} />
            {open && <path d="M84 112H326V128H84Z" fill="#000" opacity=".12" />}
            {/* the end, cut across: the coat ring round the copper */}
            <ellipse cx="84" cy="112" rx="12" ry="34" fill="var(--tone-dk)" />
            <ellipse cx="84" cy="112" rx="6" ry="16" fill={`url(#${id}cu)`} />
            {STRANDS.map(y => <circle key={y} cx={84 + (y % 8 === 0 ? 1.5 : -1.5)} cy={112 + y} r="1.6" fill="#ffd2a8" opacity=".8" />)}
          </g>
          <g className={`${p.coatTop} ${open ? p.coatOff : telling ? '' : p.tappable}`} {...(open || telling ? {} : press(slice))} aria-label={open || telling ? undefined : 'Slice the wire open'}>
            <path d={coat} fill="var(--tone)" clipPath={`url(#${id}top)`} />
            <path d={coat} fill={`url(#${id}sv)`} clipPath={`url(#${id}top)`} />
            <rect x="96" y="84" width="220" height="5" rx="2.5" fill="#fff" opacity=".45" />
            <ellipse cx="84" cy="112" rx="12" ry="34" fill="var(--tone-dk)" clipPath={`url(#${id}top)`} />
            <ellipse cx="84" cy="112" rx="6" ry="16" fill={`url(#${id}cu)`} clipPath={`url(#${id}top)`} />
          </g>
          {!open && <path d="M70 112H340" className={p.cutLine} />}
        </g>

        {telling && pick && (() => { const at = WIRE_PARTS.find(x => x.id === pick)!.at; return <circle key={pick} cx={at[0]} cy={at[1]} r="13" className={p.spot} />; })()}
        {open && (!telling || told >= 2) && WIRE_PARTS.map((l, i) => {
          const w = l.name.length * 7.4 + 22, up = l.tag[1] < 112, edge = l.tag[1] + (up ? 12 : -12);
          return (
            <g key={l.id} className={`${p.label} ${pick === l.id ? p.labelOn : ''}`} style={{ ['--d' as string]: telling && pick ? 0 : i }}
              {...(telling ? {} : press(() => choose(l.id)))} aria-label={`${l.name}: ${l.fact}`}>
              <g className={p.lead}><path d={`M${l.at.join(' ')}L${l.tag[0]} ${edge}`} /><circle cx={l.at[0]} cy={l.at[1]} r="3.5" className={p.hot} /></g>
              <rect x={l.tag[0] - w / 2} y={l.tag[1] - 12} width={w} height="24" rx="12" />
              <text x={l.tag[0]} y={l.tag[1] + 4.5} textAnchor="middle">{l.name}</text>
            </g>
          );
        })}
      </svg>
      {telling ? (
        <div className={p.caption}>
          {open ? <PartSteps names={WIRE_PARTS.map(x => x.name)} at={Math.min(told - 2, WIRE_PARTS.length)} />
            : <p className={p.factHint}>What’s inside?</p>}
        </div>
      ) : (
      <div className={p.caption} aria-live="polite">
        {!open ? <button type="button" className={p.cue} onClick={slice}>Slice it open</button>
          : now ? <p key={now.id} className={p.fact}><b>{now.name}</b>{now.fact}</p>
          : <p className={p.factHint}>Tap a part to look closer</p>}
      </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- the tester */
export type ItemId = 'coin' | 'key' | 'foil' | 'lead' | 'clip' | 'eraser' | 'spoon' | 'stick' | 'band';
/** What each thing is, and how well charges flow through it: 1 a conductor, a fraction a poor one, 0 an insulator. */
export const ITEMS: Record<ItemId, { name: string; flow: number; why: string }> = {
  coin: { name: 'Coin', flow: 1, why: 'Metal: a conductor.' },
  key: { name: 'Key', flow: 1, why: 'Metal: a conductor.' },
  foil: { name: 'Foil', flow: 1, why: 'Aluminium foil is metal: a conductor.' },
  lead: { name: 'Pencil lead', flow: .4, why: 'Pencil lead is graphite: it conducts, but only a little.' },
  clip: { name: 'Paper clip', flow: 1, why: 'Steel: a conductor.' },
  eraser: { name: 'Eraser', flow: 0, why: 'Rubber: an insulator.' },
  spoon: { name: 'Plastic spoon', flow: 0, why: 'Plastic: an insulator.' },
  stick: { name: 'Lolly stick', flow: 0, why: 'Wood: an insulator.' },
  band: { name: 'Rubber band', flow: 0, why: 'Rubber: an insulator.' },
};

/** Each thing, drawn about 36 wide, centred on 0, 0. */
export function ItemArt({ id }: { id: ItemId }) {
  switch (id) {
    case 'coin': return (
      <g><circle r="15" fill="#c9961f" /><circle r="13" fill="#ffd45e" /><circle r="9.5" fill="none" stroke="#c9961f" strokeWidth="1.6" />
        <text y="4.5" textAnchor="middle" fontSize="12" fontWeight="900" fill="#a3740f">1</text><ellipse cx="-5" cy="-6" rx="4" ry="2.4" fill="#fff" opacity=".55" /></g>
    );
    case 'key': return (
      <g transform="rotate(-20)"><circle cx="-9" cy="0" r="8" fill="#e0b04a" /><circle cx="-9" cy="0" r="3.2" fill="var(--face2, #141127)" />
        <path d="M-1 -2.6H17V2.6H14V7H10V2.6H7V6H4V2.6H-1Z" fill="#e0b04a" /><path d="M-14 -4a6 6 0 0 1 6-3" stroke="#fff" strokeOpacity=".6" strokeWidth="1.6" fill="none" /></g>
    );
    case 'foil': return (
      <g><path d="M-16 -6L-6 -11L4 -6L15 -10L17 2L8 8L-3 4L-14 9Z" fill="#cfd6e2" stroke="#8e97a8" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M-6 -11L-3 4M4 -6L8 8" stroke="#8e97a8" strokeWidth="1" /><path d="M-12 -4L-6 -8" stroke="#fff" strokeWidth="1.6" /></g>
    );
    case 'lead': return (
      <g transform="rotate(-12)"><rect x="-17" y="-2.6" width="34" height="5.2" rx="2.6" fill="#4b4f5c" /><rect x="-15" y="-1.8" width="28" height="1.4" rx=".7" fill="#9aa1b2" /></g>
    );
    case 'clip': return (
      <g><path d="M-14 4V-5a4 4 0 0 1 8 0V6a3 3 0 0 0 6 0V-7a5 5 0 0 1 10 0V7" fill="none" stroke="#b7bfcc" strokeWidth="2.6" strokeLinecap="round" /></g>
    );
    case 'eraser': return (
      <g transform="rotate(-8)"><rect x="-15" y="-8" width="30" height="16" rx="3" fill="#ff8fab" /><rect x="-15" y="-8" width="11" height="16" rx="3" fill="#5ab8f0" /><rect x="-12" y="-6" width="24" height="3" rx="1.5" fill="#fff" opacity=".4" /></g>
    );
    case 'spoon': return (
      <g transform="rotate(-25)"><ellipse cx="-10" cy="0" rx="8" ry="6" fill="#4fc3f7" /><rect x="-3" y="-1.8" width="20" height="3.6" rx="1.8" fill="#4fc3f7" /><ellipse cx="-12" cy="-2" rx="3" ry="1.6" fill="#fff" opacity=".6" /></g>
    );
    case 'stick': return (
      <g transform="rotate(-14)"><rect x="-17" y="-4" width="34" height="8" rx="4" fill="#e3b97a" /><path d="M-12 -1H10" stroke="#c4955a" strokeWidth="1" /><path d="M-8 2H14" stroke="#c4955a" strokeWidth=".8" /></g>
    );
    case 'band': return (
      <g><ellipse rx="15" ry="9" fill="none" stroke="#c8733f" strokeWidth="3.6" /><ellipse rx="15" ry="9" fill="none" stroke="#e8955e" strokeWidth="1.2" strokeDasharray="6 14" /></g>
    );
  }
}

const TEST_SET: ItemId[] = ['coin', 'key', 'foil', 'lead', 'eraser', 'spoon', 'stick', 'band'];
const FIX_SET: ItemId[] = ['eraser', 'spoon', 'clip', 'stick', 'band'];
const TLOOP = 'M64 74V40H330V176H64V152';
const GAP = { x0: 168, x1: 232, y: 176 };

/** A tester: a battery, a bulb, and a gap between two crocodile clips. Tap a thing in the tray to put it in the gap:
    if charges can flow through it, the loop is whole and the bulb lights (dimly for pencil lead). `test`: try every
    thing in the tray (done when all are tested). `fix`: the lamp's wire has snapped; pick something to bridge the
    gap (done when it lights; clean if the first pick conducts). */
export function Tester({ mode, onTask }: { mode: 'test' | 'fix'; onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const set = mode === 'fix' ? FIX_SET : TEST_SET;
  const [inGap, setInGap] = useState<ItemId | null>(null);
  const [tested, setTested] = useState<Set<ItemId>>(new Set());
  const [msg, setMsg] = useState('');
  const wrongs = useRef(0), told = useRef(false);
  const path = useRef<SVGPathElement>(null), dots = useRef<(SVGCircleElement | null)[]>([]);
  const flow = inGap ? ITEMS[inGap].flow : 0;
  const live = useRef(0); live.current = flow;

  useEffect(() => {
    const el = path.current; if (!el) return;
    const sB = along(el, 330, 104);
    return runFlow(el, dots.current, () => live.current * 90, (c, s) => {
      const q = el.getPointAtLength(s), gap = q.y > GAP.y - 6 && q.x > GAP.x0 - 2 && q.x < GAP.x1 + 2;
      c.style.opacity = gap ? '0' : '1';
      c.style.fill = chargeFill(live.current > 0, s < sB);
    });
  }, []);

  const put = (it: ItemId) => {
    if (told.current && mode === 'fix') return;
    setInGap(it); sfx.snap();
    const f = ITEMS[it].flow;
    if (f > 0) setTimeout(() => (f >= 1 ? sfx.hum() : sfx.blip()), 120);
    setMsg(f >= 1 ? `${ITEMS[it].name}: the bulb lights! ${ITEMS[it].why}` : f > 0 ? `${ITEMS[it].name}: a dim glow. ${ITEMS[it].why}` : `${ITEMS[it].name}: nothing. ${ITEMS[it].why}`);
    if (mode === 'fix') {
      if (f > 0) { told.current = true; setTimeout(() => { sfx.right(); onTask?.(wrongs.current === 0); }, 900); }
      else { wrongs.current += 1; setTimeout(() => sfx.wrong(), 120); }
      return;
    }
    const next = new Set(tested).add(it); setTested(next);
    if (next.size === set.length && !told.current) { told.current = true; setTimeout(() => onTask?.(true), 900); }
  };

  const slotW = 400 / set.length;
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 262" className={p.svg} role="img"
        aria-label={inGap ? `${ITEMS[inGap].name} in the tester's gap: ${flow >= 1 ? 'the bulb lights' : flow > 0 ? 'the bulb glows dimly' : 'the bulb stays dark'}` : 'A tester: a battery, a bulb and an empty gap between two clips'}>
        <Shades id={id} />
        <GlowDef id={id} />
        <path ref={path} d={TLOOP} className={p.wire} />
        {/* the gap: the wire stops at two crocodile clips */}
        <path d={`M${GAP.x0 - 4} ${GAP.y}H${GAP.x1 + 4}`} stroke="var(--ground)" strokeWidth="10" />
        {Array.from({ length: 24 }, (_, i) => <circle key={i} ref={c => { dots.current[i] = c; }} r="4" className={p.dot} cx="64" cy="74" />)}
        <Croc x={GAP.x0} y={GAP.y} dir={1} />
        <Croc x={GAP.x1} y={GAP.y} dir={-1} />
        {inGap ? (
          <g key={inGap} transform={`translate(200 ${GAP.y}) scale(1.35)`}><g className={p.itemIn}><ItemArt id={inGap} /></g></g>
        ) : (
          <g className={p.gapHint}><circle cx="200" cy={GAP.y} r="22" /><text x="200" y={GAP.y + 40} textAnchor="middle" className={p.tag}>{mode === 'fix' ? 'snapped!' : 'the gap'}</text></g>
        )}
        {inGap && (
          <g key={`t${inGap}`} className={p.badge}>
            <rect x="148" y="128" width="104" height="24" rx="12" className={flow > 0 ? p.okPill : p.noPill} />
            <text x="200" y="144.5" textAnchor="middle" className={p.pillText}>{flow >= 1 ? 'Conductor' : flow > 0 ? 'Poor conductor' : 'Insulator'}</text>
          </g>
        )}
        <Bulb id={id} x={330} y={104} glow={flow} />
        <Cell id={id} x={64} y={152} k={.84} />
        <text x="84" y="84" className={p.sign}>+</text>
        <text x="84" y="150" className={p.sign}>−</text>

        {/* the tray */}
        {set.map((it, i) => {
          const cx = slotW * (i + .5), done = tested.has(it), on = inGap === it, f = ITEMS[it].flow;
          return (
            <g key={it} className={`${p.slot} ${on ? p.slotOn : ''}`} {...press(() => put(it))}
              {...(mode === 'test' ? (set.find(x => !tested.has(x)) === it ? { 'data-hint': '' } : {})
                : set.find(x => ITEMS[x].flow >= 1) === it ? { 'data-hint': '', 'data-hint-late': '' } : {})} aria-label={`Test the ${ITEMS[it].name.toLowerCase()}`} aria-pressed={on}>
              <rect x={cx - slotW / 2 + 3} y="208" width={slotW - 6} height="50" rx="12" />
              <g transform={`translate(${cx} 226)`} opacity={on ? .3 : 1}><ItemArt id={it} /></g>
              <text x={cx} y="252" textAnchor="middle" className={p.slotName}>{ITEMS[it].name.replace('Plastic ', '').replace('Rubber ', '').replace('Pencil ', '')}</text>
              {mode === 'test' && done && (
                <g className={p.badge}><circle cx={cx + slotW / 2 - 9} cy="212" r="8" className={f > 0 ? p.okDot : p.noDot} />
                  <text x={cx + slotW / 2 - 9} y="215.5" textAnchor="middle" className={p.dotMark}>{f > 0 ? '✓' : '✕'}</text></g>
              )}
            </g>
          );
        })}
      </svg>
      <p className={p.testMsg} role="status" aria-live="polite">{msg || (mode === 'fix' ? 'Pick something to bridge the gap' : `Tap a thing to test it · ${tested.size} of ${set.length}`)}</p>
    </div>
  );
}

/** A crocodile clip on the end of a wire at x, y, its jaws pointing `dir` (1 right, −1 left). */
function Croc({ x, y, dir }: { x: number; y: number; dir: 1 | -1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${dir} 1)`}>
      <path d="M-14 -5H-2L10 -9L14 -4L2 0L14 4L10 9L-2 5H-14Z" fill="#c9ced8" stroke="#7d8496" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M2 -6l2 2M6 -7l2 2M2 6l2-2M6 7l2-2" stroke="#7d8496" strokeWidth="1" />
      <rect x="-22" y="-6" width="10" height="12" rx="3" fill="#e5484d" />
    </g>
  );
}

/* ---------------------------------------------------------------- one wire, then two */
const OW_PATH = 'M80 90V50H276V146L292 112H308L324 146V200H80V172';
const BACK = 'M324 146V200H80V172';

/** The myth, tested: one wire from + to the bulb. Try it: nothing, the charges have nowhere to go. Then add the wire
    back to −: the loop is whole, every charge moves at once and the bulb lights. Done when it's lit. */
export function OneWire({ onTask }: { onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const [tried, setTried] = useState(0);
  const [back, setBack] = useState(false);
  const path = useRef<SVGPathElement>(null), dots = useRef<(SVGCircleElement | null)[]>([]);
  const live = useRef(false); live.current = back;
  useEffect(() => {
    const el = path.current; if (!el) return;
    const sEnd = along(el, 276, 146), sB = along(el, 300, 112), L = el.getTotalLength();
    return runFlow(el, dots.current, () => (live.current ? 80 : 0), (c, s) => {
      const inBulb = s > sEnd + 2 && s < along(el, 324, 146) - 2, inBat = s > L - 4;
      c.style.opacity = inBulb || inBat || (!live.current && s > sEnd) ? '0' : '1';
      c.style.fill = chargeFill(live.current, s < sB);
    });
  }, []);
  const tryIt = () => { setTried(t => t + 1); sfx.click(); setTimeout(() => sfx.wrong(), 200); };
  const add = () => {
    if (back) return;
    setBack(true); sfx.snap(); setTimeout(() => { sfx.click(); sfx.hum(); }, 700);
    setTimeout(() => onTask?.(true), reduced() ? 300 : 1500);
  };
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 236" className={p.svg} role="img"
        aria-label={back ? 'A full loop: out of +, through the bulb and back to −. Every charge moves and the bulb lights' : 'One wire from + to the bulb, and nothing back to −: the bulb is dark'}>
        <Shades id={id} />
        <GlowDef id={id} />
        <path ref={path} d={OW_PATH} fill="none" stroke="none" />
        <path d="M80 90V50H276V146" className={p.wire} />
        {back ? <path d={BACK} className={`${p.wire} ${p.drawIn}`} pathLength={1} /> : <path d={BACK} className={p.ghostWire} />}
        {Array.from({ length: 22 }, (_, i) => <circle key={i} ref={c => { dots.current[i] = c; }} r="4" className={p.dot} cx="80" cy="90" />)}
        {/* the bulb on its holder: two screw terminals */}
        <rect x="262" y="140" width="76" height="22" rx="6" fill="var(--chip)" stroke="var(--chip-rim)" strokeWidth="2" />
        <circle cx="276" cy="148" r="5" className={p.contact} /><circle cx="324" cy="148" r="5" className={p.contact} />
        <rect x="290" y="118" width="20" height="22" rx="3" fill="#b3b9c8" />
        <path d="M290 124h20M290 130h20" stroke="#7d8496" strokeWidth="1.4" />
        <Bulb id={id} x={300} y={98} glow={back ? 1 : 0} r={22} />
        <Cell id={id} x={80} y={172} k={.88} />
        <text x="100" y="98" className={p.sign}>+</text>
        <text x="100" y="168" className={p.sign}>−</text>
        {!back && tried > 0 && (
          <g key={tried} className={p.badge}>
            <rect x="120" y="96" width="130" height="26" rx="13" className={p.noPill} />
            <text x="185" y="113.5" textAnchor="middle" className={p.pillText}>No way back to −</text>
          </g>
        )}
      </svg>
      <div className={p.dock}>
        <button type="button" className={p.dockBtn} onClick={tryIt} disabled={back}>
          <DockIcon name="bolt" /><span><b>Try it</b>with one wire</span>
        </button>
        <button type="button" className={`${p.dockBtn} ${tried && !back ? p.dockOn : ''}`} onClick={add} disabled={!tried || back} {...(tried ? { 'data-hint': '' } : {})}>
          <DockIcon name={back ? 'check' : 'back'} /><span><b>{back ? 'Loop closed' : 'Add a wire back'}</b>from the bulb to −</span>
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- gaps in the loop */
const GLOOP = 'M60 88V44H340V196H60V156';
type GapSpot = { x: number; y: number; w: number; h: number; name: string };
const GAP_SPOTS: GapSpot[] = [
  { x: 178, y: 44, w: 44, h: 0, name: 'the gap in the top wire' },
  { x: 250, y: 196, w: 44, h: 0, name: 'the gap in the bottom wire' },
  { x: 340, y: 166, w: 0, h: 30, name: 'the gap under the bulb' },
];

/** A loop with gaps in it: the charges sit still. Tap each gap to close it; nothing moves until the very last one
    closes, and then every charge in the loop starts at once. Done when it's whole. */
export function Gaps({ count, onTask }: { count: number; onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const spots = GAP_SPOTS.slice(0, Math.max(1, Math.min(3, count)));
  const [closed, setClosed] = useState<Set<number>>(new Set());
  const whole = closed.size === spots.length;
  const path = useRef<SVGPathElement>(null), dots = useRef<(SVGCircleElement | null)[]>([]);
  const live = useRef({ whole, closed }); live.current = { whole, closed };
  useEffect(() => {
    const el = path.current; if (!el) return;
    const sB = along(el, 340, 120);
    return runFlow(el, dots.current, () => (live.current.whole ? 90 : 0), (c, s) => {
      const q = el.getPointAtLength(s);
      const inGap = spots.some((g, i) => !live.current.closed.has(i) && Math.abs(q.x - g.x) <= g.w / 2 + 4 && Math.abs(q.y - g.y) <= g.h / 2 + 4);
      c.style.opacity = inGap || (q.x < 62 && q.y > 90 && q.y < 154) ? '0' : '1';
      c.style.fill = chargeFill(live.current.whole, s < sB);
    });
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps
  const close = (i: number) => {
    if (closed.has(i)) return;
    const next = new Set(closed).add(i); setClosed(next); sfx.snap();
    if (next.size === spots.length) { setTimeout(() => { sfx.click(); sfx.hum(); }, 120); setTimeout(() => onTask?.(true), reduced() ? 300 : 1400); }
    else setTimeout(() => sfx.unclick(), 150);
  };
  const left = spots.length - closed.size;
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 236" className={p.svg} role="img"
        aria-label={whole ? 'The loop is whole: every charge moves and the bulb lights' : `The loop has ${left} gap${left > 1 ? 's' : ''}: nothing moves and the bulb is dark`}>
        <Shades id={id} />
        <GlowDef id={id} />
        <defs>
          <mask id={`${id}m`}>
            <rect width="400" height="236" fill="#fff" />
            {spots.map((g, i) => !closed.has(i) && <rect key={i} x={g.x - g.w / 2 - 4} y={g.y - g.h / 2 - 4} width={g.w + 8} height={g.h + 8} fill="#000" />)}
          </mask>
        </defs>
        <path ref={path} d={GLOOP} className={p.wire} mask={`url(#${id}m)`} />
        {Array.from({ length: 28 }, (_, i) => <circle key={i} ref={c => { dots.current[i] = c; }} r="4" className={p.dot} cx="60" cy="88" />)}
        {spots.map((g, i) => closed.has(i) ? (
          <path key={i} d={g.h ? `M${g.x} ${g.y - g.h / 2 - 4}V${g.y + g.h / 2 + 4}` : `M${g.x - g.w / 2 - 4} ${g.y}H${g.x + g.w / 2 + 4}`} className={`${p.wire} ${p.bridgeIn}`} />
        ) : (
          <g key={i} className={p.tappable} {...press(() => close(i))} aria-label={`Close ${g.name}`}>
            <circle cx={g.x} cy={g.y} r="22" fill="transparent" />
            <circle cx={g.x} cy={g.y} r="18" className={p.pulse} />
            {(g.h ? [[g.x, g.y - g.h / 2 - 4], [g.x, g.y + g.h / 2 + 4]] : [[g.x - g.w / 2 - 4, g.y], [g.x + g.w / 2 + 4, g.y]]).map(([x, y], k) => <circle key={k} cx={x} cy={y} r="4.5" className={p.wireEnd} />)}
          </g>
        ))}
        <Bulb id={id} x={340} y={120} glow={whole ? 1 : 0} />
        <Cell id={id} x={60} y={156} k={.74} />
        <text x="78" y="96" className={p.sign}>+</text>
        <text x="78" y="152" className={p.sign}>−</text>
      </svg>
      <p className={p.testMsg} role="status" aria-live="polite">{whole ? 'Loop closed: everything moves at once!' : `${left} gap${left > 1 ? 's' : ''} left: tap ${left > 1 ? 'each' : 'it'} to close it`}</p>
    </div>
  );
}

/* ---------------------------------------------------------------- little pictures for check options */
export const WIRE_PICS = {
  coin: () => <g transform="translate(70 48) scale(2)"><ItemArt id="coin" /></g>,
  eraser: () => <g transform="translate(70 48) scale(2)"><ItemArt id="eraser" /></g>,
  stick: () => <g transform="translate(70 48) scale(2)"><ItemArt id="stick" /></g>,
  wireCore: () => (
    <>
      <defs><linearGradient id="wcCu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a4a1c" /><stop offset=".3" stopColor="#f6b27a" /><stop offset="1" stopColor="#7a3c12" /></linearGradient></defs>
      <path d="M30 30H112V66H30A6 18 0 0 1 30 30Z" fill="var(--tone)" />
      <rect x="30" y="40" width="82" height="16" rx="3" fill="url(#wcCu)" />
      <path d="M30 30H112V40H30Z" fill="var(--tone)" />
      <ellipse cx="30" cy="48" rx="6" ry="18" fill="var(--tone-dk)" /><ellipse cx="30" cy="48" rx="3" ry="8" fill="url(#wcCu)" />
      {[0, 1, 2, 3].map(i => <path key={i} d={`M112 ${43 + i * 3.4}Q122 ${43 + i * 3.4} ${128} ${40 + i * 5}`} stroke="url(#wcCu)" strokeWidth="2.2" fill="none" strokeLinecap="round" />)}
    </>
  ),
  oneWire: () => (
    <MiniLoop wire={false}>
      <path d="M24 36V32Q24 20 36 20H104Q116 20 116 32V39" className={p.miniWire} />
      <path d="M116 57V64Q116 76 104 76H36Q24 76 24 64V62" className={p.miniGhost} />
    </MiniLoop>
  ),
};
