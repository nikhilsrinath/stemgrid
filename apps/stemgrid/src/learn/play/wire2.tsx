'use client';

/* The scenes and pictures of Universe 2, Wire World, lessons 3 and 4 (The short cut, Wires in real life).

   The physics, kept true at a child's level:
   - charges take the easiest path. A bare wire clipped across the bulb is far easier to get through than the bulb's
     thin filament, so nearly all of them race through the wire instead: the bulb goes dark, a huge current flows, the
     wire and the battery get hot and the battery runs flat fast. That's a short circuit
   - real wires: jumper wires end in pins that push into holes, crocodile clips bite onto metal, and the plastic is
     stripped off the end so copper can touch copper. Red is used for + and black for −: a bulb lights either way
     round, but anyone can see at a glance how the circuit goes
   With reduced motion the charges stand still and changes happen at once. */

import { useEffect, useId, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { AA, DockIcon, MiniLoop, Shades, press, reduced, type Task } from './kit';
import { runFlow } from './safety';
import { Bulb, Cell, GlowDef, along, chargeFill } from './wire';
import p from './play.module.css';

/* ---------------------------------------------------------------- the short cut */
const VIA_BULB = 'M70 92V50H340V200H70V168', VIA_SHORT = 'M70 92V50H296V200H70V168', BRANCH = 'M296 50H340V200H296';

/** A bulb in a loop, and a bare wire that can be clipped across it. Clip it on: the charges all take the easy way
    through the bare wire, racing; the bulb goes dark and the wire and the battery heat up. Take it off and the bulb
    lights again. Done once the short cut has been on for a moment and taken off. */
export function Paths({ onTask }: { onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const [on, setOn] = useState(false);
  const [phase, setPhase] = useState<'start' | 'short' | 'done'>('start');
  const [heat, setHeat] = useState(0);
  const main = useRef<SVGPathElement>(null), branch = useRef<SVGPathElement>(null);
  const dots = useRef<(SVGCircleElement | null)[]>([]), still = useRef<(SVGCircleElement | null)[]>([]);
  const live = useRef(false); live.current = on;
  const since = useRef(0);

  useEffect(() => {
    let raf = 0, last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      setHeat(h => { const n = live.current ? Math.min(1, h + dt / 1.8) : Math.max(0, h - dt / 2.4); return Math.abs(n - h) < 1e-4 ? h : n; });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => {
    const el = main.current; if (!el) return;
    const sB = on ? Infinity : along(el, 340, 125), L = el.getTotalLength();
    return runFlow(el, dots.current, () => (live.current ? 380 : 85), (c, s) => {
      c.style.opacity = s > L - 4 ? '0' : '1';
      c.style.fill = live.current ? '#fff1b8' : chargeFill(true, s < sB);
    });
  }, [on]);
  // while the short cut is on, the charges in the bulb's side sit still
  useEffect(() => {
    const el = branch.current; if (!el) return;
    const L = el.getTotalLength();
    still.current.forEach((c, i) => { if (!c) return; const q = el.getPointAtLength(((i + .5) * L) / still.current.length); c.setAttribute('cx', q.x.toFixed(1)); c.setAttribute('cy', q.y.toFixed(1)); });
  }, []);

  const toggle = () => {
    if (phase === 'done') return;
    if (!on) {
      setOn(true); setPhase('short'); since.current = performance.now();
      sfx.snap(); setTimeout(() => sfx.zap(), 80); setTimeout(() => sfx.hum(), 200);
    } else {
      setOn(false); sfx.unclick();
      if (performance.now() - since.current > (reduced() ? 0 : 1200)) { setPhase('done'); setTimeout(() => { sfx.match(); onTask?.(true); }, reduced() ? 300 : 900); }
    }
  };
  const h = reduced() ? (on ? 1 : 0) : heat;
  return (
    <div className={p.scene} style={{ ['--heat' as string]: h.toFixed(3) }}>
      <svg viewBox="0 0 400 250" className={p.svg} role="img"
        aria-label={on ? 'Short cut on: the charges all race through the bare wire, the bulb is dark and the wire is getting hot' : 'A bulb in a loop, lit, with a bare wire that can be clipped across it'}>
        <Shades id={id} />
        <GlowDef id={id} />
        <path ref={main} d={on ? VIA_SHORT : VIA_BULB} fill="none" stroke="none" />
        <path ref={branch} d={BRANCH} fill="none" stroke="none" />
        <path d={VIA_BULB} className={p.wire} />
        {on
          ? <path d="M296 50V200" className={`${p.hotWire} ${p.tappable}`} {...press(toggle)} aria-label="Take the short cut off" />
          : <g className={phase === 'done' ? undefined : p.tappable} {...(phase === 'done' ? {} : press(toggle))} aria-label={phase === 'done' ? undefined : 'Clip the bare wire across the bulb'}>
              <path d="M296 50V200" className={p.ghostWire} /><path d="M296 50V200" stroke="transparent" strokeWidth="24" />
            </g>}
        {on && <g className={p.shimmer} style={{ opacity: h }}>{[90, 125, 160].map((y, i) => <path key={y} d={`M284 ${y}q-6-8 0-16t0-16`} style={{ ['--i' as string]: i }} />)}</g>}
        {[50, 200].map(y => <circle key={y} cx="296" cy={y} r={on ? 6 : 4.5} className={on ? p.clipOn : p.wireEnd} />)}
        {Array.from({ length: 26 }, (_, i) => <circle key={i} ref={c => { dots.current[i] = c; }} r="4" className={p.dot} cx="70" cy="92" />)}
        {Array.from({ length: 8 }, (_, i) => <circle key={`s${i}`} ref={c => { still.current[i] = c; }} r="4" className={p.dot} cx="296" cy="50" style={{ fill: '#8f88b8', opacity: on ? 1 : 0 }} />)}
        <Bulb id={id} x={340} y={125} glow={on ? 0 : 1} />
        <Cell id={id} x={70} y={168} k={.8} />
        <rect x="46" y="88" width="48" height="84" rx="10" className={p.hotGlow} style={{ opacity: h * .5 }} />
        <text x="90" y="100" className={p.sign}>+</text>
        <text x="90" y="164" className={p.sign}>−</text>
        <text x="296" y="226" textAnchor="middle" className={p.tag}>{on ? 'short cut' : 'bare wire'}</text>
        {/* a thermometer */}
        <g transform="translate(380 46)">
          <rect x="-8" y="0" width="16" height="140" rx="8" fill="var(--chip)" stroke="var(--chip-rim)" strokeWidth="2" />
          <rect x="-4" y={(134 - 120 * (.12 + .88 * h)).toFixed(1)} width="8" height={(120 * (.12 + .88 * h)).toFixed(1)} rx="4" className={p.thermo} />
          <circle cx="0" cy="150" r="13" className={p.thermo} />
          {h > .6 && <text x="0" y="-10" textAnchor="middle" className={p.hotText}>HOT!</text>}
        </g>
      </svg>
      <div className={p.dock}>
        <button type="button" className={`${p.dockBtn} ${on ? p.dangerBtn : ''}`} onClick={toggle} disabled={phase === 'done'}>
          <DockIcon name={phase === 'done' ? 'check' : on ? 'hand' : 'bolt'} />
          <span><b>{phase === 'done' ? 'Short cut off' : on ? 'Take it off!' : 'Clip on the short cut'}</b>{phase === 'done' ? 'the bulb shines again' : on ? 'it’s getting hot' : 'across the bulb'}</span>
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- real wires */
type KitId = 'jumper' | 'croc' | 'strip';
const KIT: { id: KitId; name: string; done: string }[] = [
  { id: 'jumper', name: 'Jumper wire', done: 'Its pins push into holes' },
  { id: 'croc', name: 'Crocodile clip', done: 'It bites onto metal' },
  { id: 'strip', name: 'Wire stripper', done: 'Bare copper, ready to join' },
];

/** Three things makers use, each on its own card: tap to see it work. A jumper wire's pins push into a board's
    holes, a crocodile clip opens and bites onto a battery's terminal, and a stripper pulls the plastic off a wire's
    end to bare the copper. Done when all three have been tried. */
export function WireKit({ onTask }: { onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const [tried, setTried] = useState<Set<KitId>>(new Set());
  const go = (k: KitId) => {
    if (tried.has(k)) return;
    const next = new Set(tried).add(k); setTried(next);
    sfx.whoosh(); setTimeout(() => (k === 'croc' ? sfx.snap() : k === 'jumper' ? sfx.click() : sfx.twinkle()), 450);
    if (next.size === KIT.length) setTimeout(() => onTask?.(true), 1100);
  };
  return (
    <div className={p.scene}>
      <div className={p.kitRow}>
        {KIT.map(k => {
          const on = tried.has(k.id);
          return (
            <figure key={k.id} className={`${p.bat} ${p.kitCard} ${on ? p.batDone : ''}`} {...press(() => go(k.id))} {...(KIT.find(x => !tried.has(x.id))?.id === k.id ? { 'data-hint': '' } : {})} aria-label={on ? `${k.name}: ${k.done}` : `Try the ${k.name.toLowerCase()}`}>
              <svg viewBox="0 0 140 120" className={`${p.svg} ${on ? p.kitOn : ''}`}>
                <Shades id={`${id}${k.id}`} />
                <GlowDef id={`${id}${k.id}`} />
                {k.id === 'jumper' && <Jumper />}
                {k.id === 'croc' && <CrocKit id={`${id}${k.id}`} />}
                {k.id === 'strip' && <Strip id={`${id}${k.id}`} />}
              </svg>
              <figcaption><b>{k.name}</b>{on ? k.done : 'Tap to try'}</figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

function Jumper() {
  return (
    <g>
      {/* a strip of breadboard */}
      <rect x="10" y="84" width="120" height="28" rx="5" fill="#f1ede4" stroke="#cfc8b8" strokeWidth="1.5" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={i} x={19 + i * 14} y="94" width="6" height="6" rx="1" className={i === 1 || i === 6 ? p.holeHot : p.hole} />)}
      <g className={p.jumperPins}>
        <path d="M36 70C36 22 104 22 104 70" fill="none" stroke="#e5484d" strokeWidth="5" strokeLinecap="round" />
        {[36, 104].map(x => <g key={x}><rect x={x - 5} y="64" width="10" height="14" rx="2" fill="#26212e" /><rect x={x - 1.4} y="76" width="2.8" height="16" fill="#d6dbe5" /></g>)}
      </g>
    </g>
  );
}

function CrocKit({ id }: { id: string }) {
  return (
    <g>
      {/* a 9 V's snaps to bite onto: just the posts */}
      <rect x="78" y="74" width="54" height="38" rx="5" fill="#2f2c40" />
      <rect x="78" y="88" width="54" height="12" fill="var(--tone)" />
      <rect x="88" y="62" width="12" height="14" rx="2" fill={`url(#${id}st)`} />
      <circle cx="94" cy="60" r="6" fill={`url(#${id}face)`} />
      <text x="114" y="70" className={p.kitSign}>+</text>
      <path d="M8 40H30" stroke="#e5484d" strokeWidth="5" strokeLinecap="round" />
      <g className={p.crocMove}>
        <rect x="26" y="32" width="20" height="16" rx="4" fill="#e5484d" />
        <g className={p.jawTop}><path d="M44 36L78 30L84 38L46 42Z" fill="#c9ced8" stroke="#7d8496" strokeWidth="1.2" strokeLinejoin="round" /><path d="M58 37l2 3M66 36l2 3M74 34l2 3" stroke="#7d8496" /></g>
        <g className={p.jawBot}><path d="M44 46L84 42L78 52L46 50Z" fill="#c9ced8" stroke="#7d8496" strokeWidth="1.2" strokeLinejoin="round" /><path d="M58 45l2-3M66 45l2-3M74 46l2-3" stroke="#7d8496" /></g>
      </g>
    </g>
  );
}

function Strip({ id }: { id: string }) {
  return (
    <g>
      <defs><linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a4a1c" /><stop offset=".35" stopColor="#f6b27a" /><stop offset="1" stopColor="#7a3c12" /></linearGradient></defs>
      {/* the copper, hidden until the coat's end slides off; then its strands twist */}
      <g className={p.strands}>{[-4, -1.5, 1, 3.5].map(y => <path key={y} d={`M84 ${60 + y}H118`} stroke={`url(#${id}c)`} strokeWidth="2.6" strokeLinecap="round" />)}</g>
      <rect x="12" y="52" width="76" height="16" rx="8" fill="#26212e" />
      <rect x="16" y="54" width="68" height="4" rx="2" fill="#fff" opacity=".2" />
      <g className={p.sleeve}><rect x="84" y="52" width="36" height="16" rx="8" fill="#26212e" /></g>
      {/* the stripper's jaws close on the coat and pull */}
      <g className={p.stripper}>
        <path d="M86 28L94 50H104L112 28Z" fill="#ffb31a" stroke="#b36b00" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M86 92L94 70H104L112 92Z" fill="#ffb31a" stroke="#b36b00" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M94 50h10M94 70h10" stroke="#5d6375" strokeWidth="3" />
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------- red for +, black for − */
type Lead = 'red' | 'black';
type Pt = readonly [number, number];
const TERM: Record<'plus' | 'minus', Pt> = { plus: [214, 140], minus: [214, 176] };
const LAMP: Record<Lead, Pt> = { red: [282, 178], black: [318, 178] };
const LOOSE: Record<Lead, Pt> = { red: [244, 226], black: [330, 232] };
const FIL: Pt = [300, 116];                       // the filament, where the charges give up their energy

/** Each lead as a curve from the lamp's screw to its end: hanging loose, or laid round to its terminal. Red goes
    over the top to +, black dips under to −, so the two never cross. */
function leadD(l: Lead, on: boolean) {
  const [ax, ay] = LAMP[l];
  if (!on) {
    const [ex, ey] = LOOSE[l];
    return l === 'red' ? `M${ax} ${ay}C${ax - 6} ${ay + 26} ${ex + 18} ${ey - 20} ${ex} ${ey}` : `M${ax} ${ay}C${ax + 10} ${ay + 28} ${ex + 8} ${ey - 26} ${ex} ${ey}`;
  }
  const [ex, ey] = TERM[l === 'red' ? 'plus' : 'minus'];
  return l === 'red' ? `M${ax} ${ay}C${ax - 26} ${ay} ${ex + 36} ${ey} ${ex} ${ey}` : `M${ax} ${ay}C${ax + 18} ${ay + 52} ${ex + 30} ${ey + 44} ${ex} ${ey}`;
}

/** A 2 × AA battery holder: the moulded black tray, two cells lying head to tail on their springs, and a terminal
    block on its end with a + screw (red ring) and a − screw (black ring). Drawn at x 34 to 232, y 112 to 204. */
function Holder({ id }: { id: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}tray`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b3846" /><stop offset=".5" stopColor="#24222d" /><stop offset="1" stopColor="#141219" /></linearGradient>
        <linearGradient id={`${id}well`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d0c12" /><stop offset="1" stopColor="#25232e" /></linearGradient>
      </defs>
      <ellipse cx="134" cy="206" rx="104" ry="7" fill="#000" opacity=".12" />
      <rect x="34" y="112" width="164" height="92" rx="12" fill={`url(#${id}tray)`} />
      <rect x="34" y="112" width="164" height="4" rx="2" fill="#fff" opacity=".14" />
      {/* the two wells, each with a cell: the top one + to the right, the bottom one + to the left */}
      {[140, 176].map((y, i) => (
        <g key={y}>
          <rect x="44" y={y - 15} width="144" height="30" rx="8" fill={`url(#${id}well)`} />
          <path d={`M${i ? 182 : 50} ${y - 9}l${i ? -4 : 4} 3-${i ? -4 : 4} 3 ${i ? -4 : 4} 3-${i ? -4 : 4} 3 ${i ? -4 : 4} 3`} stroke="#c9ced8" strokeWidth="1.6" fill="none" strokeLinejoin="round" />
          <g transform={i ? `translate(232 ${y}) scale(-1 1)` : `translate(0 ${y})`}><AA id={id} x0={60} len={104} r={12} /></g>
        </g>
      ))}
      {/* the terminal block on the end */}
      <rect x="196" y="120" width="36" height="76" rx="8" fill="#ece6d8" stroke="#bfb6a2" strokeWidth="1.5" />
      <rect x="198" y="122" width="32" height="5" rx="2.5" fill="#fff" opacity=".7" />
      <rect x="196" y="156" width="36" height="4" fill="#bfb6a2" opacity=".6" />
    </g>
  );
}

/** A small lamp on a ceramic holder with a screw terminal each side: the leads start from those. */
function LampHolder({ id, lit }: { id: string; lit: boolean }) {
  return (
    <g>
      <ellipse cx="300" cy="198" rx="48" ry="7" fill="#000" opacity=".12" />
      <path d="M262 196V176a10 10 0 0 1 10-10h56a10 10 0 0 1 10 10v20z" fill="#f4f1ea" stroke="#cfc7b6" strokeWidth="1.6" />
      <rect x="264" y="168" width="72" height="4" rx="2" fill="#fff" opacity=".8" />
      {/* the brass screw base the bulb sits in */}
      <rect x="288" y="138" width="24" height="30" rx="3" fill={`url(#${id}br)`} />
      <path d="M288 145h24M288 152h24M288 159h24" stroke="#8a6418" strokeWidth="1.3" opacity=".7" />
      <Bulb id={id} x={300} y={114} glow={lit ? 1 : 0} r={24} />
      {(['red', 'black'] as const).map(l => (
        <g key={l}>
          <circle cx={LAMP[l][0]} cy={LAMP[l][1]} r="6.5" fill={`url(#${id}face)`} stroke="#8b91a3" strokeWidth="1" />
          <path d={`M${LAMP[l][0] - 3.5} ${LAMP[l][1] - 3.5}l7 7`} stroke="#6b7184" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

/** A lead's end: a ring terminal crimped on, the colour of the wire, tilted the way the lead hangs. */
function LeadEnd({ x, y, l, angle }: { x: number; y: number; l: Lead; angle: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x="-5" y="2" width="10" height="16" rx="3" fill={l === 'red' ? '#d23a3f' : '#24212b'} />
      <rect x="-5" y="2" width="3" height="16" rx="1.5" fill="#fff" opacity=".22" />
      <rect x="-3" y="-4" width="6" height="7" fill="#c9ced8" />
      <circle cx="0" cy="-8" r="6" fill="none" stroke="#c9ced8" strokeWidth="3.4" />
    </g>
  );
}

/** A lamp with a red lead and a black lead hanging from it, and a 2 × AA battery holder with a + and a − terminal.
    Tap a lead's end, then the terminal it goes on (or drag it there): red to +, black to −. A wrong one is refused
    with a reminder (the lamp would light either way, but makers keep the colours). With both on, the charges flow
    out of +, through the lamp and back into −, and it lights. `still` shows it wired already. Clean if there was no
    wrong move. The tap hint points at the next lead and its terminal. */
export function Colours({ still, onTask }: { still: boolean; onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const [held, setHeld] = useState<Lead | null>(null);
  const [on, setOn] = useState<Record<Lead, boolean>>({ red: still, black: still });
  const [bad, setBad] = useState<{ t: 'plus' | 'minus'; n: number } | null>(null);
  const [hint, setHint] = useState('');
  const wrongs = useRef(0);
  const lit = on.red && on.black;
  const path = useRef<SVGPathElement>(null), dots = useRef<(SVGCircleElement | null)[]>([]);
  useEffect(() => {
    const el = path.current; if (!el || !lit) return;
    const sB = along(el, FIL[0], FIL[1]), L = el.getTotalLength();
    return runFlow(el, dots.current, () => 70, (c, s) => {
      const inLamp = s > along(el, LAMP.red[0], LAMP.red[1]) + 3 && s < along(el, LAMP.black[0], LAMP.black[1]) - 3;
      c.style.opacity = s < 6 || s > L - 6 || inLamp ? '0' : '1';
      c.style.fill = chargeFill(true, s < sB);
    });
  }, [lit]);

  const grab = (l: Lead) => { if (on[l] || still) return; sfx.pick(); setHeld(held === l ? null : l); setHint(''); };
  const drop = (t: 'plus' | 'minus') => {
    if (!held || still) { if (!held && !still) { sfx.tap(); setHint('Tap a wire’s loose end first'); } return; }
    const right = (held === 'red') === (t === 'plus');
    if (!right) {
      wrongs.current += 1; sfx.wrong(); setBad(b => ({ t, n: (b?.n ?? 0) + 1 }));
      setHint(held === 'red' ? 'Red is for +. Black goes on −.' : 'Black is for −. Red goes on +.');
      return;
    }
    const next = { ...on, [held]: true }; setOn(next); setHeld(null); setHint(''); sfx.snap(); setTimeout(() => sfx.match(), 90);
    if (next.red && next.black) { setTimeout(() => { sfx.click(); sfx.hum(); }, 250); setTimeout(() => onTask?.(wrongs.current === 0), reduced() ? 300 : 1400); }
  };
  // the charges' way round: out of +, back along red to the lamp, up through the filament, down, along black into −
  const loop = `M${TERM.plus[0]} ${TERM.plus[1]}C${TERM.plus[0] + 36} ${TERM.plus[1]} ${LAMP.red[0] - 26} ${LAMP.red[1]} ${LAMP.red[0]} ${LAMP.red[1]}`
    + `L${FIL[0] - 8} ${FIL[1] + 18}L${FIL[0]} ${FIL[1]}L${FIL[0] + 8} ${FIL[1] + 18}L${LAMP.black[0]} ${LAMP.black[1]}${leadD('black', true).slice(leadD('black', true).indexOf('C'))}`;
  // the next move, for the tap hint: the lead to pick up and where it goes, or where the held one goes
  const next: Lead | null = still || lit ? null : held ?? (on.red ? 'black' : 'red');
  const goes = (l: Lead) => (l === 'red' ? 'plus' : 'minus');

  return (
    <div className={p.scene}>
      <svg viewBox="16 84 360 160" className={p.svg} role="img"
        aria-label={lit ? 'Red lead on +, black lead on −: the lamp is lit' : 'A lamp with a red and a black lead, and a battery holder with + and − terminals'}>
        <Shades id={id} />
        <GlowDef id={id} />
        <Holder id={id} />
        {(['plus', 'minus'] as const).map(t => {
          const [x, y] = TERM[t];
          return (
            <g key={`${t}${bad?.t === t ? bad.n : ''}`} className={`${p.term} ${held && !still ? p.termReady : ''} ${bad?.t === t ? p.termBad : ''}`} {...press(() => drop(t))}
              aria-label={t === 'plus' ? 'The + terminal' : 'The − terminal'}
              {...(next && held && goes(held) === t ? { 'data-hint': '' } : {})} {...(next && !held && goes(next) === t ? { 'data-hint-to': '' } : {})}>
              <circle cx={x} cy={y} r="17" fill="transparent" />
              <circle cx={x} cy={y} r="9" fill={t === 'plus' ? '#e5484d' : '#26212e'} />
              <circle cx={x} cy={y} r="6.5" fill={`url(#${id}face)`} />
              <path d={`M${x - 3.5} ${y}h7${t === 'plus' ? `M${x} ${y - 3.5}v7` : ''}`} stroke="#5d6375" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          );
        })}
        <text x="116" y="222" textAnchor="middle" className={p.tag}>2 × AA = 3 V</text>
        <LampHolder id={id} lit={lit} />
        {lit && <path ref={path} d={loop} fill="none" stroke="none" />}
        {/* the two leads, hanging loose or laid round to their terminals */}
        {(['red', 'black'] as const).map(l => {
          const [ex, ey] = on[l] ? TERM[goes(l)] : LOOSE[l];
          return (
            <g key={l}>
              <path d={leadD(l, on[l])} className={l === 'red' ? p.leadRed : p.leadBlack} />
              <path d={leadD(l, on[l])} className={p.leadShine} />
              {on[l] ? (
                <circle cx={ex} cy={ey} r="6.5" fill="none" stroke="#c9ced8" strokeWidth="3.4" />
              ) : (
                <g className={`${p.tappable} ${held === l ? p.leadHeld : ''}`} {...press(() => grab(l))} aria-label={`The ${l} lead’s loose end`} aria-pressed={held === l}
                  {...(next === l && !held ? { 'data-hint': '' } : {})}>
                  <circle cx={ex} cy={ey} r="22" fill="transparent" />
                  {held === l && <circle cx={ex} cy={ey - 4} r="16" className={p.pulse} />}
                  <LeadEnd x={ex} y={ey - 2} l={l} angle={l === 'red' ? 210 : 160} />
                </g>
              )}
            </g>
          );
        })}
        {lit && Array.from({ length: 22 }, (_, i) => <circle key={i} ref={c => { dots.current[i] = c; }} r="3.6" className={p.dot} cx={TERM.plus[0]} cy={TERM.plus[1]} />)}
      </svg>
      {!still && <p className={p.hintText} role="status" aria-live="polite">{hint}</p>}
    </div>
  );
}

/* ---------------------------------------------------------------- little pictures for check options */
/** The check pictures: a small 2 × AA holder with its + and − screws, a lamp, and its two leads, red on + or on −. */
const redBlack = (redOnPlus: boolean) => (
  <>
    <rect x="10" y="38" width="62" height="40" rx="7" fill="#24222d" />
    {[48, 66].map((y, i) => (
      <g key={y}>
        <rect x="14" y={y - 6} width="44" height="12" rx="4" fill="#0f0e14" />
        <rect x={i ? 20 : 16} y={y - 4.5} width="34" height="9" rx="3" fill="#26357d" />
        <rect x={i ? 20 : 44} y={y - 4.5} width="10" height="9" rx={i ? 3 : 0} fill="var(--tone)" />
        <rect x={i ? 20 : 16} y={y - 4.5} width="34" height="9" rx="3" fill="url(#miniSheen)" opacity=".6" />
      </g>
    ))}
    <rect x="58" y="40" width="16" height="36" rx="4" fill="#ece6d8" stroke="#bfb6a2" />
    <circle cx="66" cy="48" r="4.5" fill="#e5484d" /><circle cx="66" cy="48" r="2.6" fill="#d6dbe5" />
    <circle cx="66" cy="68" r="4.5" fill="#26212e" /><circle cx="66" cy="68" r="2.6" fill="#d6dbe5" />
    <text x="66" y="35" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="800">+</text>
    <text x="66" y="89" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="800">−</text>
    <path d="M66 48C84 48 96 62 106 62" fill="none" stroke={redOnPlus ? '#e5484d' : '#26212e'} strokeWidth="3.6" strokeLinecap="round" />
    <path d="M66 68C80 84 112 86 122 62" fill="none" stroke={redOnPlus ? '#26212e' : '#e5484d'} strokeWidth="3.6" strokeLinecap="round" />
    <rect x="100" y="56" width="28" height="12" rx="4" fill="#f4f1ea" stroke="#cfc7b6" />
    <rect x="109" y="44" width="10" height="12" rx="1.5" fill="#d9b04a" />
    <circle cx="114" cy="34" r="17" fill="url(#miniGlow)" />
    <circle cx="114" cy="34" r="10" className={p.miniBulbOn} />
  </>
);
export const WIRE2_PICS = {
  shortBulb: () => (
    <MiniLoop gold={i => i !== 5 && i !== 6}>
      <path d="M100 20V76" className={p.miniHot} />
      <g className={p.miniShimmer}><path d="M92 54q-3-5 0-10t0-10" /><path d="M108 58q-3-5 0-10t0-10" /></g>
    </MiniLoop>
  ),
  redPlus: () => redBlack(true),
  redMinus: () => redBlack(false),
};
