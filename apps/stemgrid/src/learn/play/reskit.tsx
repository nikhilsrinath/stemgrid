'use client';

/* Resistor Rock's kit (Universe 4), shared by its five stops (res1 to res5.tsx): the colour code, the physics of a
   9 V loop with an LED and a resistor of any size, the big resistor every close-up draws, a loop that takes ohms,
   the lighthouse harbour, and the little pictures check options use.

   The physics, kept true at a child's level (and the same in every scene, through `flowOf`):
   - a resistor holds back the flow of charges. How much it holds back is its resistance, in ohms (Ω). It has no + or
     − end: turned round, it works the same
   - in a loop of a 9 V battery, an LED and a resistor, the LED takes its own push (about 2 V for red, 3 V for white)
     and the resistor takes the rest. The flow is that rest divided by the ohms (Ohm's law, I = V / R): 7 V across
     470 Ω is about 15 mA, a bright, safe glow. More ohms, less flow, a dimmer LED; far too few ohms (or none) and the
     flow floods past the LED's limit (about 30 mA) and it burns out for good
   - the flow is the same all the way round a loop, so the resistor works on either side of the LED
   - the colour code: black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9. Read
     from the end away from the gold band: first digit, second digit, then how many zeros. Gold means "within 5 %" */

import { useEffect, useId, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { NineArt, Shades, reduced } from './kit';
import { LedArt, LedDefs } from './led';
import { COLOURS, ColourLed, LedCircuit, ResistorArt, type Colour, type Show } from './ledkit';
import r from './res.module.css';

/* ---------------------------------------------------------------- the colour code */
export const BAND: { name: string; c: string }[] = [
  { name: 'Black', c: '#1f1d26' }, { name: 'Brown', c: '#8a4b1e' }, { name: 'Red', c: '#e2332b' }, { name: 'Orange', c: '#ff8a1c' },
  { name: 'Yellow', c: '#ffd21f' }, { name: 'Green', c: '#2fb24c' }, { name: 'Blue', c: '#2f6fe0' }, { name: 'Violet', c: '#8e44d6' },
  { name: 'Grey', c: '#9a9aa3' }, { name: 'White', c: '#f4f4f4' },
];
export const GOLD = '#b8892c';   // a deep metallic gold, never mistaken for yellow
export type Digits = [number, number, number];

/** A resistor's value from its three bands: first digit, second digit, how many zeros. */
export const ohmsOf = ([a, b, z]: Digits) => (a * 10 + b) * 10 ** z;
/** The three bands for a value (10 Ω and up, two significant digits). */
export function digitsOf(ohms: number): Digits {
  for (let z = 0; z < 10; z++) {
    const v = ohms / 10 ** z;
    if (Number.isInteger(v) && v >= 10 && v <= 99) return [Math.floor(v / 10), v % 10, z];
  }
  throw new Error(`no colour code for ${ohms} Ω`);
}
/** The colours of a value's four bands, the gold one last. */
export const bandsOf = (ohms: number) => [...digitsOf(ohms).map(d => BAND[d].c), GOLD];
/** A value written short: 470 Ω, 4.7 kΩ, 1 MΩ. */
export function fmtOhms(o: number) {
  const short = (n: number) => String(Math.round(n * 100) / 100);
  if (o >= 1e9) return `${short(o / 1e9)} GΩ`;
  if (o >= 1e6) return `${short(o / 1e6)} MΩ`;
  if (o >= 1e3) return `${short(o / 1e3)} kΩ`;
  return `${o} Ω`;
}
/** A value written in full: 4,700 Ω. */
export const longOhms = (o: number) => `${o.toLocaleString('en-GB')} Ω`;
const ZEROS = ['no zeros', 'one zero', 'two zeros', 'three zeros', 'four zeros', 'five zeros', 'six zeros', 'seven zeros', 'eight zeros', 'nine zeros'];
/** How a value's bands read, in words: "Yellow 4, violet 7, brown: one zero". */
export function readOut(ohms: number) {
  const [a, b, z] = digitsOf(ohms);
  return `${BAND[a].name} ${a}, ${BAND[b].name.toLowerCase()} ${b}, ${BAND[z].name.toLowerCase()}: ${ZEROS[z]}`;
}
/** The bands' names, for an option or a label: "Red, red, brown". */
export const bandNames = (ohms: number) => digitsOf(ohms).map((d, i) => (i ? BAND[d].name.toLowerCase() : BAND[d].name)).join(', ');

/* ---------------------------------------------------------------- the physics */
/** The most an LED can take before it burns out, in mA. */
export const LIMIT_MA = 30;
export type Verdict = 'pop' | 'bright' | 'gentle' | 'faint' | 'dark' | 'blocked';
/** How brightly an LED glows (0 to 1) on a flow in mA: our eyes see brightness roughly by its logarithm, so 15 mA is
    full, 1.5 mA a gentle glow, 0.15 mA faint and 0.01 mA dark. */
export const glowOf = (ma: number) => (ma <= 0 ? 0 : Math.max(0, Math.min(1, (Math.log10(ma) + 1.2) / 2.4)));
/** The flow meter's level: 0 to 1 while safe, 1.3 (flashing "too much!") past the limit. */
export const levelOf = (ma: number) => (ma > LIMIT_MA ? 1.3 : Math.min(1, ma / LIMIT_MA));
/** How fast the charges are drawn moving, px a second. */
export const speedOf = (ma: number) => (ma > LIMIT_MA ? 320 : ma <= 0 ? 0 : 8 + 56 * glowOf(ma));

/** A loop of a battery (`volts`, 9 by default), an LED and a resistor (`ohms`; null for none). */
export function flowOf({ ohms, colour = 'red', volts = 9, ledFlip = false }: { ohms: number | null; colour?: Colour; volts?: number; ledFlip?: boolean }): { ma: number; verdict: Verdict } {
  if (ledFlip) return { ma: 0, verdict: 'blocked' };
  const rest = Math.max(0, volts - COLOURS[colour].need);
  if (!rest) return { ma: 0, verdict: 'dark' };
  if (ohms === null) return { ma: Infinity, verdict: 'pop' };
  const ma = (rest / ohms) * 1000;
  if (ma > LIMIT_MA) return { ma, verdict: 'pop' };
  const g = glowOf(ma);
  return { ma, verdict: g >= .8 ? 'bright' : g >= .35 ? 'gentle' : g >= .08 ? 'faint' : 'dark' };
}

/** A popping LED's three moments: fine, flooding (the flow surges, it flares) and burnt out. Starts the flood when
    `pop` turns true (or `key` changes while it is), with its sounds; back to fine when it turns false. */
export function useBurn(pop: boolean, key: string | number = '') {
  const [burn, setBurn] = useState<'no' | 'surge' | 'popped'>('no');
  useEffect(() => {
    if (!pop) { setBurn('no'); return; }
    setBurn('surge'); sfx.charge(2);
    const t = setTimeout(() => { setBurn('popped'); sfx.pop(); }, reduced() ? 200 : 900);
    return () => clearTimeout(t);
  }, [pop, key]);
  return burn;
}

/** A 9 V loop with an LED and a resistor of `ohms` (null: none; 'gap': an empty spot), lit by the physics above.
    `on` false draws it switched off; `burn` (from useBurn) shows a flood or a burnt-out LED. Draw inside an svg with
    viewBox VIEW (ledkit.tsx). */
export function ResLoop({ ohms, colour = 'red', on = true, burn = 'no', side = 'right', ledFlip = false, resFlip = false, dots, children }: {
  ohms: number | null | 'gap'; colour?: Colour; on?: boolean; burn?: 'no' | 'surge' | 'popped'; side?: 'right' | 'left';
  ledFlip?: boolean; resFlip?: boolean; dots?: number; children?: React.ReactNode;
}) {
  const f = flowOf({ ohms: typeof ohms === 'number' ? ohms : null, colour, ledFlip });
  const gap = ohms === 'gap';
  const show: Show = burn === 'popped' ? 'popped' : burn === 'surge' ? 'surge'
    : !on || gap ? 'off' : f.verdict === 'blocked' ? 'blocked' : f.verdict === 'pop' ? 'off' : 'ok';
  const lit = show === 'ok';
  return (
    <LedCircuit cell="nine" colour={colour} show={show} ledFlip={ledFlip} resistor={gap ? 'gap' : ohms !== null} resSide={side}
      bands={typeof ohms === 'number' ? bandsOf(ohms) : undefined} resFlip={resFlip} resWarm={lit && f.ma > 5}
      glow={lit ? glowOf(f.ma) : undefined} speed={lit ? speedOf(f.ma) : undefined} dots={dots}>
      {children}
    </LedCircuit>
  );
}

/* ---------------------------------------------------------------- the big resistor */
/** The body's outline: fatter end caps, a slimmer middle, as a real carbon-film resistor is. */
export const BODY = 'M-62 -14Q-62 -20 -56 -20H-48Q-44 -20 -41 -16H41Q44 -20 48 -20H56Q62 -20 62 -14V14Q62 20 56 20H48Q44 20 41 16H-41Q-44 20 -48 20H-56Q-62 20 -62 14Z';
/** Where each band sits along the body (four bands, then five). */
export const BAND_X = { 4: [-50, -32, -16, 38], 5: [-50, -36, -22, -8, 38] } as const;
const BAND_W = 10;

/** A resistor lying down, centred on (0, 0): the body spans x −62 to 62, the legs reach ±`lead`. `bands` are its
    colours, left to right (the gold one last, on the right). `see` makes the coat see-through: the white ceramic
    core, the carbon spiral cut into it and the metal caps show. `blue` draws a metal-film resistor (blue, five
    bands). `hot` lights one band (its index). Uses its own gradients. */
export function BigResistor({ bands, see = false, blue = false, lead = 150, hot, children }: {
  bands: readonly string[]; see?: boolean; blue?: boolean; lead?: number; hot?: number; children?: React.ReactNode;
}) {
  const id = useId().replace(/:/g, '');
  const xs = BAND_X[bands.length === 5 ? 5 : 4];
  return (
    <g className={r.big}>
      <Shades id={id} />
      <defs><clipPath id={`${id}clip`}><path d={BODY} /></clipPath></defs>
      {/* the legs: tinned copper wire, one each end, the same length */}
      <rect x={-lead} y="-2.6" width={lead - 50} height="5.2" rx="2.6" fill={`url(#${id}st)`} />
      <rect x="50" y="-2.6" width={lead - 50} height="5.2" rx="2.6" fill={`url(#${id}st)`} />
      <g clipPath={`url(#${id}clip)`}>
        <path d={BODY} className={blue ? r.bodyBlue : r.body} />
        {/* inside: the ceramic core, the carbon spiral and the two metal caps */}
        <g className={`${r.inside} ${see ? r.insideOn : ''}`}>
          <rect x="-58" y="-16" width="116" height="32" className={r.core} />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-44 + i * 8} -16l7 32`} className={r.spiral} />)}
          <rect x="-64" y="-21" width="18" height="42" fill={`url(#${id}st)`} />
          <rect x="46" y="-21" width="18" height="42" fill={`url(#${id}st)`} />
        </g>
        <g className={`${r.coat} ${see ? r.coatSee : ''}`}>
          <path d={BODY} className={blue ? r.bodyBlue : r.body} />
          {bands.map((c, i) => (
            <rect key={i} x={xs[i] - BAND_W / 2} y="-22" width={BAND_W} height="44" fill={c} className={`${r.band} ${hot === i ? r.bandHot : ''}`} />
          ))}
        </g>
        <path d={BODY} fill={`url(#${id}sv)`} opacity=".8" pointerEvents="none" />
      </g>
      <path d={BODY} className={r.rim} />
      <ellipse cx="-20" cy="-11" rx="34" ry="2.6" fill="#fff" opacity=".35" />
      {children}
    </g>
  );
}

/** A small standing resistor for a button, with a value's bands. */
export function ResIcon({ ohms, className }: { ohms: number; className?: string }) {
  return <svg viewBox="-12 -32 24 64" className={`${r.icon} ${className ?? ''}`} aria-hidden="true"><ResistorArt x={0} y={0} bands={bandsOf(ohms)} /></svg>;
}

/* ---------------------------------------------------------------- the lighthouse harbour */
export type Lamp = 'off' | 'flare' | 'popped' | 'on';
const FOG = [[60, 120, 90], [190, 104, 110], [320, 128, 96], [120, 160, 120], [260, 170, 100]];
const BOAT = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

/** A sailing boat, its cabin window lit. */
function Boat({ x, y, s = 1, d = 0 }: { x: number; y: number; s?: number; d?: number }) {
  return (
    <g transform={BOAT(x, y, s)}>
      <g className={r.bob} style={{ ['--d' as string]: d }}>
        <path d="M-26 0H26L18 12H-18Z" className={r.hull} />
        <path d="M-2 -2V-46" className={r.mast} />
        <path d="M0 -44L22 -6H0Z" className={r.sail} />
        <path d="M-4 -38L-20 -6H-4Z" className={r.sail2} />
        <rect x="-12" y="-6" width="10" height="6" rx="1.5" className={r.cabin} />
        <rect x="-10" y="-5" width="3" height="3" className={r.window} />
      </g>
    </g>
  );
}

/** Resistor Rock's harbour at night: the sea, the rock and its lighthouse, the jetty with its harbour light, and two
    boats. `lamp` is the lighthouse's lamp (off, flaring, burnt out, or on with its sweeping beam); `harbour` lights
    the harbour's red light; `fog` hangs over the sea; `home` sails the boats in to the jetty. Drawn in 400 × 250. */
export function Harbour({ lamp, harbour = false, fog = true, home = false, children }: {
  lamp: Lamp; harbour?: boolean; fog?: boolean; home?: boolean; children?: React.ReactNode;
}) {
  const id = useId().replace(/:/g, '');
  const LX = 304, LY = 70;     // the lamp
  return (
    <g>
      <defs>
        <linearGradient id={`${id}sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--tone-dk)" stopOpacity=".55" /><stop offset="1" stopColor="#05030c" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id={`${id}beam`} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#fff8d6" stopOpacity=".85" /><stop offset="1" stopColor="#fff8d6" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}lamp`}>
          <stop offset="0" stopColor="#fff" /><stop offset=".3" stopColor="#fff3b0" stopOpacity=".9" /><stop offset="1" stopColor="#ffd54a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}red`}>
          <stop offset="0" stopColor="#fff" /><stop offset=".3" stopColor="#ff3d4f" stopOpacity=".85" /><stop offset="1" stopColor="#ff3d4f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}tower`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".35" /><stop offset=".35" stopColor="#fff" stopOpacity=".18" /><stop offset="1" stopColor="#000" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id={`${id}fadeX`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".16" stopColor="#fff" /><stop offset=".84" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}seaMask`} maskUnits="userSpaceOnUse" x="0" y="170" width="400" height="80">
          <rect x="0" y="170" width="400" height="80" fill={`url(#${id}fadeX)`} />
        </mask>
      </defs>
      {/* the sea, with slow waves, melting into the night at its edges */}
      <g mask={`url(#${id}seaMask)`}>
        <rect x="0" y="184" width="400" height="66" fill={`url(#${id}sea)`} />
        {[0, 1, 2].map(i => <path key={i} d={`M-40 ${196 + i * 16}q20 -6 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0`} className={r.wave} style={{ ['--i' as string]: i }} />)}
      </g>

      {/* the beam, sweeping: drawn behind the tower */}
      {lamp === 'on' && (
        <g className={r.beam} style={{ transformOrigin: `${LX}px ${LY}px` }}>
          <path d={`M${LX} ${LY - 4}L${LX - 260} ${LY - 40}L${LX - 260} ${LY + 36}L${LX} ${LY + 4}Z`} fill={`url(#${id}beam)`} />
        </g>
      )}

      {/* the rock */}
      <path d="M232 192C240 170 252 166 262 168C270 156 290 150 304 158C318 150 336 156 344 170C356 168 368 178 372 192Z" className={r.rock} />
      <path d="M262 168C270 174 282 172 290 178M318 162C326 170 336 168 344 176" className={r.rockLine} />

      {/* the lighthouse: a tapering tower in the world's colour and white, a gallery, the lantern room and its roof */}
      <g>
        <path d="M290 160L296 92H312L318 160Z" className={r.towerWhite} />
        {[0, 1].map(i => <path key={i} d={`M${291.2 + i * 2.3} ${144 - i * 32}L${292.4 + i * 2.3} ${128 - i * 32}H${315.6 - i * 2.3}L${316.8 - i * 2.3} ${144 - i * 32}Z`} className={r.towerBand} />)}
        <path d="M290 160L296 92H312L318 160Z" fill={`url(#${id}tower)`} />
        <path d="M300 160V150A4 4 0 0 1 308 150V160Z" className={r.door} />
        <rect x="290" y="88" width="28" height="5" rx="1.5" className={r.gallery} />
        <rect x="296" y="62" width="16" height="26" rx="2" className={`${r.lantern} ${lamp === 'on' || lamp === 'flare' ? r.lanternOn : ''}`} />
        <path d="M299 62V88M304 62V88M309 62V88" className={r.mullion} />
        <path d="M293 62L304 50L315 62Z" className={r.roof} />
        <circle cx="304" cy="48" r="2.4" className={r.roof} />
      </g>
      {(lamp === 'on' || lamp === 'flare') && <circle cx={LX} cy={LY} r={lamp === 'flare' ? 70 : 34} fill={`url(#${id}lamp)`} className={lamp === 'flare' ? r.flare : r.lampGlow} />}
      {lamp === 'popped' && (
        <g>
          <rect x="298" y="64" width="12" height="20" rx="2" className={r.burnt} />
          {[0, 1, 2, 3].map(i => <circle key={i} cx={300 + i * 3} cy="58" r={5 + i} className={r.smoke} style={{ ['--i' as string]: i }} />)}
        </g>
      )}

      {/* the jetty and its harbour light */}
      <path d="M112 190H206" className={r.jetty} />
      {[122, 146, 170, 194].map(x => <path key={x} d={`M${x} 190V204`} className={r.pile} />)}
      <path d="M200 190V164" className={r.post} />
      <rect x="195" y="156" width="10" height="9" rx="2" className={r.postCap} />
      {harbour && <circle cx="200" cy="160" r="22" fill={`url(#${id}red)`} className={r.lampGlow} />}

      {/* the boats */}
      <g className={r.boats} style={{ transform: home ? 'translateX(78px)' : 'none' }}>
        <Boat x={40} y={204} s={.9} />
        <Boat x={92} y={214} s={.7} d={1} />
      </g>

      {/* the fog */}
      <g className={`${r.fog} ${fog ? '' : r.fogGone}`}>
        {FOG.map(([x, y, w], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry="16" className={r.mist} style={{ ['--i' as string]: i }} />)}
      </g>
      {children}
    </g>
  );
}

/* ---------------------------------------------------------------- little pictures for check options (140 × 96) */
/** A tiny 9 V loop with a resistor on the right and a red LED at `glow`, or burnt out. */
function MiniRes({ id, glow, burnt = false, ohms = 470 }: { id: string; glow: number; burnt?: boolean; ohms?: number }) {
  return (
    <g>
      <LedDefs id={id} c={COLOURS.red.c} />
      <Shades id={id} />
      <rect x="24" y="30" width="92" height="48" rx="10" className={`${r.miniWire} ${glow > 0 && !burnt ? r.miniLive : ''}`} />
      <g transform="translate(116 54) scale(.45)"><ResistorArt x={0} y={0} bands={bandsOf(ohms)} /></g>
      <g transform="translate(53 69) scale(.2)"><NineArt id={id} /></g>
      <text x="44" y="72" textAnchor="middle" className={r.miniPlus}>+</text>
      <g transform="translate(70 25) scale(.3)" style={{ ['--led' as string]: COLOURS.red.c }}>
        <LedArt id={id} glow={burnt ? 0 : glow} legs={[16, 14]} />
        {burnt && <g className={r.miniBurnt}><path d="M-21 -4V-44A21 21 0 0 1 21 -44V-4Z" /><path d="M-8 -54l6 9-5 6 7 9" className={r.miniCrack} /></g>}
      </g>
      {burnt && [0, 1, 2].map(i => <circle key={i} cx={66 + i * 5} cy="6" r={3 + i} className={r.miniSmoke} style={{ ['--i' as string]: i }} />)}
    </g>
  );
}

/** A resistor lying down, on its own, with a value's bands. */
const BandPic = ({ ohms }: { ohms: number }) => <g transform="translate(70 48) scale(.62)"><BigResistor bands={bandsOf(ohms)} lead={100} /></g>;

/** A resistor's symbol: the zigzag, between two wires. */
export const ZigzagPic = () => (
  <g className={r.miniSym}>
    <path d="M14 48H42L48 34L60 62L72 34L84 62L96 34L102 48H126" />
  </g>
);

export const RES_PICS = {
  resPic: () => <BandPic ohms={330} />,
  symRes: () => <ZigzagPic />,
  glowBright: () => <MiniRes id="rgb1" glow={1} ohms={470} />,
  glowFaint: () => <MiniRes id="rgb2" glow={.16} ohms={47000} />,
  popTiny: () => <MiniRes id="rpop" glow={0} burnt ohms={10} />,
  dimHuge: () => <MiniRes id="rdim" glow={.04} ohms={100000} />,
  band220: () => <BandPic ohms={220} />,
  band470: () => <BandPic ohms={470} />,
  band1k: () => <BandPic ohms={1000} />,
  band10k: () => <BandPic ohms={10000} />,
};

/** Coloured LEDs drawn for the kit cards. */
export const KitLed = ({ colour, glow = .5 }: { colour: Colour; glow?: number }) => <ColourLed colour={colour} glow={glow} legs={[40, 32]} />;
