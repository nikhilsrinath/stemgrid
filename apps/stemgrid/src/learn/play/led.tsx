'use client';

/* The scenes and pictures of Universe 3, LED Land, lesson 1 (Meet the LED): the told scenes (the neon city, the LED's
   name, its symbol) and the LED up close. The comparison, the hunt and the two tasks are in led2.tsx.

   The physics, kept true at a child's level:
   - LED stands for Light Emitting Diode. Emitting means giving out; a diode is a one-way door for charges: they flow
     through it from its + leg (the anode) to its − leg (the cathode), never back
   - the light comes from a tiny chip of crystal (the die), held in a little reflector cup on the cathode's post (the
     anvil); a hair-thin bond wire joins it to the anode's post. The plastic dome protects it and shapes the light
   - the long leg is + and the short leg −; the rim has a flat edge on the − side
   - the symbol is a triangle (an arrow, pointing the way charges can flow) against a bar, with two little arrows for
     the light coming out; without those arrows it is a plain diode
   Told scenes get `beat` (0 at the start, one more per Continue) and play one stage per beat. With reduced motion the
   loops stand still and each beat shows its end state. */

import { useEffect, useId, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { PartSteps, press, type Task } from './kit';
import type { Answer } from './scenes';
import p from './play.module.css';
import l from './led.module.css';

/* ---------------------------------------------------------------- the LED itself */
/** Gradients for an LED drawn with LedArt (same id): the dome's sheen, the light's halo and the chip's hot core. */
export function LedDefs({ id, c = 'var(--tone)' }: { id: string; c?: string }) {
  return (
    <defs>
      <linearGradient id={`${id}dome`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity=".28" />
        <stop offset=".22" stopColor="#fff" stopOpacity=".5" />
        <stop offset=".36" stopColor="#fff" stopOpacity=".08" />
        <stop offset=".78" stopColor="#000" stopOpacity=".05" />
        <stop offset="1" stopColor="#000" stopOpacity=".35" />
      </linearGradient>
      <radialGradient id={`${id}halo`}>
        <stop offset="0" stopColor="#fff" stopOpacity=".9" />
        <stop offset=".18" stopColor={c} stopOpacity=".75" />
        <stop offset="1" stopColor={c} stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}core`}>
        <stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#fff" stopOpacity=".7" />
        <stop offset="1" stopColor={c} stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

export type LegShape = 'straight' | 'splay';
/** A 5 mm LED standing up, drawn round its rim: the dome rises to y −65, the legs come out at y 4. The long leg (+,
    the anode) is on the left at x −9, the short one (−, the cathode) on the right at x 9, and the rim's flat edge is on
    the right. `glow` 0 (off) to 1 (full). `see` shows the inside clearly (the dome turns almost clear). `legs` are the
    two legs' lengths; `splay` bends them apart, as they are when the LED sits in a board. Colour from --led (default
    the universe's). Mirror it with a transform to put the long leg on the right. */
export function LedArt({ id, glow = 0, see = false, legs = [96, 78], shape = 'straight', rays = false, clear = false }: {
  id: string; glow?: number; see?: boolean; legs?: [number, number]; shape?: LegShape; rays?: boolean; clear?: boolean;
}) {
  const leg = (x: number, len: number, side: number) => shape === 'splay'
    ? `M${x} 4V22L${x + side * 22} 44V${len}` : `M${x} 4V${len}`;
  const dome = 'M-21 -4V-44A21 21 0 0 1 21 -44V-4Z';
  return (
    <g className={l.led} style={{ ['--glow' as string]: glow }}>
      <circle cx="0" cy="-40" r="78" fill={`url(#${id}halo)`} className={l.halo} />
      {rays && <g className={l.rays}>{Array.from({ length: 10 }, (_, i) => {
        const a = (-90 + (i - 4.5) * 20) * Math.PI / 180;
        return <path key={i} d={`M${Math.cos(a) * 34} ${-40 + Math.sin(a) * 34}L${Math.cos(a) * 64} ${-40 + Math.sin(a) * 64}`} style={{ ['--i' as string]: i }} />;
      })}</g>}
      {/* the legs: the long one is + */}
      {[leg(-9, legs[0], -1), leg(9, legs[1], 1)].map((d, i) => (
        <g key={i} className={l.leg}><path d={d} className={l.legEdge} /><path d={d} className={l.legFace} /></g>
      ))}
      {/* inside: the anode's thin post, the cathode's anvil with its reflector cup, the chip and the bond wire */}
      <g className={`${l.inner} ${see ? l.innerSee : ''}`}>
        <path d="M-11 -4V-25H-6V-4Z" className={l.metal} />
        <path d="M6 -4V-17H3L5 -27H19L21 -17H13V-4Z" className={l.metal} />
        <path d="M-8.5 -25Q-2 -40 11 -31" className={l.bond} />
        <rect x="8.5" y="-31" width="5" height="4" rx=".6" className={l.chip} />
        <circle cx="11" cy="-29" r="9" fill={`url(#${id}core)`} className={l.chipGlow} />
      </g>
      {/* the dome and its rim (flat on the − side) */}
      <path d={dome} className={`${l.dome} ${see ? l.domeSee : ''} ${clear ? l.domeClear : ''}`} />
      <path d={dome} fill={`url(#${id}dome)`} className={l.sheen} />
      <path d="M-25 -4H21V4H-25A3 3 0 0 1 -28 1V-1A3 3 0 0 1 -25 -4Z" className={`${l.rim} ${clear ? l.domeClear : ''}`} />
      <ellipse cx="-10" cy="-50" rx="4" ry="9" fill="#fff" opacity=".45" transform="rotate(18 -10 -50)" />
    </g>
  );
}

/* ---------------------------------------------------------------- 1. LED Land at night */
const BITMAPS = {
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  heart: ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'],
  bolt: ['00011', '00110', '01100', '11111', '00110', '01100', '11000'],
  arrow: ['0001000', '0001100', '1111110', '0001100', '0001000'],
  star: ['00100', '00100', '11111', '01110', '01010'],
};
type Sign = { rows: string[]; x: number; y: number; pitch: number; c: string };
const dots = (s: Sign) => s.rows.flatMap((r, j) => [...r].flatMap((b, i) => (b === '1' ? [[s.x + i * s.pitch, s.y + j * s.pitch] as const] : [])));

/** The LED sign on the tall tower: the three letters, dot by dot. */
const LED_SIGN: Sign[] = (['L', 'E', 'D'] as const).map((k, n) => ({ rows: BITMAPS[k], x: 165 + n * 26, y: 60, pitch: 4.4, c: '#ff4f8b' }));
const SIGNS: Sign[] = [
  { rows: BITMAPS.heart, x: 52, y: 110, pitch: 5.4, c: '#ff3d6e' },
  { rows: BITMAPS.arrow, x: 258, y: 116, pitch: 5, c: '#39e6ff' },
  { rows: BITMAPS.bolt, x: 352, y: 98, pitch: 5.6, c: '#ffd23f' },
  { rows: BITMAPS.star, x: 103, y: 150, pitch: 4, c: '#a78bff' },
];
const TOWERS: [number, number, number][] = [[0, 122, 48], [44, 96, 56], [98, 140, 30], [150, 40, 100], [124, 112, 30], [250, 104, 52], [300, 132, 40], [338, 84, 62]];
/** windows: a steady pseudo-random scatter, so the city looks the same every time */
const WINDOWS = TOWERS.flatMap(([x, y, w], b) => {
  const out: [number, number][] = [];
  for (let wy = y + 44; wy < 196; wy += 11) for (let wx = x + 6; wx < x + w - 8; wx += 10)
    if (((wx * 7 + wy * 13 + b * 31) % 9) < 4) out.push([wx, wy]);
  return out;
});
const STARS = Array.from({ length: 22 }, (_, i) => [(i * 89) % 400, (i * 37) % 70 + 6, (i % 3) * .4 + .6]);
/** the zoom onto the LED sign (its middle is at 199, 75) */
const ZOOM = 2.25, ZX = 200 - 199 * ZOOM, ZY = 118 - 75 * ZOOM;

/** The neon city. Beat 0: every sign glows and flickers, windows lit, cars stream by. Beat 1: the blackout, sign by
    sign. Beat 2: the camera zooms into the dark LED sign and it lights again dot by dot, and a lens shows that every
    dot is one LED. `relit` (the project's finale): beat 0, the city still dark but for the three signs the learner
    fixed; beat 1, everything comes back on, sign by sign, with fireworks made of LEDs. */
export function NeonCity({ beat, relit = false }: { beat: number; relit?: boolean }) {
  const id = useId().replace(/:/g, '');
  const stage = Math.min(beat, relit ? 1 : 2);
  useEffect(() => {
    if (relit) {
      if (stage === 0) { const t = setTimeout(() => sfx.hum(), 400); return () => clearTimeout(t); }
      const ts = [0, 1, 2, 3, 4].map(i => setTimeout(() => sfx.click(), 200 + i * 220));
      ts.push(setTimeout(() => sfx.fanfare(), 1400), setTimeout(() => sfx.twinkle(), 1900));
      return () => ts.forEach(clearTimeout);
    }
    if (stage === 1) { const ts = [0, 260, 520, 780].map((t, i) => setTimeout(() => (i === 3 ? sfx.zap() : sfx.unclick()), t + 200)); return () => ts.forEach(clearTimeout); }
    if (stage === 2) {
      sfx.zoom();
      const all = LED_SIGN.flatMap(dots).length;
      const ts = Array.from({ length: 12 }, (_, i) => setTimeout(() => sfx.blip(i), 900 + i * (all * 28 / 12)));
      ts.push(setTimeout(() => sfx.twinkle(), 2500));
      return () => ts.forEach(clearTimeout);
    }
  }, [stage]);
  let n = 0;
  return (
    <div className={`${p.scene} ${l.cityScene}`}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${l.city} ${relit ? (stage === 0 ? `${l.dark} ${l.fixing}` : l.relit) : `${stage >= 1 ? l.dark : ''} ${stage >= 2 ? l.zoomed : ''}`}`} role="img"
        aria-label={relit ? (stage === 0 ? 'The dark city, with the three fixed signs glowing' : 'Every sign in LED Land lights up again, with fireworks')
          : stage === 0 ? 'A city at night full of glowing neon signs' : stage === 1 ? 'The city’s signs go dark, one after another'
          : 'Close up, the LED sign is a grid of tiny dots, each one an LED, lighting up one by one'}>
        <LedDefs id={id} />
        <defs>
          <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#090619" /><stop offset=".55" stopColor="#1d0b33" /><stop offset="1" stopColor="#4a1240" />
          </linearGradient>
          <linearGradient id={`${id}road`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1a1030" /><stop offset="1" stopColor="#0c0818" />
          </linearGradient>
          <radialGradient id={`${id}pool`} cx=".5" cy="0" r=".8"><stop offset="0" stopColor="#ff4f8b" stopOpacity=".45" /><stop offset="1" stopColor="#ff4f8b" stopOpacity="0" /></radialGradient>
          <filter id={`${id}neon`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" /></filter>
          <clipPath id={`${id}frame`}><rect width="400" height="250" rx="16" /></clipPath>
        </defs>
        <g clipPath={`url(#${id}frame)`}>
          <g className={l.cam} style={{ transform: stage >= 2 ? `translate(${ZX}px, ${ZY}px) scale(${ZOOM})` : undefined }}>
            <rect width="400" height="250" fill={`url(#${id}sky)`} />
            {STARS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} className={l.star} style={{ ['--i' as string]: i }} />)}
            {TOWERS.map(([x, y, w], i) => (
              <g key={i}>
                <rect x={x} y={y} width={w} height={210 - y} className={i % 2 ? l.towerB : l.towerA} />
                <rect x={x} y={y} width={w} height="3" className={l.roof} />
              </g>
            ))}
            {WINDOWS.map(([x, y], i) => <rect key={i} x={x} y={y} width="4.5" height="6" rx="1" className={l.win} style={{ ['--d' as string]: (i % 7) * .05 }} />)}
            {/* the signs: every dot is an LED. In the blackout they go out one sign after another */}
            {[...SIGNS, ...LED_SIGN].map((s, k) => {
              const isLed = k >= SIGNS.length, d = isLed ? 0 : k * .26;
              return (
                <g key={k} className={`${l.sign} ${isLed ? l.ledSign : ''} ${k < 3 ? l.fixed : ''}`} style={{ ['--c' as string]: s.c, ['--d' as string]: `${isLed ? .9 : d}s`, ['--f' as string]: k }}>
                  <g filter={`url(#${id}neon)`} className={l.signGlow}>{dots(s).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={s.pitch * .62} />)}</g>
                  {dots(s).map(([x, y]) => {
                    const j = isLed ? n++ : 0;
                    return <circle key={`${x},${y}`} cx={x} cy={y} r={s.pitch * .36} className={l.pix} style={isLed ? { ['--j' as string]: j } : undefined} />;
                  })}
                </g>
              );
            })}
            <rect x="160" y="54" width="82" height="42" rx="5" className={l.signBox} />
            {/* the street, its glow, and cars with their own lights (they keep going in the blackout) */}
            <rect x="0" y="206" width="400" height="44" fill={`url(#${id}road)`} />
            <rect x="0" y="206" width="400" height="44" fill={`url(#${id}pool)`} className={l.pool} />
            <path d="M0 228H400" className={l.lane} />
            <g className={l.carR}><rect x="-60" y="212" width="34" height="11" rx="4" fill="#2b2246" /><circle cx="-24" cy="219" r="2.6" fill="#fff6c8" /><path d="M-22 216L18 210V228Z" fill="#fff6c8" opacity=".14" /></g>
            <g className={l.carL}><rect x="420" y="232" width="34" height="11" rx="4" fill="#33284f" /><circle cx="420" cy="239" r="2.6" fill="#ff4f6e" /></g>
          </g>
        </g>
        {/* the finale's fireworks: bursts of LED dots */}
        {relit && stage === 1 && (
          <g className={l.fireworks}>
            {[[90, 50, '#ff4f8b'], [300, 40, '#39e6ff'], [200, 30, '#ffd23f'], [360, 70, '#7cff6b']].map(([x, y, c], b) => (
              <g key={b} style={{ ['--b' as string]: b, ['--c' as string]: c as string }}>
                {Array.from({ length: 12 }, (_, i) => {
                  const a = (i / 12) * Math.PI * 2;
                  return <circle key={i} cx={x as number} cy={y as number} r="2.2" className={l.spark} style={{ ['--dx' as string]: `${Math.cos(a) * 30}px`, ['--dy' as string]: `${Math.sin(a) * 30}px` }} />;
                })}
              </g>
            ))}
          </g>
        )}
        {/* the lens: one dot, up close, is one LED */}
        <g className={l.lens}>
          <circle cx="342" cy="182" r="44" className={l.lensRim} />
          <g transform="translate(342 210) scale(.52)"><LedArt id={id} glow={1} legs={[30, 24]} /></g>
          <rect x="297" y="226" width="90" height="20" rx="10" className={l.tag} />
          <text x="342" y="240" textAnchor="middle" className={l.tagText}>1 dot = 1 LED</text>
        </g>
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. Meet the LED: its name */
const WORDS = [
  { k: 'L', rest: 'ight', sub: '' },
  { k: 'E', rest: 'mitting', sub: 'giving out' },
  { k: 'D', rest: 'iode', sub: 'a one-way door' },
];

/** A big LED. Beat 0: it floats in and breathes light. Beat 1: it steps aside and L, E, D open into Light Emitting
    Diode. Beat 2: Emitting, giving out: it blazes with rays. Beat 3: Diode, a one-way door: charges pass one way
    through the door and bounce off it the other way. */
export function LedHero({ beat }: { beat: number }) {
  const id = useId().replace(/:/g, '');
  const stage = Math.min(beat, 3);
  useEffect(() => {
    if (stage === 1) { const ts = [0, 1, 2].map(i => setTimeout(() => sfx.pick(), 350 + i * 420)); return () => ts.forEach(clearTimeout); }
    if (stage === 2) sfx.hum();
    if (stage === 3) { const t = setTimeout(() => sfx.click(), 700); return () => clearTimeout(t); }
  }, [stage]);
  const focus = stage === 2 ? 1 : stage === 3 ? 2 : -1;
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${l.hero}`} data-stage={stage} role="img"
        aria-label={['A big LED, glowing softly', 'L E D: Light Emitting Diode', 'Emitting means giving out: the LED shines', 'Diode means a one-way door: charges go through one way only'][stage]}>
        <LedDefs id={id} />
        <ellipse cx={stage ? 112 : 200} cy="236" rx="46" ry="6" className={`${p.ground} ${l.heroGround}`} />
        <g className={l.heroLed} style={{ transform: `translate(${stage ? 112 : 200}px, 150px) scale(1.28)` }}>
          <g className={p.floaty}><LedArt id={id} glow={stage >= 2 ? 1 : .45} legs={[66, 54]} rays={stage === 2} /></g>
        </g>
        {stage >= 1 && WORDS.map((w, i) => (
          <g key={w.k} className={`${l.word} ${focus === i ? l.wordOn : focus >= 0 ? l.wordOff : ''}`} style={{ ['--i' as string]: i }}>
            <text x="200" y={62 + i * 54}><tspan className={l.big}>{w.k}</tspan><tspan className={l.rest}>{w.rest}</tspan></text>
            {focus === i && <text x="231" y={62 + i * 54 + 19} className={l.sub}>= {w.sub}</text>}
          </g>
        ))}
        {stage === 3 && (
          <g className={l.door} transform="translate(0 2)">
            <path d="M196 222H388" className={l.track} />
            <path d="M282 208L282 236L304 222Z" className={l.doorTri} />
            <path d="M305 207V237" className={l.doorBar} />
            {[0, 1, 2].map(i => <circle key={i} cx="200" cy="222" r="4.5" className={l.goDot} style={{ ['--i' as string]: i }} />)}
            <circle cx="384" cy="222" r="4.5" className={l.backDot} />
            <text x="232" y="246" className={l.okTxt}>✓ this way</text>
            <text x="330" y="246" className={l.noTxt}>✕ not back</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. the LED, up close */
type PartId = 'dome' | 'chip' | 'long' | 'short' | 'flat';
/** Each part: where it is on the LED (in its own drawing, long leg on the left) and where its tag sits. */
const PARTS: { id: PartId; name: string; fact: string; at: [number, number]; tag: [number, number] }[] = [
  { id: 'dome', name: 'Dome', fact: 'Clear plastic. It keeps the chip safe and shapes its light into a beam.', at: [-14, -52], tag: [-112, -78] },
  { id: 'chip', name: 'Chip', fact: 'A speck of crystal smaller than a grain of sand. This is the part that glows!', at: [11, -29], tag: [118, -80] },
  { id: 'flat', name: 'Flat edge', fact: 'A flat spot on the rim, on the short leg’s side. Handy when the legs have been cut!', at: [21, 0], tag: [128, -12] },
  { id: 'long', name: 'Long leg (+)', fact: 'The anode. It goes to the + side of the battery.', at: [-9, 74], tag: [-116, 72] },
  { id: 'short', name: 'Short leg (−)', fact: 'The cathode. It goes to the − side.', at: [9, 62], tag: [120, 62] },
];
const PX = 200, PY = 100, PK = 1.5;

/** A see-through LED, big. Tap each part (or its tag) to read about it; done once all five are found, and then it
    lights up. As a tap answer (`answer`), only the legs can be tapped: the long leg is option 0, the short leg 1.
    `flip` mirrors the LED, so the long leg is on the right. */
const TOLD_ORDER: PartId[] = ['dome', 'chip', 'long', 'short', 'flat'];

export function LedParts({ flip, onTask, answer, told }: { flip: boolean; onTask?: Task; answer?: Answer; told?: number }) {
  const id = useId().replace(/:/g, '');
  const [picked, setPick] = useState<PartId | null>(null);
  const [seenTaps, setSeen] = useState<PartId[]>([]);
  const paid = useRef(false);
  // told (a step with beats): beat 0 is the whole LED, then Max shows one part per beat, then all five, lit
  const telling = told !== undefined && !answer;
  const pick = telling ? TOLD_ORDER[told - 1] ?? null : picked;
  const seen = telling ? TOLD_ORDER.slice(0, told) : seenTaps;
  const quiz = !!answer, all = seen.length === PARTS.length;
  useEffect(() => {
    if (!telling || told < 1) return;
    if (told > TOLD_ORDER.length) { sfx.twinkle(); return; }
    sfx.pick();
  }, [telling, told]);
  const sx = flip ? -1 : 1;
  const pos = ([x, y]: [number, number]) => [PX + sx * x * PK, PY + y * PK] as const;
  const tagAt = ([x, y]: [number, number]) => [PX + sx * x, PY + y] as const;
  const choose = (k: PartId) => {
    if (quiz) {
      if (answer!.status !== 'answering' || (k !== 'long' && k !== 'short')) return;
      answer!.onChoose(k === 'long' ? 0 : 1); return;
    }
    if (telling) return;
    sfx.pick(); setPick(k);
    const next = seen.includes(k) ? seen : [...seen, k];
    setSeen(next);
    if (next.length === PARTS.length && !paid.current) { paid.current = true; setTimeout(() => { sfx.twinkle(); onTask?.(true); }, 500); }
  };
  const legState = (k: 'long' | 'short') => {
    if (!quiz) return '';
    const i = k === 'long' ? 0 : 1, shown = answer!.status !== 'answering';
    return shown && i === answer!.right ? l.legRight : shown && i === answer!.choice ? l.legWrong : answer!.choice === i ? l.legPicked : '';
  };
  const now = PARTS.find(x => x.id === pick);
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 272" className={`${p.svg} ${l.parts}`} data-pick={quiz ? undefined : pick ?? undefined} role="img"
        aria-label={quiz ? 'A big LED with a long leg and a short leg' : 'A see-through LED: dome, chip, flat edge, long leg and short leg'}>
        <LedDefs id={id} />
        <ellipse cx={PX} cy="264" rx="70" ry="6" className={p.ground} />
        <g transform={`translate(${PX} ${PY}) scale(${sx * PK} ${PK})`}>
          <LedArt id={id} glow={all ? 1 : quiz ? .25 : .4} see={!quiz} legs={[106, 88]} />
          {/* big, easy targets over each part */}
          {!quiz && <>
            <path d="M-21 -4V-44A21 21 0 0 1 21 -44V-4Z" className={`${l.hit} ${pick === 'dome' ? l.hitOn : ''}`} {...(telling ? {} : press(() => choose('dome')))} aria-label="Dome" />
            <circle cx="11" cy="-29" r="8" className={`${l.hit} ${l.hitDot} ${pick === 'chip' ? l.hitOn : ''}`} {...(telling ? {} : press(() => choose('chip')))} aria-label="Chip" />
            <rect x="15" y="-6" width="12" height="12" rx="3" className={`${l.hit} ${l.hitDot} ${pick === 'flat' ? l.hitOn : ''}`} {...(telling ? {} : press(() => choose('flat')))} aria-label="Flat edge" />
          </>}
          {(['long', 'short'] as const).map(k => (
            <rect key={k} x={k === 'long' ? -17 : 1} y="8" width="16" height={k === 'long' ? 100 : 82} rx="6"
              className={`${l.hit} ${l.legHit} ${pick === k ? l.hitOn : ''} ${legState(k)}`} {...(telling ? {} : press(() => choose(k)))}
              aria-label={k === 'long' ? 'The long leg' : 'The short leg'} />
          ))}
        </g>
        {now && telling && <circle key={now.id} cx={pos(now.at)[0]} cy={pos(now.at)[1]} r="14" className={p.spot} />}
        {!quiz && (!telling || told >= 1) && PARTS.map((x, i) => {
          const [ax, ay] = pos(x.at), [tx, ty] = tagAt(x.tag), w = x.name.length * 7.2 + 26, found = seen.includes(x.id) && !telling;
          return (
            <g key={x.id} className={`${p.label} ${pick === x.id ? p.labelOn : ''}`} style={{ ['--d' as string]: telling && pick ? 0 : i }}
              {...(telling ? {} : press(() => choose(x.id)))} aria-label={`${x.name}: ${x.fact}`}>
              <g className={p.lead}><path d={`M${ax} ${ay}L${tx} ${ty}`} /><circle cx={ax} cy={ay} r="3.5" className={p.hot} /></g>
              <rect x={tx - w / 2} y={ty - 12} width={w} height="24" rx="12" />
              <text x={tx + (found ? 6 : 0)} y={ty + 4.5} textAnchor="middle">{x.name}</text>
              {found && <text x={tx - w / 2 + 12} y={ty + 4.5} textAnchor="middle" className={l.tick}>✓</text>}
            </g>
          );
        })}
      </svg>
      {telling && <div className={p.caption}><PartSteps names={TOLD_ORDER.map(k => PARTS.find(x => x.id === k)!.name)} at={told - 1} /></div>}
      {!quiz && !telling && (
        <div className={p.caption} aria-live="polite">
          {now ? <p key={now.id} className={p.fact}><b>{now.name}</b>{now.fact}</p>
            : <p className={p.factHint}>Tap a part to look closer</p>}
          <span className={l.count} aria-label={`${seen.length} of ${PARTS.length} parts found`}>
            {PARTS.map(x => <i key={x.id} className={seen.includes(x.id) ? l.countOn : ''} />)}
          </span>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- 4. the symbol */
/** The LED becomes its symbol. Beat 0: a real LED, + and − marked. Beat 1: it shrinks into the corner and the symbol
    draws itself: wire, triangle, bar, wire, with + on the triangle's side. Beat 2: the triangle is an arrow: charges
    stream through it, and one coming back bounces off the bar. Beat 3: the two little arrows of light shoot out. */
export function LedSymbol({ beat }: { beat: number }) {
  const id = useId().replace(/:/g, '');
  const stage = Math.min(beat, 3);
  useEffect(() => {
    if (stage === 1) { sfx.whoosh(); const t = setTimeout(() => sfx.snap(), 1500); return () => clearTimeout(t); }
    if (stage === 2) { const t = setTimeout(() => sfx.click(), 1250); return () => clearTimeout(t); }
    if (stage === 3) { sfx.twinkle(); }
  }, [stage]);
  const small = stage >= 1;
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${l.sym}`} data-stage={stage} role="img"
        aria-label={['A real LED: long leg plus, short leg minus', 'The LED’s circuit symbol: a triangle against a bar, between two wires',
          'Charges flow the way the triangle points; one coming back is stopped by the bar', 'Two small arrows point away from the symbol: light shining out'][stage]}>
        <LedDefs id={id} />
        <g className={l.symLed} style={{ transform: small ? 'translate(58px, 112px) scale(.55)' : 'translate(200px, 120px) scale(1.15)' }}>
          <LedArt id={id} glow={stage >= 3 ? 1 : .35} legs={[86, 70]} />
          <g className={l.symTags}>
            <text x="-24" y="96" textAnchor="middle" className={l.plus}>+</text>
            <text x="24" y="82" textAnchor="middle" className={l.minus}>−</text>
          </g>
        </g>
        {small && <text x="58" y="228" textAnchor="middle" className={l.realTxt}>the real thing</text>}
        {small && (
          <g className={l.symbol}>
            <path d="M120 140H184" pathLength={1} className={`${l.stroke} ${l.s1}`} />
            <path d="M184 110V170L236 140Z" pathLength={1} className={`${l.stroke} ${l.tri} ${l.s2}`} />
            <path d="M238 108V172" pathLength={1} className={`${l.stroke} ${l.bar} ${l.s3}`} />
            <path d="M238 140H340" pathLength={1} className={`${l.stroke} ${l.s4}`} />
            <circle cx="120" cy="140" r="5" className={`${l.end} ${l.s1}`} /><circle cx="340" cy="140" r="5" className={`${l.end} ${l.s4}`} />
            <text x="120" y="122" textAnchor="middle" className={`${l.plus} ${l.s5}`}>+</text>
            <text x="340" y="122" textAnchor="middle" className={`${l.minus} ${l.s5}`}>−</text>
            <text x="120" y="172" textAnchor="middle" className={`${l.legTxt} ${l.s5}`}>long leg</text>
            <text x="340" y="172" textAnchor="middle" className={`${l.legTxt} ${l.s5}`}>short leg</text>
          </g>
        )}
        {stage >= 2 && (
          <g className={l.flow}>
            {[0, 1, 2, 3].map(i => <circle key={i} cx="120" cy="140" r="5" className={l.flowDot} style={{ ['--i' as string]: i }} />)}
            {stage === 2 && <><circle cx="340" cy="140" r="5" className={l.bounceDot} /><text x="262" y="200" textAnchor="middle" className={l.noTxt}>✕ the bar stops it</text></>}
            <path d="M150 196H226" className={l.flowArrow} /><path d="M218 190L228 196L218 202" className={l.flowArrow} />
            <text x="188" y="216" textAnchor="middle" className={l.okTxt}>charges flow this way</text>
          </g>
        )}
        {stage >= 3 && (
          <g className={l.lightOut}>
            {[0, 1].map(i => (
              <g key={i} className={l.ray} style={{ ['--i' as string]: i }}>
                <path d={`M${214 + i * 18} ${104 - i * 2}L${236 + i * 18} ${82 - i * 2}`} />
                <path d={`M${226 + i * 18} ${80 - i * 2}H${238 + i * 18}V${92 - i * 2}`} />
              </g>
            ))}
            <text x="262" y="88" className={l.lightTxt}>light out!</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- little pictures for check options */
export const SymbolArt = ({ arrows, bulb }: { arrows?: boolean; bulb?: boolean }) => (
  <g className={l.miniSym}>
    {bulb ? <>
      <path d="M16 48H52M88 48H124" /><circle cx="70" cy="48" r="18" /><path d="M57 35L83 61M83 35L57 61" />
    </> : <>
      <path d="M16 48H52M86 48H124" /><path d="M52 30V66L84 48Z" className={l.miniTri} /><path d="M86 29V67" />
      {arrows && <g className={l.miniRays}><path d="M74 26L88 12M84 32L98 18" /><path d="M81 12H88V19M91 18H98V25" /></g>}
    </>}
  </g>
);
export const LED_PICS = {
  ledPic: () => {
    const id = 'ledPic';
    return <g><LedDefs id={id} /><g transform="translate(70 66) scale(.62)"><LedArt id={id} glow={.9} legs={[40, 32]} /></g></g>;
  },
  symLed: () => <SymbolArt arrows />,
  symDiode: () => <SymbolArt />,
  symBulb: () => <SymbolArt bulb />,
};
