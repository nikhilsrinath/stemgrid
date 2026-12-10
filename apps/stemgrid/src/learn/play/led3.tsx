'use client';

/* LED Land lesson 2, Long leg to plus: the LED as a one-way door in a real loop (told), how to find + when the legs
   are cut (told), the flip lab (turn the LED, turn the battery) and fix-the-lights. Drawn with the circuit kit
   (ledkit.tsx), so the physics is the kit's: charges flow from the battery's +, and only get through an LED from its
   long leg to its short one. Backwards, it stays dark and comes to no harm; turned round, it works.

   The clues when the legs are cut the same length, kept true:
   - the rim of a 5 mm LED has a flat edge on the − (short leg, cathode) side
   - inside, the − leg's post is the big flag-shaped piece (the anvil, holding the chip); the + post is the thin one.
     That is true of almost every LED, so Max says "almost always" */

import { useEffect, useId, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { DockIcon, reduced, type Task } from './kit';
import { LedArt, LedDefs } from './led';
import { COLOURS, LedCircuit, MiniLed, VIEW, outcome, type Colour } from './ledkit';
import p from './play.module.css';
import m from './led3.module.css';

/* ---------------------------------------------------------------- 1. the one-way door, in a loop */
/** A coin cell and a red LED in a loop. Beat 0: it shines (long leg on the + side). Beat 1: a close-up of its symbol:
    the charges go the way the triangle points. Beat 2: the LED turns round: every charge stops (they meet the bar),
    and it goes dark. Beat 3: turned back, it lights again: nothing was broken. */
export function LedFlipStory({ beat }: { beat: number }) {
  const stage = Math.min(beat, 3);
  const flipped = stage === 2;
  useEffect(() => {
    if (stage === 1) sfx.twinkle();
    if (stage === 2 || stage === 3) {
      sfx.turn();
      const t = setTimeout(() => (stage === 2 ? sfx.unclick() : sfx.hum()), 700);
      return () => clearTimeout(t);
    }
  }, [stage]);
  return (
    <div className={p.scene}>
      <svg viewBox={VIEW} className={`${p.svg} ${m.big}`} role="img"
        aria-label={['A coin cell and a red LED in a loop: the long leg is on the + side and it shines',
          'Close up, the LED’s symbol: charges flow the way its triangle points',
          'The LED turned round: the charges stop at the bar and it goes dark',
          'Turned back again, it shines: nothing was broken'][stage]}>
        <LedCircuit cell="coin" colour="red" ledFlip={flipped} show={flipped ? 'blocked' : 'ok'}>
          {stage === 0 && (
            <g className={m.tags}>
              <Tag x={92} y={44} text="long leg" to={[171, 92]} />
              <Tag x={78} y={226} text="+ end" to={[132, 178]} d={1} />
            </g>
          )}
          {(stage === 1 || stage === 2) && <Door back={flipped} />}
          {stage === 3 && <g className={m.again}><rect x="104" y="124" width="152" height="34" rx="17" /><text x="180" y="146" textAnchor="middle">✓ Works again!</text></g>}
        </LedCircuit>
      </svg>
    </div>
  );
}

/** A tag with a leader line to the thing it names (`to`); fades in after `d` beats of delay. */
function Tag({ x, y, text, to, d = 0 }: { x: number; y: number; text: string; to: [number, number]; d?: number }) {
  const w = text.length * 7 + 24;
  return (
    <g className={m.tag} style={{ ['--d' as string]: d }}>
      <path d={`M${x} ${y}L${to[0]} ${to[1]}`} /><circle cx={to[0]} cy={to[1]} r="3.5" />
      <rect x={x - w / 2} y={y - 12} width={w} height="24" rx="12" />
      <text x={x} y={y + 4.5} textAnchor="middle">{text}</text>
    </g>
  );
}

/** The close-up in the middle of the loop: the LED's symbol with charges arriving from the + side. Right way round
    they stream through; `back` (the LED turned round) and they bounce off the bar. */
function Door({ back }: { back: boolean }) {
  return (
    <g className={m.door} key={String(back)} transform="translate(0 -10)">
      <rect x="92" y="112" width="176" height="60" rx="14" className={m.doorBox} />
      <path d="M104 138H256" className={m.doorWire} />
      {back ? <>
        <path d="M200 120V156L166 138Z" className={m.doorTri} /><path d="M164 119V157" className={m.doorBar} />
      </> : <>
        <path d="M162 120V156L196 138Z" className={m.doorTri} /><path d="M198 119V157" className={m.doorBar} />
      </>}
      {[0, 1, 2].map(i => <circle key={i} cx="106" cy="138" r="4.5" className={back ? m.bounce : m.through} style={{ ['--i' as string]: i }} />)}
      <text x="180" y="167" textAnchor="middle" className={back ? m.noTxt : m.okTxt}>{back ? '✕ the bar stops them' : '✓ the way the arrow points'}</text>
    </g>
  );
}

/* ---------------------------------------------------------------- 2. legs cut: find + anyway */
const CX = 200, CY = 100, CS = 1.5;
const at = (x: number, y: number) => [CX + x * CS, CY + y * CS] as const;

/** A big red LED. Beat 0: long leg +, short leg −. Beat 1: snip! The legs are cut the same length, and the bits fall
    away: which is which? Beat 2: clue 1, the flat edge on the rim is on the − side. Beat 3: clue 2, see inside: the
    big flag-shaped post is −, the thin one +; so the left leg is +. */
export function LedClues({ beat }: { beat: number }) {
  const id = useId().replace(/:/g, '');
  const stage = Math.min(beat, 3);
  useEffect(() => {
    if (stage === 1) { const t = setTimeout(() => sfx.snap(), 450); return () => clearTimeout(t); }
    if (stage >= 2) sfx.pick();
  }, [stage]);
  const cut = stage >= 1;
  const [fx, fy] = at(21, 0), [ax, ay] = at(13, -22);
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 272" className={`${p.svg} ${m.big}`} role="img"
        aria-label={['An LED: the long leg is +, the short leg −', 'Its legs are cut the same length: which is which?',
          'Clue 1: the flat edge on the rim is on the − side', 'Clue 2: inside, the big flag-shaped post is on the − side, so the other leg is +'][stage]}>
        <LedDefs id={id} c={COLOURS.red.c} />
        <ellipse cx={CX} cy="262" rx="70" ry="6" className={p.ground} />
        <g transform={`translate(${CX} ${CY}) scale(${CS})`} style={{ ['--led' as string]: COLOURS.red.c }}>
          <LedArt id={id} glow={.3} see={stage >= 3} legs={cut ? [64, 64] : [106, 88]} />
        </g>
        {/* the snip: scissors close at the cut and the two cut-off bits fall */}
        {stage === 1 && <>
          <g className={m.scissors} transform={`translate(${CX} ${CY + 68 * CS})`}>
            <path d="M-44 -6L22 2M-44 6L22 -2" />
            <circle cx="-52" cy="-9" r="7" /><circle cx="-52" cy="9" r="7" />
          </g>
          <g className={m.fall}><path d={`M${CX - 9 * CS} ${CY + 68 * CS}V${CY + 110 * CS}`} /></g>
          <g className={`${m.fall} ${m.fall2}`}><path d={`M${CX + 9 * CS} ${CY + 68 * CS}V${CY + 92 * CS}`} /></g>
          <g className={m.which}><text x={CX} y="256" textAnchor="middle">Which one is + ?</text></g>
        </>}
        {stage === 0 && <>
          <Tag x={96} y={214} text="long leg = +" to={[CX - 9 * CS, 210]} />
          <Tag x={306} y={196} text="short leg = −" to={[CX + 9 * CS, 196]} d={1} />
        </>}
        {stage >= 2 && <>
          <circle cx={fx} cy={fy} r="13" className={p.spot} />
          <Tag x={318} y={116} text="flat edge = −" to={[fx + 4, fy]} />
        </>}
        {stage >= 3 && <>
          <circle cx={ax} cy={ay} r="16" className={p.spot} />
          <Tag x={318} y={34} text="big flag = −" to={[ax + 6, ay - 6]} />
          <g className={m.verdict}>
            <text x={CX - 9 * CS} y="236" textAnchor="middle" className={m.plusTxt}>+</text>
            <text x={CX + 9 * CS} y="236" textAnchor="middle" className={m.minusTxt}>−</text>
          </g>
        </>}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. the flip lab */
type Flips = { led: boolean; cell: boolean };
const key = (f: Flips) => `${+f.led}${+f.cell}`;

/** A coin cell and a red LED, put in backwards. Two buttons: turn the LED round, turn the battery round. Find two
    ways to make it light (LED and battery both as they started turned, or both turned): what matters is only that
    the long leg is on the + side. Done when both are found. */
export function FlipLab({ onTask }: { onTask?: Task }) {
  const [f, setF] = useState<Flips>({ led: true, cell: false });
  const [found, setFound] = useState<string[]>([]);
  const told = useRef(false);
  const task = useRef(onTask); task.current = onTask;
  const lit = f.led === f.cell;
  useEffect(() => {
    if (!lit || found.includes(key(f))) return;
    const t = setTimeout(() => {
      sfx.match();
      const next = [...found, key(f)]; setFound(next);
      if (next.length === 2 && !told.current) { told.current = true; setTimeout(() => { sfx.twinkle(); task.current?.(true); }, 700); }
    }, reduced() ? 0 : 700);
    return () => clearTimeout(t);
  }, [lit, f, found]);
  const turn = (what: 'led' | 'cell') => { sfx.turn(); setF(x => ({ ...x, [what]: !x[what] })); };
  // the hand points at the turn that leads to the way not yet found
  const goal: Flips | null = found.length >= 2 ? null : found.includes('00') ? { led: true, cell: true } : { led: false, cell: false };
  const next = !goal ? null : f.cell !== goal.cell ? 'cell' : f.led !== goal.led ? 'led' : null;
  return (
    <div className={p.scene}>
      <svg viewBox={VIEW} className={p.svg} role="img"
        aria-label={`${lit ? 'The LED shines' : 'The LED is dark'}: its long leg is on the ${lit ? '+' : '−'} side`}>
        <LedCircuit cell="coin" colour="red" ledFlip={f.led} cellFlip={f.cell} show={lit ? 'ok' : 'blocked'} />
      </svg>
      <div className={m.ways} aria-live="polite">
        {[0, 1].map(i => <span key={i} className={found[i] ? m.wayOn : ''}>{found[i] ? `✓ Way ${i + 1}` : `Way ${i + 1}?`}</span>)}
      </div>
      <div className={p.dock} role="group" aria-label="Turn things round">
        <button type="button" className={p.dockBtn} onClick={() => turn('led')} {...(next === 'led' ? { 'data-hint': '' } : {})}>
          <DockIcon name="back" /><span><b>Turn LED</b>round</span>
        </button>
        <button type="button" className={p.dockBtn} onClick={() => turn('cell')} {...(next === 'cell' ? { 'data-hint': '' } : {})}>
          <DockIcon name="back" /><span><b>Turn battery</b>round</span>
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. fix the lights */
type Lamp = { colour: Colour; cell: boolean; led: boolean };
const LEVELS: Record<number, Lamp[]> = {
  1: [
    { colour: 'red', cell: false, led: true }, { colour: 'yellow', cell: true, led: true },
    { colour: 'green', cell: true, led: false }, { colour: 'blue', cell: false, led: false },
  ],
  2: [
    { colour: 'white', cell: true, led: false }, { colour: 'red', cell: false, led: true },
    { colour: 'blue', cell: true, led: true }, { colour: 'yellow', cell: false, led: true },
  ],
};
const CUT: [number, number] = [31.6, 31.6];

/** An LED seen from above: a circle with a flat side, on the − side (the right when the long leg is on the left). */
function TopView({ x, y, flip, colour }: { x: number; y: number; flip: boolean; colour: Colour }) {
  const s = flip ? -1 : 1;
  return (
    <g className={m.top} transform={`translate(${x} ${y})`}>
      <circle r="30" className={m.topLens} />
      <path d={`M${17 * s} -14A22 22 0 1 ${flip ? 1 : 0} ${17 * s} 14Z`} fill={COLOURS[colour].c} className={m.topDome} />
      <path d={`M${17 * s} -14V14`} className={m.topFlat} />
      <text y="46" textAnchor="middle" className={m.topTxt}>from above</text>
    </g>
  );
}

/** Four little loops, each a coin cell and an LED; some LEDs are in backwards. Tap one to turn it round, until all
    four shine. Level 2 has the legs cut the same length: a view from above shows each LED's flat edge (the − side).
    Turning one that was already lit is a wrong move. */
export function LedFix({ level, onTask }: { level: number; onTask?: Task }) {
  const set = LEVELS[level] ?? LEVELS[1];
  const [led, setLed] = useState(set.map(x => x.led));
  const [msg, setMsg] = useState('');
  const wrongs = useRef(0), told = useRef(false);
  const task = useRef(onTask); task.current = onTask;
  const lit = set.map((x, i) => outcome({ cell: 'coin', colour: x.colour, ledFlip: led[i], cellFlip: x.cell }) === 'ok');
  const all = lit.every(Boolean);
  useEffect(() => {
    if (!all || told.current) return;
    told.current = true;
    const t = setTimeout(() => { sfx.fanfare(); task.current?.(wrongs.current === 0); }, 800);
    return () => clearTimeout(t);
  }, [all]);
  const tap = (i: number) => {
    if (all) return;
    sfx.turn();
    if (lit[i]) {
      wrongs.current += 1; setTimeout(() => sfx.wrong(), 300);
      setMsg(level === 2 ? 'That one was already lit: its flat edge was on the − side.' : 'That one was already lit: its long leg was on +.');
    } else { setMsg(''); setTimeout(() => sfx.hum(), 650); }
    setLed(l => l.map((v, j) => (j === i ? !v : v)));
  };
  const first = lit.findIndex(x => !x);
  return (
    <div className={p.scene}>
      <div className={m.grid}>
        {set.map((x, i) => (
          <button key={i} type="button" data-key={i + 1} className={`${m.card} ${lit[i] ? m.cardOn : ''}`} onClick={() => tap(i)}
            {...(i === first ? { 'data-hint': '', 'data-hint-late': '' } : {})}
            aria-label={`${COLOURS[x.colour].name} LED: ${lit[i] ? 'shining' : 'dark'}. Tap to turn it round`}>
            <svg viewBox={VIEW} aria-hidden="true">
              <LedCircuit cell="coin" colour={x.colour} ledFlip={led[i]} cellFlip={x.cell} show={lit[i] ? 'ok' : 'off'} dots={14} legs={level === 2 ? CUT : undefined}>
                {level === 2 && <TopView x={300} y={46} flip={led[i]} colour={x.colour} />}
              </LedCircuit>
            </svg>
          </button>
        ))}
      </div>
      <p className={p.hintText} role="status" aria-live="polite">{msg || `${lit.filter(Boolean).length} of ${set.length} shining`}</p>
    </div>
  );
}

/* ---------------------------------------------------------------- little pictures for check options */
/** A circuit map: a battery symbol on the left (long plate +, at the top) and an LED symbol on the top wire, its
    triangle pointing round the loop from + (it lights) or against it (it doesn't). */
function MapPic({ on }: { on: boolean }) {
  return (
    <g className={m.map}>
      <path d="M24 44V22H60M84 22H116V78H24V56" />
      <path d="M13 44H35" className={m.plate} /><path d="M18 56H30" className={m.plateShort} />
      <text x="8" y="41" className={m.mapPlus}>+</text>
      {on ? <>
        <path d="M60 12V32L78 22Z" className={m.mapTri} /><path d="M80 11V33" />
        <path d="M60 22H62" />
        <g className={m.mapRays}><path d="M72 9L80 1M80 13L88 5" /><path d="M75 1H80V6M83 5H88V10" /></g>
      </> : <>
        <path d="M82 12V32L64 22Z" className={m.mapTri} /><path d="M62 11V33" />
        <path d="M82 22H84" />
      </>}
    </g>
  );
}

export const LED3_PICS = {
  ledOn: () => <MiniLed id="l3on" state="on" />,
  ledBack: () => <MiniLed id="l3back" flip state="off" />,
  mapOn: () => <MapPic on />,
  mapBack: () => <MapPic on={false} />,
};
