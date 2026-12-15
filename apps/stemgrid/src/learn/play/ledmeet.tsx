'use client';

/* LED Land lesson 1, Meet the LED, redone at its simplest (owner's request, 16 Dec 2026: the first version asked too
   much, five parts, the name Light Emitting Diode, the symbol, drag-the-tags). Each scene teaches one idea and asks
   for one tap at most:
   - ledWake: one LED and a coin cell. Tap the cell, it slides between the legs and the LED lights: an LED is a light
   - ledLegs: told. The long leg lights up and gets its +, then the short leg its −
   - ledPlug: the task. The LED hangs over a battery box the wrong way round; tap it to turn it, it drops in (long leg
     to +) and lights
   - coolTouch: an old bulb and an LED, both lit. Tap each to touch it: the bulb is hot, the LED stays cool

   The physics, kept true at a child's level: an LED needs a battery to light; its long leg is + and its short leg −,
   and it lights only with the long leg on +; a 3 V coin cell lights a red LED safely with no resistor (its insides
   only let a small flow out); an old bulb turns most of its power into heat, an LED mostly into light. */

import { useEffect, useId, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { press, reduced, type Task } from './kit';
import { LedArt, LedDefs } from './led';
import p from './play.module.css';
import l from './led.module.css';
import m from './ledmeet.module.css';

const later = (fn: () => void, ms: number) => setTimeout(fn, reduced() ? 0 : ms);

/** A 3 V coin cell seen face on: a steel disc with its + face towards us. */
function Coin({ r = 34 }: { r?: number }) {
  return (
    <g className={m.coin}>
      <circle r={r} className={m.coinEdge} />
      <circle r={r - 4} className={m.coinFace} />
      <path d={`M${-r * .55} ${-r * .5}A${r * .75} ${r * .75} 0 0 1 ${r * .35} ${-r * .68}`} className={m.coinGlint} />
      <text y={-r * .08} textAnchor="middle" className={m.coinPlus}>+</text>
      <text y={r * .45} textAnchor="middle" className={m.coinV}>3 V</text>
    </g>
  );
}

/* ---------------------------------------------------------------- 1. wake the LED */
/** One dark LED and a coin cell beside it. Tap the cell: it slides up between the legs and the LED lights. */
export function LedWake({ onTask }: { onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const [placed, setPlaced] = useState(false);
  const [lit, setLit] = useState(false);
  const paid = useRef(false);
  const go = () => {
    if (placed) return;
    sfx.whoosh(); setPlaced(true);
    later(() => { sfx.snap(); setLit(true); setTimeout(() => sfx.twinkle(), 150); }, 750);
    later(() => { if (!paid.current) { paid.current = true; onTask?.(true); } }, 1700);
  };
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 270" className={`${p.svg} ${m.big}`} role="img"
        aria-label={lit ? 'The LED glows on the battery' : 'A dark LED, and a battery to tap'}>
        <LedDefs id={id} />
        <ellipse cx="200" cy="258" rx="70" ry="6" className={p.ground} />
        <g transform="translate(200 128) scale(1.45)">
          <g className={lit ? m.bob : ''}><LedArt id={id} glow={lit ? 1 : 0} legs={[78, 64]} rays={lit} /></g>
        </g>
        {/* the cell: off to the side, then slid in between the legs: the short leg (−) behind it, the long leg (+)
            in front, on its + face */}
        <g className={`${m.slide} ${placed ? m.slideIn : ''}`} style={{ ['--x' as string]: placed ? '200px' : '318px', ['--y' as string]: placed ? '226px' : '200px' }}>
          <g className={placed ? '' : m.tapMe} {...(placed ? {} : { ...press(go), 'data-hint': '', 'aria-label': 'Tap the battery' })}>
            {!placed && <circle r="46" className={m.ring} />}
            <Coin r={placed ? 30 : 38} />
          </g>
        </g>
        {placed && <g className={m.frontLeg}><path d={`M${200 - 9 * 1.45} ${128 + 6}V${128 + 78 * 1.45}`} className={l.legEdge} /><path d={`M${200 - 9 * 1.45} ${128 + 6}V${128 + 78 * 1.45}`} className={l.legFace} /></g>}
      </svg>
      <div className={p.caption} aria-live="polite">
        <p className={p.factHint}>{lit ? 'An LED is a tiny light.' : 'Tap the battery'}</p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. two legs */
/** A big lit LED. Beat 0: both legs. Beat 1: the long leg lights up in red with a big +. Beat 2: the short leg in blue
    with a big −. */
export function LedLegs({ beat }: { beat: number }) {
  const id = useId().replace(/:/g, '');
  const stage = Math.min(beat, 2);
  useEffect(() => { if (stage > 0) sfx.pick(); }, [stage]);
  // the LED at (200, 100), scale 1.45: the long leg at x 187, down to y 100 + 100 × 1.45; the short one at x 213
  const S = 1.45, Y = 100, L = 100, SH = 72;
  const longEnd = Y + L * S, shortEnd = Y + SH * S;
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 260" className={`${p.svg} ${m.big}`} data-stage={stage} role="img"
        aria-label={['An LED with two legs', 'The long leg is plus', 'The short leg is minus'][stage]}>
        <LedDefs id={id} />
        <g transform={`translate(200 ${Y}) scale(${S})`}><LedArt id={id} glow={.7} legs={[L, SH]} /></g>
        {/* the long leg: + */}
        <g className={`${m.legMark} ${m.plusMark} ${stage >= 1 ? m.markOn : ''} ${stage === 2 ? m.markRest : ''}`}>
          <path d={`M${200 - 9 * S} ${Y + 8}V${longEnd}`} className={m.legGlow} />
          <path d={`M${168} ${Y + 14}V${longEnd}`} className={m.ruler} />
          <path d={`M${162} ${Y + 14}H174M162 ${longEnd}H174`} className={m.ruler} />
          <g transform={`translate(112 ${(Y + longEnd) / 2 + 10})`}>
            <circle r="30" className={m.badge} />
            <text y="13" textAnchor="middle" className={m.badgeSign}>+</text>
            <text y="52" textAnchor="middle" className={m.badgeTxt}>long leg</text>
          </g>
        </g>
        {/* the short leg: − */}
        <g className={`${m.legMark} ${m.minusMark} ${stage >= 2 ? m.markOn : ''}`}>
          <path d={`M${200 + 9 * S} ${Y + 8}V${shortEnd}`} className={m.legGlow} />
          <path d={`M${232} ${Y + 14}V${shortEnd}`} className={m.ruler} />
          <path d={`M${226} ${Y + 14}H238M226 ${shortEnd}H238`} className={m.ruler} />
          <g transform={`translate(288 ${(Y + shortEnd) / 2 + 10})`}>
            <circle r="30" className={m.badge} />
            <text y="12" textAnchor="middle" className={m.badgeSign}>−</text>
            <text y="52" textAnchor="middle" className={m.badgeTxt}>short leg</text>
          </g>
        </g>
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. plug it in (the task) */
/** A battery box with a + hole and a − hole; the LED hangs over it the wrong way round (long leg over −). Tap the LED
    to turn it round; once its long leg is over +, it drops in and lights. */
export function LedPlug({ onTask }: { onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const [flip, setFlip] = useState(true);            // true: long leg on the right, over −
  const [down, setDown] = useState(false);
  const [lit, setLit] = useState(false);
  const [nope, setNope] = useState(0);
  const paid = useRef(false);
  const task = useRef(onTask); task.current = onTask;
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const turn = () => {
    if (down || paid.current) return;
    sfx.turn(); setNope(n => n + 1);
    const next = !flip; setFlip(next);
    if (next) return;
    // the long leg is over + now: in it goes, and it lights
    paid.current = true;
    timers.current.push(
      later(() => { sfx.snap(); setDown(true); }, 650),
      later(() => { setLit(true); sfx.hum(); }, 1200),
      later(() => { sfx.twinkle(); task.current?.(true); }, 1900),
    );
  };
  const S = 1.2, HOLE = 31 * S;                         // splayed legs end 31 units either side of the middle
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 270" className={`${p.svg} ${m.big}`} role="img"
        aria-label={lit ? 'The LED sits in the battery box, long leg in +, and it glows' : flip ? 'The LED hangs over the battery box with its long leg over the minus hole' : 'The long leg is over the plus hole'}>
        <LedDefs id={id} />
        {/* the LED: it turns about its middle, then drops into the holes */}
        <g className={m.drop} style={{ transform: `translate(200px, ${down ? 150 : 84}px)` }}>
          <g className={m.turner} style={{ transform: `scale(${flip ? -S : S}, ${S})` }}>
            <LedArt id={id} glow={lit ? 1 : 0} legs={[88, 56]} shape="splay" rays={lit} />
            {!paid.current && <rect x="-46" y="-72" width="92" height="160" rx="20" className={m.hit} {...press(turn)} data-hint="" aria-label="Turn the LED round" />}
          </g>
        </g>
        {/* the battery box, in front, so the legs go into its holes */}
        <g className={m.box}>
          <rect x="112" y="210" width="176" height="52" rx="12" className={m.boxBody} />
          <rect x="112" y="210" width="176" height="14" rx="7" className={m.boxTop} />
          <text x="200" y="252" textAnchor="middle" className={m.boxV}>3 V</text>
          <g className={`${m.hole} ${m.holePlus} ${!down && flip ? m.wantPlus : ''}`}>
            <rect x={200 - HOLE - 9} y="206" width="18" height="10" rx="3" />
            <text x={200 - HOLE - 26} y="204" textAnchor="middle">+</text>
          </g>
          <g className={`${m.hole} ${m.holeMinus}`}>
            <rect x={200 + HOLE - 9} y="206" width="18" height="10" rx="3" />
            <text x={200 + HOLE + 26} y="204" textAnchor="middle">−</text>
          </g>
        </g>
      </svg>
      <div className={p.caption} aria-live="polite">
        <p key={`${flip}${lit}`} className={p.factHint}>
          {lit ? 'Long leg in +. It glows!' : flip ? (nope ? 'Turn it again!' : 'Tap the LED to turn it') : 'Long leg over +. In it goes!'}
        </p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. hot or cool? */
type Lamp = 'bulb' | 'led';
/** An old bulb and an LED, both shining. Tap each to touch it: the bulb's thermometer shoots up and heat comes off it
    ("Hot!"), the LED's stays low ("Cool!"). Done when both have been touched. */
export function CoolTouch({ onTask }: { onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const [felt, setFelt] = useState<Lamp[]>([]);
  const paid = useRef(false);
  const touch = (k: Lamp) => {
    if (felt.includes(k)) return;
    if (k === 'bulb') sfx.flame(); else sfx.twinkle();
    const next = [...felt, k]; setFelt(next);
    if (next.length === 2 && !paid.current) { paid.current = true; later(() => onTask?.(true), 1400); }
  };
  const nextUp: Lamp | undefined = (['bulb', 'led'] as const).find(k => !felt.includes(k));
  const hot = felt.includes('bulb'), cool = felt.includes('led');
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 260" className={`${p.svg} ${m.big}`} role="img"
        aria-label={`An old bulb and an LED, both shining.${hot ? ' The old bulb is hot.' : ''}${cool ? ' The LED is cool.' : ''}`}>
        <LedDefs id={id} />
        <defs>
          <radialGradient id={`${id}warm`}><stop offset=".15" stopColor="#fff6cc" stopOpacity=".95" /><stop offset=".5" stopColor="#ffc24a" stopOpacity=".45" /><stop offset="1" stopColor="#ff9a1c" stopOpacity="0" /></radialGradient>
          <linearGradient id={`${id}screw`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6d7386" /><stop offset=".35" stopColor="#e6e9f0" /><stop offset="1" stopColor="#6d7386" /></linearGradient>
        </defs>
        <text x="110" y="212" textAnchor="middle" className={m.name}>Old bulb</text>
        <text x="290" y="212" textAnchor="middle" className={m.name}>LED</text>

        {/* the old bulb */}
        <g className={`${m.lamp} ${hot ? m.shake : ''}`} {...press(() => touch('bulb'))} {...(nextUp === 'bulb' ? { 'data-hint': '' } : {})} aria-label="Touch the old bulb">
          <OldBulb id={id} x={110} y={0} scale={1.25} hot={hot} />
          <rect x="50" y="20" width="120" height="184" rx="20" className={m.hitBox} />
        </g>
        {/* the LED */}
        <g className={m.lamp} {...press(() => touch('led'))} {...(nextUp === 'led' ? { 'data-hint': '' } : {})} aria-label="Touch the LED">
          <g transform="translate(290 132) scale(1.25)"><LedArt id={id} glow={1} legs={[44, 36]} /></g>
          {cool && [0, 1, 2, 3].map(i => <path key={i} d="M0 -6V6M-6 0H6M-4 -4L4 4M-4 4L4 -4" className={m.flake} style={{ transform: `translate(${[252, 330, 260, 322][i]}px, ${[70, 84, 150, 140][i]}px)`, ['--i' as string]: i }} />)}
          <rect x="230" y="20" width="120" height="184" rx="20" className={m.hitBox} />
        </g>

        {/* what each one feels like */}
        {[{ k: 'bulb' as const, x: 110, on: hot }, { k: 'led' as const, x: 290, on: cool }].map(t => (
          <g key={t.k} className={`${m.feel} ${t.on ? m.feelOn : ''} ${t.k === 'bulb' ? m.hotFeel : m.coolFeel}`}>
            <rect x={t.x - 52} y="224" width="104" height="32" rx="16" />
            <text x={t.x} y="246" textAnchor="middle">{t.on ? (t.k === 'bulb' ? 'Hot! Ouch!' : 'Cool!') : 'Tap to touch'}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/** An old glass bulb on its screw base, the middle of its glass at (x, y + 84) before scaling; `hot` sends heat up. */
function OldBulb({ id, x, y, scale = 1, hot = false }: { id: string; x: number; y: number; scale?: number; hot?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(-105 0)`} className={m.bulb}>
      <circle cx="105" cy="84" r="62" fill={`url(#${id}warm)`} className={m.warm} />
      <path d="M91 114C68 101 71 50 105 50C139 50 142 101 119 114L117 124H93Z" className={m.glass} />
      <path d="M97 114V98L101 90L105 98L109 90L113 98V114" className={m.filament} />
      <path d="M84 70C86 60 93 55 100 54" className={m.glint} />
      {[124, 130, 136].map(yy => <rect key={yy} x="92" y={yy} width="26" height="5" rx="2" fill={`url(#${id}screw)`} />)}
      <path d="M98 142H112L109 148H101Z" fill="#3a3f52" />
      {hot && [0, 1, 2].map(i => <path key={i} d={`M${88 + i * 17} 44q-6 -7 0 -14q6 -7 0 -14`} className={m.heat} style={{ ['--i' as string]: i }} />)}
    </g>
  );
}

/* ---------------------------------------------------------------- pictures for check options (140 × 96) */
export const LEDMEET_PICS = {
  oldBulb: () => (
    <g>
      <defs>
        <radialGradient id="obWarm"><stop offset=".15" stopColor="#fff6cc" stopOpacity=".95" /><stop offset=".5" stopColor="#ffc24a" stopOpacity=".45" /><stop offset="1" stopColor="#ff9a1c" stopOpacity="0" /></radialGradient>
        <linearGradient id="obScrew" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6d7386" /><stop offset=".35" stopColor="#e6e9f0" /><stop offset="1" stopColor="#6d7386" /></linearGradient>
      </defs>
      <g transform="translate(70 -6) scale(.66) translate(-105 0)" className={m.bulb}>
        <circle cx="105" cy="84" r="58" fill="url(#obWarm)" className={m.warm} />
        <path d="M91 114C68 101 71 50 105 50C139 50 142 101 119 114L117 124H93Z" className={m.glass} />
        <path d="M97 114V98L101 90L105 98L109 90L113 98V114" className={m.filament} />
        {[124, 130, 136].map(yy => <rect key={yy} x="92" y={yy} width="26" height="5" rx="2" fill="url(#obScrew)" />)}
        {[0, 1, 2].map(i => <path key={i} d={`M${88 + i * 17} 44q-6 -7 0 -14q6 -7 0 -14`} className={m.heat} style={{ ['--i' as string]: i }} />)}
      </g>
    </g>
  ),
};
