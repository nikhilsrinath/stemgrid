'use client';

/* Resistor Rock lesson 3, Bright but safe: the Goldilocks test on 9 V (told: 10 Ω pops, 100 kΩ is too dim, 470 Ω is
   just right, on a strip of safe zones), the resistor on either side of the LED (told: two flow meters read the same
   before and after it moves), the safe lab (find all three results) and the check before power-on (fix the lamps that
   would pop). The physics is reskit.tsx's `flowOf`: 9 V less the LED's 2 V, over the ohms, against a 30 mA limit. */

import { useEffect, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { DockIcon, reduced, type Task } from './kit';
import { FlowBar, RES_LX, RES_X, RES_Y, VIEW } from './ledkit';
import { LIMIT_MA, ResIcon, ResLoop, flowOf, fmtOhms, levelOf, useBurn } from './reskit';
import p from './play.module.css';
import r from './res.module.css';

/* ---------------------------------------------------------------- 1. too few, too many, just right */
const STRIP = { x0: 30, x1: 330, lo: 1, hi: 6 };          // the strip: 10 Ω to 1 MΩ, on a log scale
const xOf = (o: number) => STRIP.x0 + ((Math.log10(o) - STRIP.lo) / (STRIP.hi - STRIP.lo)) * (STRIP.x1 - STRIP.x0);
const POP_R = (7 / LIMIT_MA) * 1000;                       // fewer ohms than this and the flow passes the limit
const DIM_R = 7 / (10 ** (.35 * 2.4 - 1.2) / 1000);        // more than this and the glow is faint (glowOf < .35)
const GOLDI = [null, 10, 100000, 470] as const;

/** A red LED on 9 V with an empty resistor spot, over a strip of resistor sizes coloured by what they do (pop, bright
    and safe, too dim). Beat 1: 10 Ω: the flow floods and it pops. Beat 2: 100 kΩ: safe, but hardly glowing. Beat 3:
    470 Ω: bright, the meter green: just right. A marker on the strip shows each one. */
export function Goldilocks({ beat }: { beat: number }) {
  const stage = Math.min(beat, 3);
  const ohms = GOLDI[stage];
  const f = flowOf({ ohms: ohms ?? 0 });
  const burn = useBurn(stage === 1);
  useEffect(() => {
    if (stage >= 2) { sfx.snap(); const t = setTimeout(() => sfx.hum(), 160); return () => clearTimeout(t); }
  }, [stage]);
  useEffect(() => { if (stage === 3) { const t = setTimeout(() => sfx.match(), 900); return () => clearTimeout(t); } }, [stage]);
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 360 332" className={`${p.svg} ${r.tall}`} role="img"
        aria-label={['A red LED on 9 V, with an empty spot for a resistor', '10 ohms: far too few. The flow floods and the LED pops',
          '100,000 ohms: safe, but the LED hardly glows', '470 ohms: bright, and the flow is safe. Just right'][stage]}>
        <ResLoop key={stage} ohms={ohms ?? 'gap'} burn={stage === 1 ? burn : 'no'}>
          {ohms !== null && <FlowBar x={114} y={124} level={stage === 1 && burn === 'popped' ? 0 : levelOf(f.ma)} />}
          {stage === 3 && <g className={r.popIn}><rect x="210" y="30" width="96" height="26" rx="13" className={r.okBox} /><text x="258" y="47" textAnchor="middle" className={r.okTxt}>✓ just right</text></g>}
        </ResLoop>
        <g className={r.strip}>
          <rect x={STRIP.x0} y="276" width={xOf(POP_R) - STRIP.x0} height="16" rx="5" className={r.zonePop} />
          <rect x={xOf(POP_R)} y="276" width={xOf(DIM_R) - xOf(POP_R)} height="16" className={r.zoneOk} />
          <rect x={xOf(DIM_R)} y="276" width={STRIP.x1 - xOf(DIM_R)} height="16" rx="5" className={r.zoneDim} />
          <text x={(STRIP.x0 + xOf(POP_R)) / 2} y="308" textAnchor="middle" className={r.zoneTxtBad}>pop!</text>
          <text x={(xOf(POP_R) + xOf(DIM_R)) / 2} y="308" textAnchor="middle" className={r.zoneTxtOk}>bright &amp; safe</text>
          <text x={(xOf(DIM_R) + STRIP.x1) / 2} y="308" textAnchor="middle" className={r.zoneTxtDim}>too dim</text>
          <text x={STRIP.x0} y="324" className={r.zoneEnd}>← fewer ohms</text>
          <text x={STRIP.x1} y="324" textAnchor="end" className={r.zoneEnd}>more ohms →</text>
        </g>
        {ohms !== null && (
          <g className={r.marker} style={{ transform: `translateX(${xOf(ohms)}px)` }}>
            <path d="M0 274L-7 262H7Z" />
            <text x="0" y="256" textAnchor="middle">{fmtOhms(ohms)}</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. either side */
/** A red LED on 9 V with a 470 Ω resistor on the − side, after the LED. Beat 1: two flow meters, one on each side:
    they read the same. Beat 2: the resistor slides round to the + side, before the LED. Beat 3: the same glow and the
    same flow: in one loop the flow is the same everywhere. */
export function Anywhere({ beat }: { beat: number }) {
  const stage = Math.min(beat, 3);
  const left = stage >= 2;
  const level = levelOf(flowOf({ ohms: 470 }).ma);
  useEffect(() => {
    if (stage === 1) sfx.pick();
    if (stage === 2) { sfx.whoosh(); const t = setTimeout(() => sfx.snap(), 700); return () => clearTimeout(t); }
    if (stage === 3) sfx.match();
  }, [stage]);
  return (
    <div className={p.scene}>
      <svg viewBox={VIEW} className={`${p.svg} ${r.loopBig}`} role="img"
        aria-label={['A red LED and a 470 ohm resistor on 9 V: the resistor is after the LED, on the − side', 'Two flow meters, one on each side of the loop, read the same',
          'The resistor moves round to the + side, before the LED', 'The same glow and the same flow: the resistor works on either side'][stage]}>
        <ResLoop ohms={470} side={left ? 'left' : 'right'}>
          {stage >= 1 && <>
            <g className={r.rise}><FlowBar x={66} y={130} level={level} w={92} /></g>
            <g className={r.rise}><FlowBar x={202} y={130} level={level} w={92} /></g>
            <text x="112" y="89" textAnchor="middle" className={r.sideTxt}>+ side</text>
            <text x="248" y="89" textAnchor="middle" className={r.sideTxt}>− side</text>
          </>}
          {stage === 0 && <g className={r.late}><rect x="232" y="132" width="64" height="24" rx="12" className={r.chipBox} /><text x="264" y="148" textAnchor="middle" className={r.chipTxt}>− side</text></g>}
          {stage === 2 && <path d={`M${RES_X} ${RES_Y - 40}C${RES_X} 6 ${RES_LX} 6 ${RES_LX} ${RES_Y - 40}`} pathLength={1} className={r.slideArc} />}
          {left && <circle cx={RES_LX} cy={RES_Y} r="30" className={p.spot} />}
          {stage === 3 && <g className={r.popIn}><rect x="124" y="160" width="112" height="24" rx="12" className={r.okBox} /><text x="180" y="176" textAnchor="middle" className={r.okTxt}>✓ same flow</text></g>}
        </ResLoop>
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. the safe lab */
type Seen = 'pop' | 'safe' | 'dim';
const SEEN: { id: Seen; ohms: number; text: string }[] = [
  { id: 'pop', ohms: 10, text: '10 Ω: pop!' }, { id: 'safe', ohms: 470, text: '470 Ω: bright and safe' }, { id: 'dim', ohms: 100000, text: '100 kΩ: too dim' },
];

/** A red LED on 9 V, three resistors to try (10 Ω, 470 Ω, 100 kΩ) and a button that moves the resistor to the
    other side. Find all three results: pop, bright and safe, too dim. A burnt LED is swapped for a new one at the
    next change. */
export function SafeLab({ onTask }: { onTask?: Task }) {
  const [ohms, setOhms] = useState<number | null>(null);
  const [left, setLeft] = useState(false);
  const [seen, setSeen] = useState<Seen[]>([]);
  const [fresh, setFresh] = useState(0);
  const told = useRef(false);
  const task = useRef(onTask); task.current = onTask;
  const f = flowOf({ ohms: ohms ?? 0 });
  const pop = ohms !== null && f.verdict === 'pop';
  const burn = useBurn(pop, fresh);
  useEffect(() => {
    if (ohms === null) return;
    const s = SEEN.find(x => x.ohms === ohms)!.id;
    if (seen.includes(s)) return;
    const t = setTimeout(() => {
      sfx.match();
      setSeen(x => {
        if (x.includes(s)) return x;
        const next = [...x, s];
        if (next.length === SEEN.length && !told.current) { told.current = true; setTimeout(() => { sfx.fanfare(); task.current?.(true); }, 900); }
        return next;
      });
    }, reduced() ? 300 : s === 'pop' ? 1500 : 900);
    return () => clearTimeout(t);
  }, [ohms, seen]);
  const put = (o: number) => {
    if (o === ohms && burn !== 'popped') return;
    sfx.snap(); setOhms(o); setFresh(n => n + 1);
    if (flowOf({ ohms: o }).verdict !== 'pop') setTimeout(() => sfx.hum(), 140);
  };
  const move = () => { sfx.whoosh(); setLeft(x => !x); setFresh(n => n + 1); };
  const want = SEEN.find(s => !seen.includes(s.id));
  return (
    <div className={p.scene}>
      <svg viewBox={VIEW} className={p.svg} role="img"
        aria-label={ohms === null ? 'A red LED on 9 V with an empty resistor spot' : burn === 'popped' ? 'The LED has burnt out' : burn === 'surge' ? 'Far too much flow: the LED flares' : f.verdict === 'bright' ? 'The LED glows brightly and safely' : 'The LED is safe, but far too dim'}>
        <ResLoop key={fresh} ohms={ohms ?? 'gap'} burn={burn} side={left ? 'left' : 'right'}>
          <FlowBar x={114} y={124} level={ohms === null || burn === 'popped' ? 0 : levelOf(f.ma)} />
        </ResLoop>
      </svg>
      <div className={r.chips} aria-live="polite">
        {SEEN.map(s => <span key={s.id} className={seen.includes(s.id) ? (s.id === 'pop' ? r.chipBad : s.id === 'dim' ? r.chipWarn : r.chipOn) : ''}>{seen.includes(s.id) ? `✓ ${s.text}` : `${s.text.split(':')[0]}: ?`}</span>)}
      </div>
      <div className={p.dock} role="group" aria-label="Resistors to try">
        {SEEN.map(s => (
          <button key={s.id} type="button" aria-pressed={ohms === s.ohms} onClick={() => put(s.ohms)}
            className={`${p.dockBtn} ${r.resBtn} ${ohms === s.ohms ? p.dockOn : ''} ${ohms === s.ohms && burn !== 'no' ? p.dockBurnt : ''}`}
            {...(want?.ohms === s.ohms && ohms !== s.ohms ? { 'data-hint': '' } : {})}>
            <span className={p.dockIcon}><ResIcon ohms={s.ohms} /></span><span><b>{fmtOhms(s.ohms)}</b></span>
          </button>
        ))}
        <button type="button" className={`${p.dockBtn} ${r.resBtn}`} onClick={move} disabled={ohms === null}>
          <DockIcon name="back" /><span><b>Move it</b>{left ? 'to − side' : 'to + side'}</span>
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. check before power-on */
type Card = { ohms: number | null; side: 'right' | 'left'; label: string };
const CARDS: Card[] = [
  { ohms: 470, side: 'right', label: '470 Ω after the LED' },
  { ohms: null, side: 'right', label: 'no resistor' },
  { ohms: 10, side: 'left', label: '10 Ω before the LED' },
  { ohms: 1000, side: 'left', label: '1 kΩ before the LED' },
];
const FIX = 470;

/** Four red LEDs on 9 V, ready to switch on: one with no resistor and one with only 10 Ω would pop; the other two
    (470 Ω after the LED, 1 kΩ before it) are safe. Tap each lamp that needs a fix (it gets a 470 Ω), then power on.
    Tapping a safe one is a wrong move, and so is powering on with one left to pop (it pops, then a new LED goes in).
    Done when all four glow. */
export function PopCheck({ onTask }: { onTask?: Task }) {
  const [fixed, setFixed] = useState<boolean[]>(CARDS.map(() => false));
  const [power, setPower] = useState<'off' | 'on' | 'popping' | 'popped'>('off');
  const [msg, setMsg] = useState('');
  const [shake, setShake] = useState<{ i: number; n: number } | null>(null);
  const wrongs = useRef(0), told = useRef(false);
  const ohmsOf = (i: number) => (fixed[i] ? FIX : CARDS[i].ohms);
  const pops = CARDS.map((_, i) => flowOf({ ohms: ohmsOf(i) }).verdict === 'pop');
  const tap = (i: number) => {
    if (power !== 'off' || fixed[i]) return;
    if (!pops[i]) {
      wrongs.current += 1; sfx.wrong(); setShake(s => ({ i, n: (s?.n ?? 0) + 1 }));
      setMsg(`That one’s safe: ${CARDS[i].label} keeps the flow small.`); return;
    }
    sfx.snap(); setTimeout(() => sfx.match(), 80);
    setMsg(CARDS[i].ohms === null ? 'A 470 Ω resistor goes in. Now it’s safe!' : '10 Ω swapped for 470 Ω. Now it’s safe!');
    setFixed(x => x.map((v, j) => (j === i ? true : v)));
  };
  const switchOn = () => {
    if (power !== 'off') return;
    sfx.click();
    if (pops.some(Boolean)) {
      wrongs.current += 1; setPower('popping'); sfx.charge(2);
      setTimeout(() => { setPower('popped'); sfx.pop(); setMsg('Pop! Too little holding back. Fix those ones first.'); }, reduced() ? 200 : 800);
      setTimeout(() => { setPower('off'); sfx.snap(); }, reduced() ? 1200 : 2800);
      return;
    }
    setPower('on'); setMsg(''); setTimeout(() => sfx.hum(), 100);
    if (!told.current) { told.current = true; setTimeout(() => { sfx.fanfare(); onTask?.(wrongs.current === 0); }, 1100); }
  };
  const needy = pops.findIndex(Boolean);
  return (
    <div className={p.scene}>
      <div className={r.grid}>
        {CARDS.map((c, i) => {
          const burn = pops[i] && power === 'popping' ? 'surge' : pops[i] && power === 'popped' ? 'popped' : 'no';
          return (
            <button key={shake?.i === i ? `${i}${shake.n}` : i} type="button" data-key={i + 1} onClick={() => tap(i)}
              className={`${r.card} ${shake?.i === i ? r.shake : ''} ${fixed[i] ? r.cardFixed : ''}`}
              {...(i === needy && power === 'off' ? { 'data-hint': '', 'data-hint-late': '' } : {})}
              aria-label={`A red LED on 9 V, ${fixed[i] ? 'fixed with 470 Ω' : c.label}`}>
              <svg viewBox={VIEW} aria-hidden="true">
                <ResLoop key={power === 'off' ? 'fresh' : 'on'} ohms={ohmsOf(i)} side={c.side} on={power !== 'off'} burn={burn} dots={14} />
              </svg>
              <span className={`${r.cardTag} ${fixed[i] ? r.cardTagOk : ''}`}>{fixed[i] ? `✓ fixed: ${fmtOhms(FIX)}` : c.label}</span>
            </button>
          );
        })}
      </div>
      <p className={p.hintText} role="status" aria-live="polite">{msg}</p>
      <div className={p.dock}>
        <button type="button" className={`${p.dockBtn} ${p.switchOn}`} onClick={switchOn} disabled={power !== 'off'} {...(needy < 0 ? { 'data-hint': '' } : {})}>
          <DockIcon name="bolt" /><span><b>Power on</b>all four</span>
        </button>
      </div>
    </div>
  );
}
