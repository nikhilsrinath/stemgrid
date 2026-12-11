'use client';

/* LED Land's circuit kit, shared by lessons 2 to 4 and the project (led3 to led6.tsx): an LED in any colour, a loop
   with a battery, an LED and maybe a resistor, whose charges really flow (or don't), a flow meter drawn as an LED bar
   graph, and the little pictures check options use.

   The physics, kept true at a child's level (and the same in every scene, through `outcome`):
   - charges flow out of the battery's + end, round the loop and back into −. An LED lets them through only from its
     long leg (+, the anode) to its short leg (−): put in backwards, the loop stops dead and it stays dark. That does
     it no harm at these pushes; turn it round and it works
   - each colour needs its own push before it lights (its "hill"): red and yellow about 2 V, green, blue and white
     about 3 V. A push smaller than that and nothing flows at all
   - once over its hill an LED doesn't hold the flow back at all. A coin cell's insides only let a small flow out, so
     an LED on one is safe; a 9 V battery's flow is far too much and the LED burns out for good (pop). A resistor in
     the loop holds the flow back (it takes the extra push, and gets a little warm), so the LED is safe on 9 V
   - the flow is the same everywhere round a loop: charges never bunch up or slow down at one part */

import { useEffect, useId, useRef } from 'react';
import { AA, NineArt, Shades } from './kit';
import { LedArt, LedDefs, type LegShape } from './led';
import { runFlow } from './safety';
import p from './play.module.css';
import k from './ledkit.module.css';

/* ---------------------------------------------------------------- colours */
export type Colour = 'red' | 'yellow' | 'green' | 'blue' | 'white';
/** Each colour's light and the push (volts) it needs before it lights. */
export const COLOURS: Record<Colour, { name: string; c: string; need: number }> = {
  red: { name: 'Red', c: '#ff3d4f', need: 2 },
  yellow: { name: 'Yellow', c: '#ffc933', need: 2 },
  green: { name: 'Green', c: '#2fe07a', need: 3 },
  blue: { name: 'Blue', c: '#3f8cff', need: 3 },
  white: { name: 'White', c: '#e8f0ff', need: 3 },
};
export const COLOUR_IDS = Object.keys(COLOURS) as Colour[];

/** An LED (LedArt) in one of the colours, with its own gradients. */
export function ColourLed({ colour, glow = 0, see, legs, shape, rays, clear }: {
  colour: Colour; glow?: number; see?: boolean; legs?: [number, number]; shape?: LegShape; rays?: boolean; clear?: boolean;
}) {
  const id = useId().replace(/:/g, '');
  const c = COLOURS[colour].c;
  return (
    <g style={{ ['--led' as string]: c }}>
      <LedDefs id={id} c={c} />
      <LedArt id={id} glow={glow} see={see} legs={legs} shape={shape} rays={rays} clear={clear} />
    </g>
  );
}

/* ---------------------------------------------------------------- the batteries */
export type CellKind = 'coin' | 'aa' | 'nine' | 'lab';
export const CELL_V: Record<Exclude<CellKind, 'lab'>, number> = { coin: 3, aa: 1.5, nine: 9 };
export const CELL_NAME: Record<CellKind, string> = { coin: 'coin cell', aa: 'AA battery', nine: '9 V battery', lab: 'push dial' };

/** What happens in a loop: lit (ok), lit but dim (a resistor on a small push), backwards (blocked), too little push
    (low) or too much flow (pop). */
export type Outcome = 'ok' | 'dim' | 'blocked' | 'low' | 'pop';
export function outcome({ cell, colour, ledFlip = false, cellFlip = false, resistor = false }: {
  cell: Exclude<CellKind, 'lab'>; colour: Colour; ledFlip?: boolean; cellFlip?: boolean; resistor?: boolean;
}): Outcome {
  if (ledFlip !== cellFlip) return 'blocked';
  const need = COLOURS[colour].need;
  if (CELL_V[cell] < need) return 'low';
  if (cell === 'nine') return resistor ? 'ok' : 'pop';
  if (resistor) return need >= 3 ? 'low' : 'dim';   // a coin cell's 3 V, less what the resistor takes
  return 'ok';
}

/* ---------------------------------------------------------------- the loop */
/** Every circuit is drawn in a 360 × 260 box: the battery at the bottom, the LED standing on the top wire, a resistor
    (if any) on the right-hand wire. */
