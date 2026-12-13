'use client';

/* LED Land lesson 4, Too much push: pop!: a red LED swapped from a coin cell onto 9 V (told: the flow floods, it
   flares and burns out for good), what holds the flow back (told: a resistor, and a coin cell's own insides), the pop
   lab (try every battery, with and without a resistor) and the rescue (two resistors for the LEDs that need them).
   Drawn with the circuit kit (ledkit.tsx); the physics is its `outcome`.

   Kept true at a child's level:
   - once its hill is climbed an LED doesn't hold the flow back at all: more push past the hill means far more flow.
     9 V is 7 V more than a red LED needs, a 9 V battery can give a big flow, and the chip overheats and burns out
   - a burnt-out LED is broken inside: turning it round or waiting doesn't bring it back
   - a resistor in the loop holds the flow back: it takes the extra push (on 9 V about 7 V, the LED keeps its 2 V)
     and turns it into a little warmth
   - a coin cell's insides only let a small flow out (it has a holder-back built in), so an LED on one is safe
   - the flow is the same all the way round a loop, so the charges don't slow down at the resistor: they all go
     slower */

import { useEffect, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { DockIcon, reduced, type Task } from './kit';
import { FlowBar, LedCircuit, MiniLed, RES_X, RES_Y, ResistorArt, VIEW, outcome, showOf, type Colour, type Show } from './ledkit';
import p from './play.module.css';
import m from './led5.module.css';

/** Tweens the flow meter's level. */
function useLevel(target: number, ms = 1100) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (reduced()) { setV(target); from.current = target; return; }
    const a = from.current, t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms), x = a + (target - a) * (k * k * (3 - 2 * k));
      setV(x); from.current = x;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

/** A bar of the battery's push, split into what each part takes (left to right). */
function Split({ parts }: { parts: { v: number; label: string; c: string }[] }) {
  const total = parts.reduce((s, x) => s + x.v, 0), W = 168, X = 96;
  let x = X;
  return (
    <g className={m.split}>
      <rect x="84" y="102" width="192" height="64" rx="12" className={m.splitBox} />
      <text x={X} y="118" className={m.splitName}>THE {total} V PUSH</text>
      {parts.map((q, i) => {
        const w = (q.v / total) * W, x0 = x; x += w;
        return (
          <g key={i} className={m.piece} style={{ ['--i' as string]: i, ['--c' as string]: q.c }}>
            <rect x={x0 + (i ? 1.5 : 0)} y="126" width={w - (i ? 1.5 : 0)} height="16" rx="4" />
            <text x={x0 + w / 2} y="157" textAnchor="middle">{q.v} V {q.label}</text>
          </g>
        );
      })}
    </g>
  );
}

/* ---------------------------------------------------------------- 1. pop! */
/** A red LED on a coin cell, glowing safely (flow meter green). Beat 1: the coin cell is swapped for a 9 V battery:
    the charges rush, the meter shoots into the red, the LED flares and shakes. Beat 2: pop! It burns out: smoke, a
    cracked dome, every charge stopped. Beat 3: why: of the 9 V push the LED needs 2 V, and the other 7 V all goes into
    flow. */
