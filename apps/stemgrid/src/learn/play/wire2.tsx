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
import { MiniLoop, Shades, press, reduced, type Task } from './kit';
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
          <span className={p.dockIcon} aria-hidden="true">{phase === 'done' ? '✓' : on ? '✋' : '⚡'}</span>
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
            <figure key={k.id} className={`${p.bat} ${p.kitCard} ${on ? p.batDone : ''}`} {...press(() => go(k.id))} aria-label={on ? `${k.name}: ${k.done}` : `Try the ${k.name.toLowerCase()}`}>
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
const TERM = { plus: [84, 114], minus: [140, 114] } as const;
const LAMP = { red: [282, 150], black: [334, 150] } as const;
const LOOSE: Record<Lead, [number, number]> = { red: [190, 214], black: [236, 226] };

/** A lamp with a red wire and a black wire hanging from it, and a battery box with a + and a − terminal. Tap a
    wire's end, then the terminal it goes on: red to +, black to −. A wrong one is refused with a reminder (the lamp
    would light either way, but makers keep the colours). With both on, the charges flow and the lamp lights. `still`
    shows it wired already. Clean if there was no wrong move. */
export function Colours({ still, onTask }: { still: boolean; onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const [held, setHeld] = useState<Lead | null>(null);
  const [on, setOn] = useState<Record<Lead, boolean>>({ red: still, black: still });
  const [bad, setBad] = useState<{ t: 'plus' | 'minus'; n: number } | null>(null);
  const [hint, setHint] = useState('');
  const wrongs = useRef(0);
  const lit = on.red && on.black;
  const path = useRef<SVGPathElement>(null), dots = useRef<(SVGCircleElement | null)[]>([]);
  const live = useRef(lit); live.current = lit;
  useEffect(() => {
    const el = path.current; if (!el || !lit) return;
    const sB = along(el, 308, 104), L = el.getTotalLength();
    return runFlow(el, dots.current, () => 80, (c, s) => { c.style.opacity = s < 4 || s > L - 4 ? '0' : '1'; c.style.fill = chargeFill(true, s < sB); });
  }, [lit]);

  const wire = (l: Lead) => {
    const [ax, ay] = LAMP[l], [ex, ey] = on[l] ? TERM[l === 'red' ? 'plus' : 'minus'] : LOOSE[l];
    return `M${ax} ${ay}C${ax} ${ay + 70} ${ex + (on[l] ? 0 : 30)} ${ey + (on[l] ? -60 : 30)} ${ex} ${ey}`;
  };
  const grab = (l: Lead) => { if (on[l] || still) return; sfx.pick(); setHeld(held === l ? null : l); setHint(''); };
  const drop = (t: 'plus' | 'minus') => {
    if (!held || still) { if (!held && !still) setHint('Tap a wire’s loose end first'); return; }
    const right = (held === 'red') === (t === 'plus');
    if (!right) {
      wrongs.current += 1; sfx.wrong(); setBad(b => ({ t, n: (b?.n ?? 0) + 1 }));
      setHint(held === 'red' ? 'Red is for +. Black goes on −.' : 'Black is for −. Red goes on +.');
      return;
    }
    const next = { ...on, [held]: true }; setOn(next); setHeld(null); setHint(''); sfx.snap();
    if (next.red && next.black) { setTimeout(() => { sfx.click(); sfx.hum(); }, 200); setTimeout(() => onTask?.(wrongs.current === 0), reduced() ? 300 : 1400); }
  };
  // the charges' way round: out of +, along red, through the lamp, back along black into −
  const loop = `${wire('red').replace(/^M(\S+) (\S+)C(\S+) (\S+) (\S+) (\S+) (\S+) (\S+)$/, 'M$7 $8C$5 $6 $3 $4 $1 $2')}L300 104H316L${LAMP.black[0]} ${LAMP.black[1]}${wire('black').replace(/^M\S+ \S+/, '')}`;

  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={p.svg} role="img"
        aria-label={lit ? 'Red wire on +, black wire on −: the lamp is lit' : 'A lamp with a red and a black wire, and a battery box with + and − terminals'}>
        <Shades id={id} />
        <GlowDef id={id} />
        {lit && <path ref={path} d={loop} fill="none" stroke="none" />}
        {/* the battery box: two AAs side by side under a lid, and its terminals */}
        <rect x="56" y="120" width="112" height="70" rx="10" fill="#2f2c40" />
        <rect x="56" y="120" width="112" height="18" rx="8" fill="var(--tone)" />
        <text x="112" y="172" textAnchor="middle" className={p.boxText}>3 V</text>
        {(['plus', 'minus'] as const).map(t => {
          const [x, y] = TERM[t];
          return (
            <g key={`${t}${bad?.t === t ? bad.n : ''}`} className={`${p.term} ${held && !still ? p.termReady : ''} ${bad?.t === t ? p.termBad : ''}`} {...press(() => drop(t))} aria-label={t === 'plus' ? 'The + terminal' : 'The − terminal'}>
              <circle cx={x} cy={y} r="18" fill="transparent" />
              <rect x={x - 7} y={y - 2} width="14" height="10" rx="2" fill={`url(#${id}st)`} />
              <circle cx={x} cy={y - 2} r="7" fill={`url(#${id}face)`} />
              <circle cx={x} cy={y - 2} r="7" fill="none" stroke={t === 'plus' ? '#e5484d' : '#26212e'} strokeWidth="2.6" />
              <text x={x} y={y - 18} textAnchor="middle" className={p.endSign}>{t === 'plus' ? '+' : '−'}</text>
            </g>
          );
        })}
        {/* the lamp on its holder */}
        <rect x="268" y="142" width="80" height="20" rx="6" fill="var(--chip)" stroke="var(--chip-rim)" strokeWidth="2" />
        <rect x="298" y="122" width="20" height="20" rx="3" fill="#b3b9c8" />
        <Bulb id={id} x={308} y={102} glow={lit ? 1 : 0} r={22} />
        {/* the two wires, hanging loose or on their terminals */}
        {(['red', 'black'] as const).map(l => {
          const [ex, ey] = on[l] ? TERM[l === 'red' ? 'plus' : 'minus'] : LOOSE[l];
          return (
            <g key={l}>
              <path d={wire(l)} className={l === 'red' ? p.leadRed : p.leadBlack} />
              {!on[l] && (
                <g className={`${p.tappable} ${held === l ? p.leadHeld : ''}`} {...press(() => grab(l))} aria-label={`The ${l} wire’s loose end`} aria-pressed={held === l}>
                  <circle cx={ex} cy={ey} r="20" fill="transparent" />
                  {held === l && <circle cx={ex} cy={ey} r="14" className={p.pulse} />}
                  <g transform={`translate(${ex} ${ey}) rotate(-70)`}><rect x="-6" y="-14" width="12" height="16" rx="3" fill={l === 'red' ? '#e5484d' : '#26212e'} /><path d="M-4 -14L-8 -24M4 -14L8 -24" stroke="#c9ced8" strokeWidth="3" strokeLinecap="round" /></g>
                </g>
              )}
            </g>
          );
        })}
        {lit && Array.from({ length: 20 }, (_, i) => <circle key={i} ref={c => { dots.current[i] = c; }} r="3.8" className={p.dot} cx="84" cy="114" />)}
      </svg>
      {!still && <p className={p.hintText} role="status" aria-live="polite">{hint}</p>}
    </div>
  );
}

/* ---------------------------------------------------------------- little pictures for check options */
const redBlack = (redOnPlus: boolean) => (
  <>
    <rect x="18" y="44" width="48" height="34" rx="6" fill="#2f2c40" />
    <rect x="18" y="44" width="48" height="9" rx="4" fill="var(--tone)" />
    <text x="30" y="38" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="800">+</text>
    <text x="54" y="38" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="800">−</text>
    <path d={`M30 44C30 14 106 14 106 40`} fill="none" stroke={redOnPlus ? '#e5484d' : '#26212e'} strokeWidth="4" strokeLinecap="round" />
    <path d={`M54 44C54 76 126 80 120 52`} fill="none" stroke={redOnPlus ? '#26212e' : '#e5484d'} strokeWidth="4" strokeLinecap="round" />
    <circle cx="113" cy="42" r="12" fill="url(#miniGlow)" />
    <circle cx="113" cy="42" r="8" className={p.miniBulbOn} />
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