export const VIEW = '0 0 360 260';
const WY = 196, TY = 96, LX = 40, RX = 320;
export const LED_X = 180, LED_Y = 64, LED_S = .9;
const LEG_L = LED_X - 9 * LED_S, LEG_R = LED_X + 9 * LED_S;
export const RES_X = RX, RES_Y = 146;
/** the resistor's spot on the left-hand wire (before the LED, the + side) */
export const RES_LX = LX;
/** where each battery's two ends meet the bottom wire (left, right) */
const ENDS: Record<CellKind, [number, number]> = { coin: [138, 222], aa: [124, 236], nine: [168, 192], lab: [126, 234] };
/** the legs, long and short: both reach the top wire */
const LEGS: [number, number] = [36, (TY - LED_Y) / LED_S - 4];

const around = (a: number, b: number) =>
  `M${a} ${WY}H${LX + 16}Q${LX} ${WY} ${LX} ${WY - 16}V${TY + 16}Q${LX} ${TY} ${LX + 16} ${TY}H${LEG_L}V48H${LEG_R}V${TY}H${RX - 16}Q${RX} ${TY} ${RX} ${TY + 16}V${WY - 16}Q${RX} ${WY} ${RX - 16} ${WY}H${b}`;

/** How a loop looks: lit, dim, backwards (stopped), too little push (stopped), flooding with flow (surge), burnt out,
    or switched off. */
export type Show = 'ok' | 'dim' | 'blocked' | 'low' | 'surge' | 'popped' | 'off';
const SPEED: Record<Show, number> = { ok: 64, dim: 30, surge: 320, blocked: 0, low: 0, popped: 0, off: 0 };
const GLOW: Record<Show, number> = { ok: 1, dim: .42, surge: 1, blocked: 0, low: 0, popped: 0, off: 0 };
export const showOf = (o: Outcome): Show => (o === 'pop' ? 'surge' : o);

/** A battery's + and − badges, over its two ends. */
function Ends({ cell, flip }: { cell: CellKind; flip: boolean }) {
  const [a, b] = ENDS[cell], y = cell === 'nine' ? 174 : 172, dx = cell === 'nine' ? 22 : 4;
  const xs = [a - dx, b + dx];
  return (
    <g className={k.ends}>
      {[0, 1].map(i => {
        const plus = (i === 0) !== flip;
        return (
          <g key={i} className={plus ? k.endPlus : k.endMinus}>
            <circle cx={xs[i]} cy={y} r="9" />
            <text x={xs[i]} y={y + 4.5} textAnchor="middle">{plus ? '+' : '−'}</text>
          </g>
        );
      })}
    </g>
  );
}

/** The battery at the bottom of the loop. `flip` turns it round (+ on the right); a 9 V can't be turned. */
export function LoopCell({ id, cell, flip = false, push = 0 }: { id: string; cell: CellKind; flip?: boolean; push?: number }) {
  if (cell === 'nine') return (
    <g>
      <g transform="translate(133.5 180) scale(.55)"><NineArt id={id} /></g>
      <Ends cell="nine" flip={false} />
    </g>
  );
  if (cell === 'aa') return (
    <g>
      {/* lying down: the kit's AA has + on the right, so it is mirrored to put + on the left */}
      <g transform={flip ? `translate(0 ${WY})` : `translate(360 ${WY}) scale(-1 1)`}><AA id={id} x0={130} len={94} r={14} /></g>
      <rect x="146" y="222" width="68" height="20" rx="10" className={k.cellTag} />
      <text x="180" y="236" textAnchor="middle" className={k.cellTagTxt}>AA · 1.5 V</text>
      <Ends cell="aa" flip={flip} />
    </g>
  );
  if (cell === 'lab') return (
    <g>
      {/* a bench power box: the push dial's reading in its window */}
      <rect x="124" y="176" width="112" height="62" rx="10" className={k.labBox} />
      <rect x="124" y="176" width="112" height="6" rx="3" fill="#fff" opacity=".12" />
      <rect x="136" y="188" width="62" height="28" rx="5" className={k.labScreen} />
      <text x="167" y="208" textAnchor="middle" className={k.labNum}>{push.toFixed(1)} V</text>
      <circle cx="217" cy="202" r="11" className={k.labKnob} />
      <path d="M217 202L217 193" className={k.labTick} style={{ transform: `rotate(${(push / 3) * 270 - 135}deg)`, transformOrigin: '217px 202px' }} />
      <text x="180" y="231" textAnchor="middle" className={k.labName}>PUSH DIAL</text>
      <Ends cell="lab" flip={false} />
    </g>
  );
  // the coin cell, face on, with a solder tab out each side
  return (
    <g>
      <rect x={ENDS.coin[0]} y={WY - 3.5} width="24" height="7" rx="2" fill={`url(#${id}st)`} />
      <rect x={ENDS.coin[1] - 24} y={WY - 3.5} width="24" height="7" rx="2" fill={`url(#${id}st)`} />
      <circle cx="183" cy={WY + 2} r="26" fill="#4c5263" />
      <circle cx="180" cy={WY} r="26" fill={`url(#${id}face)`} />
      <circle cx="180" cy={WY} r="20.5" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.3" />
      <ellipse cx="171" cy={WY - 12} rx="9" ry="4" fill="#fff" opacity=".4" transform={`rotate(-30 171 ${WY - 12})`} />
      <text x="180" y={WY + 6} textAnchor="middle" className={k.coinV}>3 V</text>
      <rect x="140" y="226" width="80" height="20" rx="10" className={k.cellTag} />
      <text x="180" y="240" textAnchor="middle" className={k.cellTagTxt}>coin cell</text>
      <Ends cell="coin" flip={flip} />
    </g>
  );
}

