'use client';

/* Resistor Rock lesson 2, More ohms, dimmer light: three 9 V loops with 470, 4,700 and 47,000 Ω (told: each glows
   dimmer), writing big values with k (told), the loop as a pipe with a narrow squeeze (told: the whole loop slows,
   no charge piles up or gets used up), the dimmer lab (try four resistors, a chart fills in) and match-the-glow (give
   three lamps the resistor that makes each glow as asked). The physics is reskit.tsx's `flowOf`. */

import { useEffect, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { AA, Shades, reduced, type Task } from './kit';
import { FlowBar, ResistorArt, VIEW } from './ledkit';
import { Ghost, toneOf, useDrop } from './led2';
import { runFlow } from './safety';
import { ResIcon, ResLoop, bandsOf, flowOf, fmtOhms, glowOf, levelOf, longOhms } from './reskit';
import p from './play.module.css';
import r from './res.module.css';

/* ---------------------------------------------------------------- 1. three loops */
const TRIO = [470, 4700, 47000];

/** Three 9 V loops with a red LED, the same but for their resistors. Beat 0: all three, switched off. Beats 1 to 3:
    each lights in turn, dimmer each time. Beat 4: more ohms, less flow, dimmer. */
export function DimmerTrio({ beat }: { beat: number }) {
  const stage = Math.min(beat, 4);
  useEffect(() => {
    if (stage >= 1 && stage <= 3) { sfx.click(); const t = setTimeout(() => sfx.hum(), 120); return () => clearTimeout(t); }
    if (stage === 4) sfx.twinkle();
  }, [stage]);
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 1080 400" className={`${p.svg} ${r.wide}`} role="img"
        aria-label={['Three loops, each a 9 V battery, a red LED and a resistor: 470, 4,700 and 47,000 ohms',
          'With 470 ohms the LED is bright', 'With 4,700 ohms it is dimmer', 'With 47,000 ohms it only glows faintly',
          'More ohms means less flow, and a dimmer LED'][stage]}>
        {TRIO.map((o, i) => (
          <g key={o} transform={`translate(${i * 360} 0)`}>
            <ResLoop ohms={o} on={stage > i} dots={14} />
            <g className={stage === i + 1 ? r.trioNow : ''}>
              <rect x="100" y="270" width="160" height="50" rx="25" className={r.trioBox} />
              <text x="180" y="305" textAnchor="middle" className={r.trioTxt}>{longOhms(o)}</text>
            </g>
          </g>
        ))}
        {stage === 4 && (
          <g className={r.rise}>
            <path d="M120 344H960" className={r.trioArrow} /><path d="M944 334L962 344L944 354" className={r.trioArrow} />
            <text x="540" y="388" textAnchor="middle" className={r.trioSay}>more ohms → less flow → dimmer</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. k means a thousand */
const KROWS = [
  { long: ['1', ',000', ' Ω'], short: ['1', 'k', 'Ω'], ohms: 1000 },
  { long: ['10', ',000', ' Ω'], short: ['10', 'k', 'Ω'], ohms: 10000 },
  { long: ['4,700', '', ' Ω'], short: ['4.7', 'k', 'Ω'], ohms: 4700 },
];

/** Beat 0: one thousand ohms, written out: 1,000 Ω. Beat 1: the zeros become a k: 1 kΩ (k means a thousand).
    Beat 2: 10,000 Ω is 10 kΩ. Beat 3: 4,700 Ω is 4.7 kΩ. Each row has its resistor beside it. */
export function KiloOhm({ beat }: { beat: number }) {
  const stage = Math.min(beat, 3);
  useEffect(() => {
    if (stage === 1) { sfx.whoosh(); const t = setTimeout(() => sfx.pick(), 500); return () => clearTimeout(t); }
    if (stage >= 2) sfx.pick();
  }, [stage]);
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${r.wide}`} role="img"
        aria-label={['One thousand ohms: 1,000 Ω', 'k means a thousand: 1,000 Ω is 1 kΩ', '10,000 Ω is 10 kΩ', '4,700 Ω is 4.7 kΩ'][stage]}>
        {KROWS.map((row, i) => {
          if (stage < (i === 0 ? 0 : i + 1)) return null;
          const y = 62 + i * 70, alone = i === 0 && stage === 0;
          return (
            <g key={i} className={r.rise}>
              <g transform={`translate(34 ${y - 10}) rotate(90) scale(.75)`} className={alone ? r.hide : r.fadeIn}><ResistorArt x={0} y={0} bands={bandsOf(row.ohms)} /></g>
              <g className={r.mover} style={{ transform: alone ? 'translate(200px, 104px) scale(1.45)' : `translate(132px, ${y}px) scale(1)` }}>
                <text x="0" y="0" textAnchor="middle" className={r.kLong}>
                  <tspan>{row.long[0]}</tspan><tspan className={!alone && row.long[1] ? r.kZeros : ''}>{row.long[1]}</tspan><tspan>{row.long[2]}</tspan>
                </text>
              </g>
              {!alone && <>
                <path d={`M220 ${y - 9}H252M244 ${y - 15}L253 ${y - 9}L244 ${y - 3}`} className={`${r.kArrow} ${r.fadeIn}`} />
                <text x="318" y={y} textAnchor="middle" className={`${r.kShort} ${r.popIn}`}>
                  <tspan>{row.short[0]}</tspan><tspan className={r.kK}>{row.short[1]}</tspan><tspan>{row.short[2]}</tspan>
                </text>
              </>}
            </g>
          );
        })}
        {stage === 1 && <g className={r.late}><rect x="236" y="88" width="132" height="24" rx="12" className={r.chipBox} /><text x="302" y="104" textAnchor="middle" className={r.chipTxt}>k = a thousand</text></g>}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 3. the loop as a pipe */
const PIPE = 'M76 60H324Q350 60 350 86V164Q350 190 324 190H76Q50 190 50 164V86Q50 60 76 60Z';
const NN = 22;

/** The loop drawn as a pipe full of charges, the battery a pump on the left, the resistor a narrow squeeze on the
    right. Beat 0: still. Beat 1: a small resistor, a little narrow: they zip round. Beat 2: a big one, very narrow:
    they crawl everywhere in the loop, not just in the squeeze. Beat 3: none pile up, none get used up. */
export function PipeModel({ beat }: { beat: number }) {
  const stage = Math.min(beat, 3);
  const path = useRef<SVGPathElement>(null);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const speed = useRef(0); speed.current = stage === 0 ? 0 : stage === 1 ? 120 : 26;
  const narrow = useRef(false); narrow.current = stage >= 2;
  useEffect(() => {
    if (stage === 1) { sfx.click(); setTimeout(() => sfx.whoosh(), 80); }
    if (stage === 2) sfx.snap();
    if (stage === 3) sfx.twinkle();
  }, [stage]);
  useEffect(() => {
    const el = path.current; if (!el) return;
    return runFlow(el, dots.current, () => speed.current, c => {
      const x = Number(c.getAttribute('cx')), y = Number(c.getAttribute('cy'));
      const squeeze = x > 338 && y > 98 && y < 152;
      c.setAttribute('r', squeeze ? (narrow.current ? '3.4' : '5') : '6');
      c.style.fill = speed.current ? '#ffd54a' : '#8f88b8';
    });
  }, []);
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 250" className={`${p.svg} ${r.wide}`} role="img"
        aria-label={['The loop as a pipe full of charges, with a narrow part where the resistor is', 'A small resistor: the charges zip round quickly',
          'A big resistor: the charges crawl, all the way round the loop', 'No charges pile up and none get used up: the whole loop just flows slower'][stage]}>
        <Shades id="pipeM" />
        <mask id="pipeMask"><rect x="0" y="0" width="400" height="250" fill="#fff" /><rect x="330" y="100" width="40" height="50" fill="#000" /></mask>
        <path d={PIPE} className={r.pipeLoop} mask="url(#pipeMask)" />
        {/* the squeeze: the pipe narrows where the resistor is */}
        <path d="M350 100V150" className={r.neck} style={{ strokeWidth: stage >= 2 ? 9 : stage === 1 ? 16 : 13 }} />
        <path ref={path} d={PIPE} fill="none" stroke="none" />
        {Array.from({ length: NN }, (_, i) => <circle key={i} ref={c => { dots.current[i] = c; }} cx="50" cy="125" r="6" className={r.charge} />)}
        <g transform="translate(50 0) rotate(-90)"><AA id="pipeM" x0={-152} len={54} r={17} /></g>
        <text x="80" y="129" className={r.small}>pump</text>
        <g transform="translate(380 125)"><ResistorArt x={0} y={0} bands={bandsOf(stage >= 2 ? 47000 : 470)} /></g>
        <text x="330" y="232" textAnchor="middle" className={r.small}>{stage === 0 ? 'resistor' : stage === 1 ? 'small resistor' : 'big resistor'}</text>
        {stage === 2 && <>
          <g className={r.rise}><rect x="150" y="18" width="100" height="24" rx="12" className={r.chipBox} /><text x="200" y="34" textAnchor="middle" className={r.chipTxt}>slow here</text></g>
          <g className={r.late}><rect x="138" y="206" width="124" height="24" rx="12" className={r.chipBox} /><text x="200" y="222" textAnchor="middle" className={r.chipTxt}>and slow here</text></g>
        </>}
        {stage === 3 && (
          <g className={r.popIn}>
            <rect x="104" y="104" width="192" height="42" rx="14" className={r.okBox} />
            <text x="200" y="121" textAnchor="middle" className={r.okTxt}>✓ none pile up</text>
            <text x="200" y="138" textAnchor="middle" className={r.okTxt}>✓ none get used up</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------- 4. the dimmer lab */
const LAB = [470, 1000, 10000, 100000];

/** A 9 V loop with a red LED and an empty spot for a resistor, four resistors to try (470 Ω to 100 kΩ), a flow
    meter and a chart that records how brightly each one lets the LED glow. Done when all four are on the chart. */
export function DimLab({ onTask }: { onTask?: Task }) {
  const [ohms, setOhms] = useState<number | null>(null);
  const [rec, setRec] = useState<number[]>([]);
  const told = useRef(false);
  const task = useRef(onTask); task.current = onTask;
  const f = flowOf({ ohms: ohms ?? 0 });
  useEffect(() => {
    if (ohms === null || rec.includes(ohms)) return;
    const t = setTimeout(() => {
      sfx.match();
      setRec(x => {
        if (x.includes(ohms)) return x;
        const next = [...x, ohms];
        if (next.length === LAB.length && !told.current) { told.current = true; setTimeout(() => { sfx.fanfare(); task.current?.(true); }, 900); }
        return next;
      });
    }, reduced() ? 0 : 900);
    return () => clearTimeout(t);
  }, [ohms, rec]);
  const put = (o: number) => { if (o === ohms) return; sfx.snap(); setOhms(o); setTimeout(() => sfx.hum(), 140); };
  const next = LAB.find(o => !rec.includes(o));
  return (
    <div className={p.scene}>
      <svg viewBox={VIEW} className={p.svg} role="img"
        aria-label={ohms === null ? 'A loop with an empty spot for a resistor' : `With ${fmtOhms(ohms)} the LED glows ${f.verdict === 'bright' ? 'brightly' : f.verdict === 'gentle' ? 'gently' : f.verdict === 'faint' ? 'faintly' : 'so dimly you can hardly see it'}`}>
        <ResLoop ohms={ohms ?? 'gap'}>
          <FlowBar x={114} y={124} level={ohms === null ? 0 : levelOf(f.ma)} />
        </ResLoop>
      </svg>
      <div className={r.chart} aria-label="How brightly each resistor lets the LED glow">
        {LAB.map(o => {
          const got = rec.includes(o), g = glowOf(flowOf({ ohms: o }).ma);
          return (
            <div key={o} className={`${r.col} ${got ? r.colOn : ''}`}>
              <span className={r.colBar}><i style={{ height: got ? `${Math.max(4, g * 100)}%` : '0%' }} /></span>
              <b>{fmtOhms(o)}</b>
            </div>
          );
        })}
      </div>
      <div className={p.dock} role="group" aria-label="Resistors to try">
        {LAB.map(o => (
          <button key={o} type="button" aria-pressed={ohms === o} className={`${p.dockBtn} ${r.resBtn} ${ohms === o ? p.dockOn : ''}`} onClick={() => put(o)}
            {...(o === next && ohms !== o ? { 'data-hint': '' } : {})}>
            <span className={p.dockIcon}><ResIcon ohms={o} /></span><span><b>{fmtOhms(o)}</b></span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 5. match the glow */
const WANT: { ohms: number; name: string }[] = [{ ohms: 4700, name: 'Medium' }, { ohms: 470, name: 'Bright' }, { ohms: 47000, name: 'Faint' }];
const TRAY = [47000, 470, 4700];
const GLOW_WORD: Record<string, string> = { bright: 'a bright glow', gentle: 'a medium glow', faint: 'a faint glow', dark: 'no glow' };

/** Three 9 V lamps, each asking for a glow (medium, bright, faint), and three resistors (470 Ω, 4.7 kΩ, 47 kΩ).
    Drag each resistor (or tap it, then a lamp) to the lamp it suits. A wrong one lights the lamp for a moment, to
    show what it really does, then comes back with a tip. Done when all three glow as asked. */
export function MatchGlow({ onTask }: { onTask?: Task }) {
  const ref = useRef<HTMLDivElement>(null);
  const [placed, setPlaced] = useState<number[]>([]);
  const [trial, setTrial] = useState<{ slot: number; ohms: number; n: number } | null>(null);
  const [msg, setMsg] = useState('');
  const wrongs = useRef(0), told = useRef(false);
  const d = useDrop<string>((piece, slot) => {
    const got = Number(piece), want = Number(slot);
    if (placed.includes(want) || placed.includes(got) || told.current) return;
    if (got === want) {
      sfx.snap(); setTimeout(() => sfx.hum(), 120); setMsg('');
      const next = [...placed, want]; setPlaced(next);
      if (next.length === WANT.length) { told.current = true; setTimeout(() => { sfx.fanfare(); onTask?.(wrongs.current === 0); }, 900); }
      return;
    }
    wrongs.current += 1; sfx.snap(); setTimeout(() => sfx.wrong(), 600);
    const name = WANT.find(w => w.ohms === want)!.name.toLowerCase();
    setTrial(t => ({ slot: want, ohms: got, n: (t?.n ?? 0) + 1 }));
    setMsg(`${fmtOhms(got)} gives ${GLOW_WORD[flowOf({ ohms: got }).verdict]}. This lamp wants ${name}: try ${got < want ? 'more' : 'fewer'} ohms.`);
  });
  useEffect(() => {
    if (!trial) return;
    const t = setTimeout(() => setTrial(null), reduced() ? 600 : 1600);
    return () => clearTimeout(t);
  }, [trial]);
  const lh = d.hint(TRAY.map(String).find(o => !placed.includes(Number(o))));
  return (
    <div ref={ref} className={p.scene}>
      <div className={r.lamps}>
        {WANT.map(w => {
          const got = placed.includes(w.ohms), test = trial?.slot === w.ohms ? trial.ohms : null;
          const shown = got ? w.ohms : test;
          return (
            <button key={trial?.slot === w.ohms ? `${w.ohms}${trial.n}` : w.ohms} type="button" {...d.slot(String(w.ohms))} {...lh.slot(String(w.ohms))} disabled={got}
              className={`${r.lamp} ${got ? r.lampOn : ''} ${d.over === String(w.ohms) ? r.lampOver : ''} ${d.held && !got ? r.lampWait : ''} ${test !== null ? r.shake : ''}`}
              aria-label={`A lamp that wants a ${w.name.toLowerCase()} glow${got ? `: ${fmtOhms(w.ohms)}, just right` : ''}`}>
              <span className={r.want}><i style={{ opacity: .25 + .75 * glowOf(flowOf({ ohms: w.ohms }).ma) }} />{w.name}</span>
              <svg viewBox={VIEW} aria-hidden="true"><ResLoop ohms={shown ?? 'gap'} dots={12} /></svg>
              {got && <b className={r.lampVal}>✓ {fmtOhms(w.ohms)}</b>}
            </button>
          );
        })}
      </div>
      <div className={r.tray}>
        {TRAY.map((o, i) => placed.includes(o) ? <span key={o} className={r.trayGap} /> : (
          <button key={o} type="button" data-key={i + 1} aria-pressed={d.held === String(o)}
            className={`${r.resChip} ${d.held === String(o) ? r.resChipHeld : ''} ${d.drag?.piece === String(o) ? r.resChipLifted : ''}`}
            {...d.piece(String(o))} {...lh.piece(String(o))}>
            <ResIcon ohms={o} /><b>{fmtOhms(o)}</b>
          </button>
        ))}
      </div>
      <p className={p.hintText} role="status" aria-live="polite">{msg}</p>
      <Ghost at={d.drag} tone={toneOf(ref.current)}>
        {d.drag && <span className={r.resChip}><ResIcon ohms={Number(d.drag.piece)} /><b>{fmtOhms(Number(d.drag.piece))}</b></span>}
      </Ghost>
    </div>
  );
}
