'use client';

/* The scenes and pictures of Universe 1, lesson 3 (Stacking batteries), and the battery builder the project uses.

   The physics, kept true at a child's level:
   - cells joined end to end, + to −, add their pushes: 1.5 + 1.5 + 1.5 = 4.5 V. Each cell's push is drawn as an
     arrow over it, and the arrows only add up when they all point the same way
   - a cell put in backwards pushes the other way and cancels one: 1.5 − 1.5 + 1.5 = 1.5 V
   - a 9 V battery is six 1.5 V cells stacked inside one case
   With reduced motion nothing slides or spins: cells just appear and flip. */

import { Fragment, useEffect, useId, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { AA, Shades, press, reduced, type Task } from './kit';
import { CellArt, CellPic, Meter, volts } from './volts';
import { GADGETS, Gadget, GadgetDefs, type GadgetId } from './station';
import type { Answer } from './scenes';
import p from './play.module.css';

const ONE = 1.5;
const total = (cells: boolean[]) => cells.reduce((s, back) => s + (back ? -ONE : ONE), 0);
const fmt = (v: number) => `${v < 0 ? '−' : ''}${Math.abs(Math.round(v * 10) / 10)} V`;

/** Where the cells lie: `slots` places in a row centred on x = 200, along the line y. */
function row(slots: number, y: number) {
  const W = Math.min(100, 336 / slots), x0 = 200 - (slots * W) / 2;
  return { W, x0, y, r: Math.min(17, W * .19), len: W * .62, mid: (i: number) => x0 + i * W + W / 2 };
}

/** One cell lying in the row, + to the right; `back` turns it round (it spins about its middle). */
function Cell({ id, cx, y, len, r, back }: { id: string; cx: number; y: number; len: number; r: number; back: boolean }) {
  return (
    <g className={p.cellSpin} style={{ transform: back ? 'rotate(180deg)' : 'none', transformOrigin: `${cx.toFixed(1)}px ${y}px` }}>
      <g transform={`translate(0 ${y})`}><AA id={id} x0={+(cx - len / 2).toFixed(1)} len={+len.toFixed(1)} r={+r.toFixed(1)} /></g>
    </g>
  );
}

/** A cell's push, as an arrow over it: gold the right way, red backwards. */
function Push({ cx, y, W, back }: { cx: number; y: number; W: number; back: boolean }) {
  const a = cx - W * .26, b = cx + W * .26, h = back ? a : b, d = back ? 1 : -1;
  return (
    <path d={`M${a.toFixed(1)} ${y}H${b.toFixed(1)}M${(h + d * 7).toFixed(1)} ${y - 6}L${h.toFixed(1)} ${y}L${(h + d * 7).toFixed(1)} ${y + 6}`}
      className={`${p.push} ${back ? p.pushBack : ''}`} />
  );
}

/** An alligator clip on the end of a lead. */
const Clip = ({ x, y, red }: { x: number; y: number; red: boolean }) => (
  <g className={p.clipMove} style={{ transform: `translate(${x.toFixed(1)}px, ${y}px)` }}>
    <rect x="-7" y="-12" width="14" height="20" rx="4" fill={red ? '#e5484d' : 'var(--off2)'} stroke={red ? '#ff8a8e' : 'var(--tick)'} strokeWidth="1.5" />
    <path d="M-5 8l2 4 2-4 2 4 2-4" fill="none" stroke="#cfd3e6" strokeWidth="1.4" />
  </g>
);
const lead = (x: number, y: number, tx: number, ty: number) => `M${x.toFixed(1)} ${y - 10}C${x.toFixed(1)} ${y - 64} ${tx} ${ty + 54} ${tx} ${ty}`;

/** The sum under the row: 1.5 + 1.5 − 1.5 = 1.5 V, a backwards cell in red. */
function Sum({ cells, nine }: { cells: boolean[]; nine?: boolean }) {
  if (nine) return <p className={p.sum}><span className={p.sumCell}>9 V battery</span><i>=</i><b className={p.sumTotal}>9 V</b></p>;
  return (
    <p className={p.sum} aria-label={`${cells.length} cells: ${fmt(total(cells))}`}>
      {cells.map((back, i) => (
        <Fragment key={i}>
          {i > 0 && <i className={back ? p.sumMinus : undefined}>{back ? '−' : '+'}</i>}
          <span key={`${i}${back}`} className={back ? p.sumBack : p.sumCell}>{i === 0 && back ? '−' : ''}1.5</span>
        </Fragment>
      ))}
      <i>=</i><b key={total(cells)} className={p.sumTotal}>{fmt(total(cells))}</b>
    </p>
  );
}

type Mode = 'add' | 'flip' | 'build' | 'quiz';

/** Cells in a row, + to −, wired to a push meter (or, building, to a gadget and its gauge).
    add:   an empty row of 3; add cells and watch the meter climb. Done at 3 cells.
    flip:  three cells, one backwards (`start`, '0' the right way, '1' backwards); tap a cell to turn it round. Done when
           all point the same way.
    build: power the gadget `target` with exactly the volts it needs: add, take out and turn cells (and, with `nine`,
           swap in a 9 V battery), then switch it on. With `live` the gauge reads as you build; without it, only when
           switched on. Clean if it was right the first time it was switched on.
    quiz:  a check answered by tapping the backwards cell (no arrows, no sum). */
export function StackBench({ mode, start = '', slots: want, target = 'robot', nine: canNine, live, onTask, answer }: {
  mode: Mode; start?: string; slots?: number; target?: GadgetId; nine?: boolean; live?: boolean; onTask?: Task; answer?: Answer;
}) {
  const id = useId().replace(/:/g, '');
  const [cells, setCells] = useState<boolean[]>(() => start.split('').map(c => c === '1'));
  const [nine, setNine] = useState(false);
  const [test, setTest] = useState<{ kind: 'ok' | 'low' | 'high'; n: number } | null>(null);
  const [added, setAdded] = useState(0);
  const wrongs = useRef(0), told = useRef(false), timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (ms: number, f: () => void) => { timers.current.push(window.setTimeout(f, reduced() ? Math.min(ms, 300) : ms)); };
  const tell = (clean: boolean) => { if (!told.current) { told.current = true; onTask?.(clean); } };

  const building = mode === 'build', slots = want ?? (mode === 'add' ? 3 : Math.max(1, cells.length));
  const R = row(slots, building ? 262 : 258), n = cells.length, v = nine ? 9 : total(cells);
  const need = GADGETS[target].needs, done = test?.kind === 'ok';
  const quiz = mode === 'quiz' ? answer : undefined;
  // the tap hint's next move: turn a backwards cell round, then add or take out cells until the push is right, then
  // switch on (building); flipping, just the backwards cells; adding, the Add button
  const backAt = nine ? -1 : cells.indexOf(true);
  const nextMove: 'cell' | 'add' | 'remove' | 'switch' | null = quiz || done ? null
    : mode === 'flip' ? (backAt >= 0 ? 'cell' : null)
    : mode === 'add' ? 'add'
    : !building ? null
    : backAt >= 0 ? 'cell' : v === need ? 'switch' : v < need ? (n < slots ? 'add' : null) : 'remove';
  const hintIf = (m: typeof nextMove) => (nextMove === m ? { 'data-hint': '' } : {});

  const add = () => {
    if (n >= slots || done) return;
    sfx.snap(); setTimeout(() => sfx.blip(), 90);
    const next = [...cells, false]; setCells(next); setNine(false); setTest(null); setAdded(a => a + 1);
    if (mode === 'add' && next.length === slots) later(1100, () => { sfx.match(); tell(true); });
  };
  const remove = () => { if (!n || done) return; sfx.unclick(); setCells(cells.slice(0, -1)); setTest(null); };
  const turn = (i: number) => {
    if (quiz) { if (quiz.status === 'answering') quiz.onChoose(i); return; }
    if (done || mode === 'add') return;
    sfx.click(); setTimeout(() => sfx.whoosh(), 60);
    const next = cells.map((b, k) => (k === i ? !b : b)); setCells(next); setTest(null);
    if (mode === 'flip' && next.every(b => !b)) later(900, () => { sfx.match(); tell(true); });
  };
  const swapNine = () => { if (done) return; sfx.snap(); setNine(!nine); setTest(null); };
  const switchOn = () => {
    if (done || (!n && !nine)) return;
    sfx.click();
    if (v === need) {
      setTest({ kind: 'ok', n: 0 });
      later(500, () => { sfx.hum(); sfx.match(); });
      later(1600, () => tell(wrongs.current === 0));
    } else {
      wrongs.current += 1;
      const kind = v < need ? 'low' : 'high';
      setTest(t => ({ kind, n: (t?.n ?? 0) + 1 }));
      later(450, () => { if (kind === 'high') sfx.zap(); sfx.wrong(); });
    }
  };

  // the leads: in meter mode up to the meter's two posts; building, to the gadget's
  const posts: [number, number][] = building ? [[64, 176], [120, 176]] : [[120, 176], [280, 176]];
  const nineAt = { x: 200, s: .62 }, snaps = { plus: 200 - 17, minus: 200 + 11 };
  const ends: [number, number] | null = nine ? [snaps.minus, snaps.plus] : n ? [R.mid(0) - R.len / 2 - R.r * .4 - 7, R.mid(n - 1) + R.len / 2 + R.r * .45 + 7] : null;
  const endY = nine ? R.y + R.r - 42 : R.y;
  const reading = building && !live ? (test ? Math.max(0, v) : null) : (n || nine ? Math.max(0, v) : null);
  const name = GADGETS[target].name;
  const hint = !building || !test || done ? ''
    : test.kind === 'low' ? `Not enough push: ${fmt(v)}. The ${name} needs ${volts(need)}.${cells.some(b => b) && !nine ? ' Is a cell backwards?' : ''}`
    : `Too much push: ${fmt(v)}! The ${name} needs just ${volts(need)}.`;

  return (
    <div className={`${p.scene} ${building ? p.buildScene : ''}`}>
      <svg viewBox="0 0 400 300" className={p.svg} role="img"
        aria-label={building ? `The ${name} needs ${volts(need)}. ${nine ? 'A 9 V battery is' : `${n} cell${n === 1 ? ' is' : 's are'}`} wired to it${reading != null ? `; the gauge reads ${fmt(v)}` : ''}.`
          : `${n} cells in a row${quiz ? '' : `, ${cells.filter(b => b).length} backwards`}; the push meter reads ${n ? fmt(v) : 'nothing'}`}>
        <Shades id={id} />
        {building && <GadgetDefs />}

        {building ? (
          <>
            <g transform="translate(12 16)"><g key={test?.n ?? 'x'}><Gadget id={target} alive={done} fault={test && !done ? test.kind as 'low' | 'high' : null} /></g></g>
            <Meter id={id} v={reading} cx={296} cy={112} r={74} zone={need} />
          </>
        ) : (
          <Meter id={id} v={reading} cx={200} cy={118} r={92} />
        )}
        {posts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill="var(--chip-rim)" stroke={i ? '#e5484d' : '#8f88b8'} strokeWidth="2.5" />)}

        {/* the rail the cells lie on, and room for more */}
        <rect x={R.x0 - 8} y={R.y + R.r + 4} width={slots * R.W + 16} height="8" rx="4" fill="var(--rail)" />
        {!nine && (mode === 'add' || building) && Array.from({ length: slots - n }, (_, k) => {
          const i = n + k;
          return <rect key={i} x={R.mid(i) - R.len / 2 - 4} y={R.y - R.r - 3} width={R.len + 8} height={R.r * 2 + 6} rx={R.r * .7} className={p.slotGhost} />;
        })}

        {/* the cells, joined by little metal straps */}
        {!nine && cells.map((back, i) => {
          const cx = R.mid(i), q = quiz;
          const state = q && q.status !== 'answering' ? (i === q.right ? p.cellRight : i === q.choice ? p.cellWrong : '') : q?.choice === i ? p.cellPicked : '';
          const tap = mode === 'flip' || mode === 'build' || !!q;
          return (
            <g key={i} className={`${p.cellSlot} ${tap ? p.tappable : ''} ${state}`} {...(tap ? press(() => turn(i)) : {})} {...(i === backAt ? hintIf('cell') : {})}
              aria-label={tap ? (q ? `Cell ${i + 1}` : `Cell ${i + 1}, ${back ? 'backwards' : 'the right way round'}: turn it round`) : undefined}
              aria-pressed={q ? q.choice === i : undefined}>
              {i > 0 && <rect x={R.mid(i - 1) + R.len / 2 + R.r * .3} y={R.y - 3} width={R.W - R.len - R.r * .6} height="6" rx="2" fill={`url(#${id}st)`} />}
              <g key={i === n - 1 ? added : 0} className={i === n - 1 && mode !== 'quiz' && mode !== 'flip' ? p.dropIn : undefined}>
                <Cell id={id} cx={cx} y={R.y} len={R.len} r={R.r} back={back} />
              </g>
              {!q && <Push cx={cx} y={R.y - R.r - 16} W={R.W} back={back} />}
              <rect x={cx - R.W / 2} y={R.y - R.r - 28} width={R.W} height={R.r * 2 + 36} fill="transparent" />
            </g>
          );
        })}
        {nine && <g className={p.dropIn}><g transform={`translate(${nineAt.x} ${R.y + R.r + 4}) scale(${nineAt.s})`}><CellArt id={id} cell="nine" /></g></g>}
        {mode === 'add' && added > 0 && <text key={added} x={R.mid(n - 1)} y={R.y - R.r - 34} textAnchor="middle" className={p.floatUp}>+1.5 V</text>}

        {/* the leads and their clips */}
        {ends ? (
          <>
            <path d={lead(ends[0], endY, ...(nine && building ? posts[1] : posts[0]))} className={`${p.leadWire} ${p.leadBlack}`} />
            <path d={lead(ends[1], endY, ...(nine && building ? posts[0] : posts[1]))} className={`${p.leadWire} ${p.leadRed}`} />
            <Clip x={ends[0]} y={endY} red={false} /><Clip x={ends[1]} y={endY} red />
          </>
        ) : (
          <>
            <path d={lead(R.x0 + 6, R.y, ...posts[0])} className={`${p.leadWire} ${p.leadBlack}`} />
            <path d={lead(R.x0 + 30, R.y, ...posts[1])} className={`${p.leadWire} ${p.leadRed}`} />
            <Clip x={R.x0 + 6} y={R.y} red={false} /><Clip x={R.x0 + 30} y={R.y} red />
          </>
        )}
      </svg>

      {building && <p className={p.hintText} role="status" aria-live="polite">{hint}</p>}
      {mode !== 'quiz' && (!building || test) && (
        <div className={p.caption} aria-live="polite">
          {n || nine ? <Sum cells={cells} nine={nine} /> : <p className={p.factHint}>Add a cell</p>}
        </div>
      )}
      {(mode === 'add' || building) && (
        <div className={p.dock} role="group" aria-label="Build the battery">
          <button type="button" className={p.dockBtn} onClick={add} disabled={n >= slots || done} aria-label="Add a 1.5 V cell" {...hintIf('add')}>
            <CellPic cell="aa" className={p.dockPic} /><span><b>Add</b>1.5 V cell</span>
          </button>
          {building && (
            <button type="button" className={p.dockBtn} onClick={remove} disabled={!n || done} aria-label="Take a cell out" {...hintIf('remove')}>
              <span className={p.dockIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 12h12" /></svg></span><span><b>Take out</b>a cell</span>
            </button>
          )}
          {building && canNine && (
            <button type="button" className={`${p.dockBtn} ${nine ? p.dockOn : ''}`} onClick={swapNine} disabled={done} aria-pressed={nine}>
              <CellPic cell="nine" className={p.dockPic} /><span><b>9 V</b>{nine ? 'in use' : 'battery'}</span>
            </button>
          )}
          {building && (
            <button type="button" className={`${p.dockBtn} ${p.switchOn}`} onClick={switchOn} disabled={done || (!n && !nine)} {...hintIf('switch')}>
              <span className={p.dockIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3v8M7.2 6.6a7 7 0 1 0 9.6 0" /></svg></span><span><b>Switch on</b>the {name}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- inside a 9 V battery */
const FLAT = 6, FW = 150, FH = 21, FX = 43, FB = 256;

/** A 9 V battery: tap it and its case lifts away, showing six flat 1.5 V cells stacked inside. They light one by one
    from the bottom, the push adding up beside each, and the meter counts to 9 V. */
export function NineInside({ onTask }: { onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const [open, setOpen] = useState(false);
  const [lit, setLit] = useState(0);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const tap = () => {
    if (open) return;
    setOpen(true); sfx.whoosh();
    const q = reduced() ? 120 : 430, at = reduced() ? 150 : 900;
    for (let k = 0; k < FLAT; k++) timers.current.push(window.setTimeout(() => { setLit(k + 1); sfx.blip(); }, at + k * q));
    timers.current.push(window.setTimeout(() => { sfx.match(); onTask?.(true); }, at + FLAT * q + 500));
  };
  return (
    <div className={p.scene}>
      <svg viewBox="0 0 400 300" className={p.svg} role="img"
        aria-label={!open ? 'A 9 V battery, closed' : `Inside the 9 V battery: six 1.5 V cells stacked up; ${lit} lit, ${volts(lit * ONE)} so far`}>
        <Shades id={id} />
        <Meter id={id} v={open ? lit * ONE : null} cx={318} cy={150} r={60} />

        {/* the stack of flat cells, bottom first */}
        <g className={open ? p.stackShow : p.stackHide}>
          {Array.from({ length: FLAT }, (_, k) => {
            const top = FB - (k + 1) * (FH + 2), on = k < lit;
            return (
              <g key={k} className={on ? p.flatOn : undefined}>
                <rect x={FX} y={top + 4} width={FW} height={FH - 4} fill={on ? '#3049b0' : '#26357d'} />
                <rect x={FX} y={top + 4} width={FW} height="6" fill="var(--tone)" opacity={on ? 1 : .55} />
                <rect x={FX} y={top + 4} width={FW} height={FH - 4} fill={`url(#${id}sh)`} />
                <ellipse cx={FX + FW / 2} cy={top + 4} rx={FW / 2} ry="4" fill={`url(#${id}face)`} />
                <text x={FX + FW / 2} y={top + FH - 2} textAnchor="middle" className={p.flatText}>1.5 V</text>
                {on && <text x={FX + FW + 14} y={top + FH - 4} className={p.flatSum}>{volts((k + 1) * ONE)}</text>}
              </g>
            );
          })}
          {/* the snaps sit on the top cell */}
          <rect x="84" y={FB - FLAT * (FH + 2) - 6} width="72" height="8" rx="3" fill={`url(#${id}st)`} />
        </g>

        {/* the case: tap it and it lifts away */}
        <g className={`${p.nineCase} ${open ? p.nineGone : p.tappable}`} {...(open ? {} : press(tap))} aria-label={open ? undefined : 'Open the 9 V battery'}>
          <g transform="translate(118 262) scale(2)"><CellArt id={id} cell="nine" /></g>
          {!open && <rect x="8" y="50" width="230" height="212" fill="transparent" />}
        </g>
      </svg>
      <div className={p.caption} aria-live="polite">
        {lit === FLAT ? <p className={p.fact}><b>6 × 1.5 V = 9 V</b>Six cells, stacked + to −</p>
          : <p className={p.factHint}>{open ? 'Counting the cells…' : 'Tap the battery to look inside'}</p>}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- little pictures for check options */
function StackPic({ cells, id }: { cells: boolean[]; id: string }) {
  const n = cells.length, W = Math.min(44, 128 / n), x0 = 70 - (n * W) / 2, len = W * .64, r = 8.5, y = 60;
  return (
    <>
      <Shades id={id} />
      <rect x={x0 - 4} y={y + r + 3} width={n * W + 8} height="5" rx="2.5" fill="var(--rail)" />
      {cells.map((back, i) => {
        const cx = x0 + i * W + W / 2;
        return (
          <g key={i}>
            {i > 0 && <rect x={cx - W + len / 2 + 2} y={y - 2} width={W - len - 4} height="4" fill="#c5cad6" />}
            <Cell id={id} cx={cx} y={y} len={len} r={r} back={back} />
            <Push cx={cx} y={y - r - 12} W={W} back={back} />
          </g>
        );
      })}
    </>
  );
}

export const STACK_PICS = {
  stack2: () => <StackPic id="spTwo" cells={[false, false]} />,
  stack3: () => <StackPic id="spThree" cells={[false, false, false]} />,
  stackFlip: () => <StackPic id="spFlip" cells={[false, true, false]} />,
};