/** The usual resistor's bands: orange, orange, brown, gold (330 Ω). */
export const BANDS_330 = ['#ff8a1c', '#ff8a1c', '#8a4b1e', '#e2b64a'];

/** A real resistor standing up: a beige body with its colour bands (`bands`, read from the top; by default orange,
    orange, brown, gold: 330 Ω). `warm` shows heat coming off it. `flip` turns it end over end (the gold band comes to
    the top): it works just the same. Centred on (x, y). */
export function ResistorArt({ x, y, warm = false, s = 1, bands = BANDS_330, flip = false }: {
  x: number; y: number; warm?: boolean; s?: number; bands?: readonly string[]; flip?: boolean;
}) {
  const last = bands.length - 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className={k.res}>
      <g className={k.resTurn} style={{ transform: flip ? 'rotate(180deg)' : 'none' }}>
        <path d="M0 -30V30" className={k.resLead} />
        <path d="M-8 -16Q-8 -21 -3 -21H3Q8 -21 8 -16V16Q8 21 3 21H-3Q-8 21 -8 16Z" className={k.resBody} />
        {bands.map((c, i) => <rect key={i} x="-8" y={i === last ? 11 : -13 + i * (last > 3 ? 5 : 7)} width="16" height={last > 3 ? 3.4 : 4} fill={c} />)}
        <path d="M-8 -16Q-8 -21 -3 -21H3Q8 -21 8 -16V16Q8 21 3 21H-3Q-8 21 -8 16Z" className={k.resSheen} />
      </g>
      {warm && [0, 1, 2].map(i => <path key={i} d={`M${14 + i * 7} 8q-4 -6 0 -12q4 -6 0 -12`} className={k.resHeat} style={{ ['--i' as string]: i }} />)}
    </g>
  );
}

/** A battery, an LED (any colour, either way round) and maybe a resistor, in one loop; the charges flow (or stand
    still) as `show` says. `resistor` 'gap' draws an empty dashed spot where one could go. `legs` overrides the LED's
    leg lengths (cut legs). `glow` and `speed` override the look for a push dial. Draw inside an svg with viewBox VIEW. */