export function LedPop({ beat }: { beat: number }) {
  const stage = Math.min(beat, 3);
  const show: Show = stage === 0 ? 'ok' : stage === 1 ? 'surge' : 'popped';
  const level = useLevel(stage === 0 ? .45 : stage === 1 ? 1.3 : 0, stage === 2 ? 250 : 1100);
  useEffect(() => {
    if (stage === 1) { sfx.snap(); const ts = [setTimeout(() => sfx.charge(2), 250), setTimeout(() => sfx.zap(), 900)]; return () => ts.forEach(clearTimeout); }
    if (stage === 2) sfx.pop();
  }, [stage]);
  return (
    <div className={p.scene}>
      <svg viewBox={VIEW} className={`${p.svg} ${m.big}`} role="img"
        aria-label={['A red LED on a 3 V coin cell glows safely: the flow is small', 'On a 9 V battery the flow floods: the LED flares, far too bright',
          'Pop! The LED has burnt out, and the flow has stopped', 'The LED needs 2 V of the 9 V push; the other 7 V is far too much'][stage]}>
        <LedCircuit cell={stage === 0 ? 'coin' : 'nine'} colour="red" show={show}>
          {stage < 3 && <FlowBar x={114} y={124} level={level} />}
          {stage === 2 && <g className={m.badge}><rect x="104" y="150" width="152" height="22" rx="11" /><text x="180" y="165" textAnchor="middle">burnt out for good</text></g>}
          {stage === 3 && <Split parts={[{ v: 2, label: 'LED', c: '#2fe07a' }, { v: 7, label: 'too much!', c: '#ff3d4f' }]} />}
        </LedCircuit>
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. hold it back */
/** A red LED on 9 V with a resistor in the loop, glowing safely. Beat 1: the resistor, spotlit: it holds the flow back
    and gets a little warm. Beat 2: the push, split: the resistor takes 7 V, the LED its 2 V. Beat 3: a coin cell needs
    no resistor: it has a holder-back built in, so the flow stays small. */
export function HoldBack({ beat }: { beat: number }) {
  const stage = Math.min(beat, 3);
  const coin = stage === 3;
  useEffect(() => {
    if (stage === 1) sfx.pick();
    if (stage === 2) sfx.match();
    if (stage === 3) sfx.snap();
  }, [stage]);
  return (
    <div className={p.scene}>
      <svg viewBox={VIEW} className={`${p.svg} ${m.big}`} role="img"
        aria-label={['A red LED and a resistor on a 9 V battery: it glows, and the flow is safe', 'The resistor holds the flow back, and gets a little warm',
          'Of the 9 V push the resistor takes 7 V and the LED gets its 2 V', 'A coin cell has a holder-back built in: no resistor needed'][stage]}>
        <LedCircuit cell={coin ? 'coin' : 'nine'} colour="red" resistor={!coin} show="ok">
          {stage !== 2 && <FlowBar x={114} y={124} level={.45} />}
          {stage === 1 && <>
            <circle cx={RES_X} cy={RES_Y} r="30" className={p.spot} />
            <g className={m.tag}><path d={`M${RES_X - 30} ${RES_Y + 16}L262 224`} /><rect x="196" y="212" width="132" height="24" rx="12" /><text x="262" y="228" textAnchor="middle">resistor: holds back</text></g>
          </>}
          {stage === 2 && <Split parts={[{ v: 7, label: 'resistor', c: '#ffb020' }, { v: 2, label: 'LED', c: '#2fe07a' }]} />}
          {coin && (
            <g className={m.inside}>
              <circle cx="180" cy="196" r="21" className={m.insideLens} />
              <path d="M164 196h5l3 -7 5 14 5 -14 5 14 3 -7h5" className={m.insideZig} />
              <g className={m.tag}><rect x="236" y="216" width="112" height="24" rx="12" /><text x="292" y="232" textAnchor="middle">built-in holder-back</text></g>
            </g>
          )}
        </LedCircuit>
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. the pop lab */
type Seen = 'low' | 'coin' | 'pop' | 'res';
const SEEN: { id: Seen; text: string }[] = [
  { id: 'coin', text: 'Coin cell: safe' }, { id: 'low', text: 'AA: too little push' },
  { id: 'pop', text: '9 V: pop!' }, { id: 'res', text: '9 V + resistor: safe' },
];
type Cell = 'aa' | 'coin' | 'nine';
const CELL_BTN: { id: Cell; v: string; name: string }[] = [{ id: 'aa', v: '1.5 V', name: 'AA' }, { id: 'coin', v: '3 V', name: 'Coin cell' }, { id: 'nine', v: '9 V', name: 'Battery' }];
const FLOW: Record<Show, number> = { ok: .45, dim: .2, surge: 1.3, blocked: 0, low: 0, popped: 0, off: 0 };

/** A red LED with three batteries to try and a resistor to put in or take out. Find all four results: too little
    push, a safe glow on the coin cell, a pop on 9 V, and a safe glow on 9 V with the resistor. A burnt LED is swapped
    for a new one at the next change. */
export function PopLab({ onTask }: { onTask?: Task }) {
  const [cell, setCell] = useState<Cell>('coin');
  const [res, setRes] = useState(false);
  const [burn, setBurn] = useState<'no' | 'surge' | 'popped'>('no');
  const [seen, setSeen] = useState<Seen[]>([]);
  const told = useRef(false);
  const task = useRef(onTask); task.current = onTask;
  const o = outcome({ cell, colour: 'red', resistor: res });
  const show: Show = burn === 'popped' ? 'popped' : burn === 'surge' ? 'surge' : o === 'pop' ? 'off' : showOf(o);
  const level = useLevel(FLOW[show], show === 'surge' ? 700 : 400);
  const see = (s: Seen) => setSeen(x => {
    if (x.includes(s)) return x;
    sfx.match();
    const next = [...x, s];
    if (next.length === SEEN.length && !told.current) { told.current = true; setTimeout(() => { sfx.fanfare(); task.current?.(true); }, 1000); }
    return next;
  });
  useEffect(() => {
    const ts: ReturnType<typeof setTimeout>[] = [];
    if (o === 'pop') {
      setBurn('surge'); sfx.charge(2);
      ts.push(setTimeout(() => { setBurn('popped'); sfx.pop(); }, reduced() ? 200 : 900));
      ts.push(setTimeout(() => see('pop'), reduced() ? 400 : 1500));
    } else {
      ts.push(setTimeout(() => {
        if (cell === 'aa') see('low');
        else if (cell === 'coin' && !res) see('coin');
        else if (cell === 'nine' && res) see('res');
      }, 900));
    }
    return () => ts.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cell, res]);
  const change = (c: Cell, r: boolean) => {
    if (c === cell && r === res) return;
    if (burn !== 'no') setBurn('no');            // a new LED goes in
    sfx.snap();
    setCell(c); setRes(r);
    if (outcome({ cell: c, colour: 'red', resistor: r }) !== 'pop' && c !== 'aa') setTimeout(() => sfx.hum(), 120);
  };
  const want = SEEN.find(s => !seen.includes(s.id))?.id;
  const hint = want === 'low' ? 'aa' : want === 'coin' ? (res ? 'res' : 'coin') : want === 'pop' ? (res ? 'res' : 'nine') : want === 'res' ? (cell !== 'nine' ? 'nine' : res ? null : 'res') : null;
  return (
    <div className={p.scene}>
      <svg viewBox={VIEW} className={p.svg} role="img"
        aria-label={show === 'popped' ? 'The LED has burnt out' : show === 'surge' ? 'Far too much flow: the LED flares' : show === 'ok' ? 'The LED glows safely' : show === 'dim' ? 'The LED glows dimly' : 'The LED is dark: too little push'}>
        <LedCircuit key={burn === 'no' ? 'fresh' : 'same'} cell={cell} colour="red" resistor={res} show={show}>
          <FlowBar x={114} y={124} level={level} />
        </LedCircuit>
      </svg>
      <div className={m.seen} aria-live="polite">
        {SEEN.map(s => <span key={s.id} className={seen.includes(s.id) ? (s.id === 'pop' ? m.seenBad : m.seenOn) : ''}>{seen.includes(s.id) ? `✓ ${s.text}` : `${s.text.split(':')[0]}: ?`}</span>)}
      </div>
      <div className={p.dock} role="group" aria-label="Batteries and the resistor">
        {CELL_BTN.map(b => (
          <button key={b.id} type="button" aria-pressed={cell === b.id} className={`${p.dockBtn} ${cell === b.id ? p.dockOn : ''} ${cell === b.id && burn !== 'no' ? p.dockBurnt : ''}`}
            onClick={() => change(b.id, res)} {...(hint === b.id ? { 'data-hint': '' } : {})}>
            <span className={p.dockIcon} aria-hidden="true">{b.v.replace(' V', '')}</span><span><b>{b.v}</b>{b.name}</span>
          </button>
        ))}
        <button type="button" aria-pressed={res} className={`${p.dockBtn} ${res ? p.dockOn : ''}`} onClick={() => change(cell, !res)} {...(hint === 'res' ? { 'data-hint': '' } : {})}>
          <span className={p.dockIcon} aria-hidden="true"><svg viewBox="-12 -32 24 64" className={m.resIcon}><ResistorArt x={0} y={0} /></svg></span>
          <span><b>Resistor</b>{res ? 'in' : 'out'}</span>
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. the rescue */
const RESCUE: { cell: 'nine' | 'coin'; colour: Colour }[] = [
  { cell: 'nine', colour: 'red' }, { cell: 'coin', colour: 'red' }, { cell: 'nine', colour: 'blue' }, { cell: 'coin', colour: 'white' },
];
const HAVE = 2;

/** Four LEDs, two on 9 V batteries and two on coin cells, each loop with an empty spot for a resistor, and only two
    resistors. Tap a loop to put one in (or take it out), then switch the power on. A resistor offered to a coin cell
    is refused (it doesn't need one), and powering a 9 V LED without one pops it (a new one goes in): both are wrong
    moves. Done when all four glow. */
export function Rescue({ onTask }: { onTask?: Task }) {
  const [res, setRes] = useState<boolean[]>(RESCUE.map(() => false));
  const [power, setPower] = useState<'off' | 'on' | 'popping' | 'popped'>('off');
  const [msg, setMsg] = useState('');
  const [shake, setShake] = useState<{ i: number; n: number } | null>(null);
  const wrongs = useRef(0), told = useRef(false);
  const task = useRef(onTask); task.current = onTask;
  const left = HAVE - res.filter(Boolean).length;
  const out = RESCUE.map((x, i) => outcome({ cell: x.cell, colour: x.colour, resistor: res[i] }));
  const tap = (i: number) => {
    if (power !== 'off') return;
    if (res[i]) { sfx.unclick(); setRes(r => r.map((v, j) => (j === i ? false : v))); setMsg(''); return; }
    if (RESCUE[i].cell === 'coin') {
      wrongs.current += 1; sfx.wrong(); setShake(s => ({ i, n: (s?.n ?? 0) + 1 }));
      setMsg('A coin cell holds the flow back by itself. Save the resistor for a 9 V!'); return;
    }
    if (!left) { sfx.wrong(); setMsg('No resistors left: take one out first.'); return; }
    sfx.snap(); setTimeout(() => sfx.match(), 80); setMsg('');
    setRes(r => r.map((v, j) => (j === i ? true : v)));
  };
  const switchOn = () => {
    if (power !== 'off') return;
    sfx.click();
    if (out.some(o => o === 'pop')) {
      wrongs.current += 1; setPower('popping'); sfx.charge(2);
      setTimeout(() => { setPower('popped'); sfx.pop(); setMsg('Pop! A 9 V LED needs a resistor to hold the flow back.'); }, reduced() ? 200 : 800);
      setTimeout(() => { setPower('off'); sfx.snap(); }, reduced() ? 1200 : 2600);
      return;
    }
    setPower('on'); setMsg(''); setTimeout(() => sfx.hum(), 100);
    if (!told.current) { told.current = true; setTimeout(() => { sfx.fanfare(); task.current?.(wrongs.current === 0); }, 1100); }
  };
  const showOfCard = (i: number): Show => {
    if (power === 'off') return 'off';
    if (out[i] === 'pop') return power === 'popping' ? 'surge' : 'popped';
    return power === 'on' ? showOf(out[i]) : 'off';
  };
  const needy = RESCUE.findIndex((x, i) => x.cell === 'nine' && !res[i]);
  return (
    <div className={p.scene}>
      <div className={m.grid}>
        {RESCUE.map((x, i) => (
          <button key={shake?.i === i ? `${i}${shake.n}` : i} type="button" data-key={i + 1} onClick={() => tap(i)}
            className={`${m.card} ${shake?.i === i ? m.shake : ''} ${res[i] ? m.cardRes : ''}`} {...(needy === i && left ? { 'data-hint': '' } : {})}
            aria-label={`${x.colour} LED on a ${x.cell === 'nine' ? '9 V battery' : 'coin cell'}${res[i] ? ', with a resistor' : ''}`}>
            <svg viewBox={VIEW} aria-hidden="true">
              <LedCircuit key={power === 'off' ? 'fresh' : 'on'} cell={x.cell} colour={x.colour} resistor={res[i] ? true : 'gap'} show={showOfCard(i)} dots={14} />
            </svg>
          </button>
        ))}
      </div>
      <p className={p.hintText} role="status" aria-live="polite">{msg}</p>
      <div className={p.dock}>
        <span className={m.tray} aria-label={`${left} resistors left`}>
          {Array.from({ length: HAVE }, (_, i) => (
            <svg key={i} viewBox="-12 -32 24 64" className={`${m.resIcon} ${i < left ? '' : m.used}`} aria-hidden="true"><ResistorArt x={0} y={0} /></svg>
          ))}
        </span>
        <button type="button" className={`${p.dockBtn} ${p.switchOn}`} onClick={switchOn} disabled={power !== 'off'} {...(needy < 0 || !left ? { 'data-hint': '' } : {})}>
          <DockIcon name="bolt" /><span><b>Power on</b>all four</span>
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- little pictures for check options */
export const LED5_PICS = {
  popNine: () => <MiniLed id="l5pop" cell="nine" state="burnt" />,
  safeCoin: () => <MiniLed id="l5coin" state="on" />,
  safeRes: () => <MiniLed id="l5res" cell="nine" resistor state="on" />,
};