export function LedCircuit({ cell, cellFlip = false, colour = 'red', ledFlip = false, resistor = false, show, legs, push, glow, speed, dots = 22, children,
  resSide = 'right', bands, resFlip = false, resWarm }: {
  cell: CellKind; cellFlip?: boolean; colour?: Colour; ledFlip?: boolean; resistor?: boolean | 'gap'; show: Show;
  legs?: [number, number]; push?: number; glow?: number; speed?: number; dots?: number; children?: React.ReactNode;
  /** which wire the resistor (or its empty spot) is on: the right one, after the LED (the − side), or the left one,
      before it (the + side). The flow is the same either way. */
  resSide?: 'right' | 'left';
  /** the resistor's colour bands (default 330 Ω), whether it is turned end over end, and whether it is warm (default:
      lit on 9 V) */
  bands?: readonly string[]; resFlip?: boolean; resWarm?: boolean;
}) {
  const id = useId().replace(/:/g, '');
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<(SVGCircleElement | null)[]>([]);
  const v = (speed ?? SPEED[show]) * (cellFlip ? -1 : 1);
  const live = useRef(v); live.current = v;
  const [a, b] = ENDS[cell];
  useEffect(() => {
    const el = path.current; if (!el) return;
    return runFlow(el, dot.current, () => live.current, (c, s, L) => {
      const moving = live.current !== 0;
      c.style.opacity = s < 6 || s > L - 6 ? '0' : '1';
      c.style.fill = !moving ? '#8f88b8' : Math.abs(live.current) > 150 ? '#fff4c2' : '#ffd54a';
      c.setAttribute('r', Math.abs(live.current) > 150 ? '5' : '4.2');
    });
  }, [cell]);
  const lit = glow ?? GLOW[show];
  const gap = resistor === 'gap', left = resSide === 'left', rx = left ? LX : RX;
  return (
    <g className={`${k.circuit} ${show === 'surge' ? k.surging : ''}`}>
      <Shades id={id} />
      {/* the wire, drawn in pieces round the LED's legs (and round an empty resistor spot) */}
      {gap && left ? <>
        <path d={`M${a} ${WY}H${LX + 16}Q${LX} ${WY} ${LX} ${WY - 16}V${RES_Y + 26}`} className={p.wire} />
        <path d={`M${LX} ${RES_Y - 26}V${TY + 16}Q${LX} ${TY} ${LX + 16} ${TY}H${LEG_L}`} className={p.wire} />
      </> : <path d={`M${a} ${WY}H${LX + 16}Q${LX} ${WY} ${LX} ${WY - 16}V${TY + 16}Q${LX} ${TY} ${LX + 16} ${TY}H${LEG_L}`} className={p.wire} />}
      <path d={`M${LEG_R} ${TY}H${RX - 16}Q${RX} ${TY} ${RX} ${TY + 16}V${gap && !left ? RES_Y - 26 : WY - 16}${gap && !left ? '' : `Q${RX} ${WY} ${RX - 16} ${WY}H${b}`}`} className={p.wire} />
      {gap && !left && <path d={`M${RX} ${RES_Y + 26}V${WY - 16}Q${RX} ${WY} ${RX - 16} ${WY}H${b}`} className={p.wire} />}
      <path ref={path} d={around(a, b)} fill="none" stroke="none" key={cell} />
      {Array.from({ length: dots }, (_, i) => <circle key={i} ref={c => { dot.current[i] = c; }} r="4.2" cx={a} cy={WY} className={p.dot} />)}

      {resistor === true && <ResistorArt x={rx} y={RES_Y} warm={resWarm ?? (show === 'ok' && cell === 'nine')} bands={bands} flip={resFlip} />}
      {gap && <g className={k.resGap}><rect x={rx - 13} y={RES_Y - 26} width="26" height="52" rx="8" /><text x={rx} y={RES_Y + 5} textAnchor="middle">?</text></g>}

      <LoopCell id={id} cell={cell} flip={cellFlip} push={push} />

      {/* the LED: turning it round is a flip about its middle */}
      <g className={k.ledSpot} style={{ transform: `translate(${LED_X}px, ${LED_Y}px) scale(${ledFlip ? -LED_S : LED_S}, ${LED_S})` }}>
        <ColourLed colour={colour} glow={lit} legs={legs ?? LEGS} />
        {show === 'popped' && (
          <g className={k.burnt}>
            <path d="M-21 -4V-44A21 21 0 0 1 21 -44V-4Z" />
            <rect x="8.5" y="-31" width="5" height="4" rx=".6" className={k.deadChip} />
            <path d="M-8 -54l6 9-5 6 7 9M10 -58l-3 8 5 4" className={k.crack} />
          </g>
        )}
      </g>
      {show === 'surge' && <circle cx={LED_X} cy={LED_Y - 36} r="70" className={k.flare} />}
      {show === 'popped' && (
        <g className={k.smokeAt}>
          {[0, 1, 2, 3].map(i => <circle key={i} cx={LED_X - 6 + i * 5} cy={LED_Y - 52} r={6 + i} className={k.smoke} style={{ ['--i' as string]: i }} />)}
          {Array.from({ length: 8 }, (_, i) => { const t = (i / 8) * Math.PI * 2; return <circle key={`b${i}`} cx={LED_X} cy={LED_Y - 36} r="2.6" className={k.bit} style={{ ['--dx' as string]: `${Math.cos(t) * 44}px`, ['--dy' as string]: `${Math.sin(t) * 44}px` }} />; })}
        </g>
      )}
      {show === 'blocked' && (
        <g className={k.stop}>
          <circle cx={LED_X + 44} cy={TY - 14} r="12" /><path d={`M${LED_X + 39} ${TY - 19}l10 10M${LED_X + 49} ${TY - 19}l-10 10`} />
        </g>
      )}
      {children}
    </g>
  );
}

/* ---------------------------------------------------------------- the flow meter */
const SEG = ['#2fe07a', '#2fe07a', '#2fe07a', '#2fe07a', '#2fe07a', '#2fe07a', '#ffc933', '#ffc933', '#ff3d4f', '#ff3d4f'];
/** How much flow there is, as a bar graph of ten little LEDs (green, then yellow, then red), with a word for it.
    `level` 0 (none) to 1 (the top); more than 1 is far too much and the bar flashes. `x`, `y` is its top left. */
export function FlowBar({ x, y, level, w = 132 }: { x: number; y: number; level: number; w?: number }) {
  const gap = 3, sw = (w - gap * 9) / 10, over = level > 1;
  const word = level <= 0 ? 'none' : over ? 'too much!' : level > .6 ? 'a lot' : 'safe';
  return (
    <g className={`${k.flowBar} ${over ? k.flowOver : ''}`}>
      <rect x={x - 10} y={y - 24} width={w + 20} height="50" rx="11" className={k.flowPanel} />
      <text x={x} y={y - 8} className={k.flowName}>FLOW</text>
      <text x={x + w} y={y - 8} textAnchor="end" className={over ? k.flowBad : level > .6 ? k.flowWarn : k.flowOk}>{word}</text>
      {SEG.map((c, i) => (
        <rect key={i} x={x + i * (sw + gap)} y={y} width={sw} height="14" rx="2.5" className={`${k.seg} ${level * 10 > i + .01 ? k.segOn : ''}`}
          style={{ ['--c' as string]: c, ['--i' as string]: i }} />
      ))}
    </g>
  );
}

/* ---------------------------------------------------------------- little pictures for check options (140 × 96) */
/** A tiny loop: a battery at the bottom (coin or 9 V), an LED on the top wire, maybe a resistor on the right. */
export function MiniLed({ id, cell = 'coin', flip = false, resistor = false, state }: {
  id: string; cell?: 'coin' | 'nine'; flip?: boolean; resistor?: boolean; state: 'on' | 'off' | 'burnt';
}) {
  const on = state === 'on';
  return (
    <g>
      <LedDefs id={id} c={COLOURS.red.c} />
      <Shades id={id} />
      <rect x="24" y="30" width="92" height="48" rx="10" className={`${k.miniWire} ${on ? k.miniLive : ''}`} />
      {resistor && <g transform="translate(116 54) scale(.45)"><ResistorArt x={0} y={0} /></g>}
      {cell === 'coin' ? (
        <g>
          <circle cx="70" cy="78" r="13" fill={`url(#${id}face)`} stroke="#4c5263" strokeWidth="1.5" />
          <text x="70" y="81" textAnchor="middle" className={k.miniV}>3 V</text>
        </g>
      ) : (
        <g transform="translate(53 69) scale(.2)"><NineArt id={id} /></g>
      )}
      <text x="44" y="72" textAnchor="middle" className={k.miniPlus}>+</text>
      <g transform={`translate(70 25) scale(${flip ? -.3 : .3} .3)`} style={{ ['--led' as string]: COLOURS.red.c }}>
        <LedArt id={id} glow={on ? 1 : 0} legs={[16, 14]} />
        {state === 'burnt' && <g className={k.burnt}><path d="M-21 -4V-44A21 21 0 0 1 21 -44V-4Z" /><path d="M-8 -54l6 9-5 6 7 9" className={k.crack} /></g>}
      </g>
      {state === 'burnt' && [0, 1, 2].map(i => <circle key={i} cx={66 + i * 5} cy="6" r={3 + i} className={k.miniSmoke} style={{ ['--i' as string]: i }} />)}
    </g>
  );
}
