'use client';

/* Wire World's canyon: the puzzle of lessons 2 and 3 and the ending project (Bridge the Canyon). A battery stands on
   the left cliff and a beacon on the right; between them, wire pieces on stone pillars over the canyon's river. Tap
   a piece to turn it. The circuit is solved for real, not by matching a picture:
   - pieces join where both have an end facing each other; the battery's + and − and the beacon's two ends join the
     pieces beside them
   - if + is joined to − by wires alone, that's a short circuit: the charges race round that way, the beacon stays dark
     and the battery heats up (even if the beacon is joined too: the charges take the easy way)
   - if + reaches one end of the beacon and − the other, the loop is whole and the beacon lights, with the charges
     flowing out of +, through the beacon and back into −
   - anything else has a gap somewhere, and nothing moves
   Any layout that does that counts, so there can be more than one answer. Charges sit in every wire; they only move
   round the loop that's whole. With reduced motion they stand still. */

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { Shades, press, reduced, type Task } from './kit';
import { runFlow } from './safety';
import { Cell as StandingCell, GlowDef } from './wire';
import { COLS, E, LEVELS, MINUS, N, PLUS, ROWS, S, SHAPES, W, outOfPlace, rot, solve, type Cell, type State } from './canyon-logic';
import p from './play.module.css';

/* ---------------------------------------------------------------- the drawing */
const X0 = 62, Y0 = 26, C = 40;                         // the grid's top left and a cell's size
const cx = (x: number) => X0 + C * x + C / 2, cy = (y: number) => Y0 + C * y + C / 2;
const BAT = 30, LAMP = 372, RX = X0 + C * COLS;          // the battery and beacon's x, the grid's right edge
const LAMP_Y = 40;

/** The charges' way as an SVG path, from + round to − (or + straight to − when it's shorted). */
function routeD(path: string[]) {
  const pts: [number, number][] = [[BAT, cy(PLUS)]];
  for (const n of path) {
    if (n === 'P') pts.push([X0 - 4, cy(PLUS)]);
    else if (n === 'M') pts.push([X0 - 4, cy(MINUS)]);
    else if (n === 'A' || n === 'B') pts.push([RX + 4, cy(n === 'A' ? PLUS : MINUS)]);
    else if (n === 'LAMP_AB' || n === 'LAMP_BA') {
      const [y1, y2] = n === 'LAMP_AB' ? [cy(PLUS), cy(MINUS)] : [cy(MINUS), cy(PLUS)];
      const [x1, x2] = n === 'LAMP_AB' ? [LAMP - 6, LAMP + 6] : [LAMP + 6, LAMP - 6];
      pts.push([x1, y1], [x1, LAMP_Y + 8], [x2, LAMP_Y + 8], [x2, y2], [RX + 4, y2]);
    } else { const [x, y] = n.split(',').map(Number); pts.push([cx(x), cy(y)]); }
  }
  pts.push([BAT, cy(MINUS)]);
  return `M${pts.map(([x, y]) => `${x} ${y}`).join('L')}`;
}

/** The canyon. `level` (1 to 4) is a puzzle: done when the beacon lights; clean if no short circuit was made on the
    way (one the level starts with doesn't count). `beacon` is the finale, every wire laid: with a task, flip the
    switch to light the beacon; without one, the canyon before any wires, beacon dark. */
export function Canyon({ level, beacon, onTask }: { level: number; beacon: boolean; onTask?: Task }) {
  const id = useId().replace(/:/g, '');
  const L = LEVELS[beacon ? 4 : level] ?? LEVELS[1];
  const cells = useMemo<Cell[][]>(() => L.grid.map(r => [...r].map(ch => (ch === '.' || ch === 'R' ? { kind: ch, shape: 0 } : { kind: 'wire', shape: SHAPES[ch] ?? 0 }))), [L]);
  const bare = beacon && !onTask;                          // the canyon before the wires
  const [turns, setTurns] = useState<number[][]>(() => L.turn.map(r => [...r].map(ch => (beacon ? 0 : ch === '.' ? 0 : Number(ch)))));
  const [spin, setSpin] = useState<number[][]>(() => turns.map(r => r.map(t => t * 90)));     // drawn angles, always forward
  const [switched, setSwitched] = useState(!beacon);
  const solved = useMemo(() => solve(cells, turns), [cells, turns]);
  const state: State = switched ? solved.state : 'open';
  const told = useRef(false), shorts = useRef(0), was = useRef<State>(state);
  const [heat, setHeat] = useState(0);

  useEffect(() => {
    if (state === was.current) return;
    if (state === 'short') { shorts.current += 1; sfx.zap(); setTimeout(() => sfx.wrong(), 150); }
    if (state === 'lit') { sfx.click(); setTimeout(() => sfx.hum(), 120); }
    was.current = state;
    if (state === 'lit' && !told.current && onTask) { told.current = true; setTimeout(() => { sfx.right(); onTask(shorts.current === 0); }, reduced() ? 300 : 1500); }
  }, [state, onTask]);
  useEffect(() => {
    let raf = 0, last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      setHeat(h => { const n = was.current === 'short' ? Math.min(1, h + dt / 1.5) : Math.max(0, h - dt / 2); return Math.abs(n - h) < 1e-4 ? h : n; });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const d = state === 'open' ? '' : routeD(solved.path);
  const pathEl = useRef<SVGPathElement>(null), dots = useRef<(SVGCircleElement | null)[]>([]);
  const fast = useRef(false); fast.current = state === 'short';
  useEffect(() => {
    const el = pathEl.current; if (!el || !d) return;
    const Lg = el.getTotalLength();
    let sLamp = Infinity;
    if (state === 'lit') { for (let s = 0; s < Lg; s += 3) { const q = el.getPointAtLength(s); if (q.y <= LAMP_Y + 9) { sLamp = s; break; } } }
    return runFlow(el, dots.current, () => (fast.current ? 300 : 70), (c, s) => {
      c.style.opacity = s < 6 || s > Lg - 6 ? '0' : '1';
      c.style.fill = fast.current ? '#fff1b8' : s < sLamp ? '#ffd54a' : '#a07a3a';
    });
  }, [d, state]);
  const onPath = useMemo(() => new Set(solved.path), [solved.path]);
  // a beginner's level: the pieces still out of place glow, and the message counts them
  const help = !!L.help && !beacon;
  const out = useMemo(() => (help ? new Set(outOfPlace(cells, turns).map(([x, y]) => `${x},${y}`)) : new Set<string>()), [help, cells, turns]);

  const turn = (x: number, y: number) => {
    if (beacon || told.current) return;
    sfx.turn();
    const c = cells[y][x];
    if (help && c.kind === 'wire' && rot(c.shape, turns[y][x] + 1) === c.shape && rot(c.shape, turns[y][x]) !== c.shape) setTimeout(() => sfx.match(), 90);
    setTurns(t => t.map((r, j) => r.map((v, i) => (i === x && j === y ? (v + 1) % 4 : v))));
    setSpin(t => t.map((r, j) => r.map((v, i) => (i === x && j === y ? v + 90 : v))));
  };
  const flip = () => { if (switched) return; setSwitched(true); sfx.click(); };

  const msg = bare ? '' : beacon ? (switched ? 'The beacon is shining!' : 'Flip the switch!')
    : state === 'lit' ? 'The beacon is lit!' : state === 'short' ? 'Short circuit! The charges are skipping the beacon.'
    : help && out.size ? `${out.size === 1 ? '1 piece' : `${out.size} pieces`} to fix. Tap the glowing ${out.size === 1 ? 'one' : 'ones'} to turn ${out.size === 1 ? 'it' : 'them'}`
    : 'Turn the pieces to make a whole loop';
  const h = reduced() ? (state === 'short' ? 1 : 0) : heat;
  return (
    <div className={p.scene} style={{ ['--heat' as string]: h.toFixed(3) }}>
      <svg viewBox="0 0 400 236" className={p.svg} role="img"
        aria-label={`The canyon: a battery on the left cliff and a beacon on the right. ${state === 'lit' ? 'The loop is whole and the beacon shines.' : state === 'short' ? 'A short circuit: + is joined straight to −, the beacon is dark and the battery is hot.' : 'There is a gap: nothing flows.'}`}>
        <Shades id={id} />
        <GlowDef id={id} />
        <defs>
          <linearGradient id={`${id}river`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#3aa0e0" /><stop offset=".5" stopColor="#62c3f5" /><stop offset="1" stopColor="#3aa0e0" />
          </linearGradient>
          <linearGradient id={`${id}rock`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9884a" /><stop offset="1" stopColor="#8a4418" /></linearGradient>
        </defs>
        {/* the canyon: its far wall, the river at the bottom, and the two cliffs */}
        <path d={`M${X0 - 6} 30Q200 8 ${RX + 6} 30V236H${X0 - 6}Z`} className={p.canyonWall} />
        <path d={`M${X0} 214Q150 204 200 214T${RX} 212V236H${X0}Z`} fill={`url(#${id}river)`} className={p.river} />
        <path d={`M${X0 + 10} 222q14-4 28 0M${X0 + 120} 226q14-4 28 0M${X0 + 200} 220q14-4 28 0`} className={p.ripple} />
        <path d={`M0 ${cy(PLUS) - 30}H${X0 - 2}L${X0 - 8} 236H0Z`} fill={`url(#${id}rock)`} />
        <path d={`M${RX + 2} ${cy(PLUS) - 30}H400V236H${RX + 8}Z`} fill={`url(#${id}rock)`} />

        {/* the pillars and their pieces */}
        {cells.map((row, y) => row.map((c, x) => {
          if (c.kind === '.') return null;
          const X = X0 + C * x, Y = Y0 + C * y;
          if (c.kind === 'R') return (
            <g key={`${x},${y}`}><rect x={X + 4} y={Y + 26} width={C - 8} height={236 - Y - 26} className={p.pillar} />
              <path d={`M${X + 5} ${Y + 32}Q${X + 6} ${Y + 8} ${X + 20} ${Y + 6}Q${X + 36} ${Y + 8} ${X + 35} ${Y + 32}Z`} className={p.boulder} /></g>
          );
          const m = c.shape, live = state !== 'open' && onPath.has(`${x},${y}`);
          return (
            <g key={`${x},${y}`}>
              <rect x={X + 6} y={Y + 30} width={C - 12} height={236 - Y - 30} className={p.pillar} />
              <g className={`${p.tile} ${bare || beacon ? '' : p.tappable}`} {...(bare || beacon ? {} : press(() => turn(x, y)))} {...(state !== 'lit' && out.has(`${x},${y}`) ? { 'data-hint': '' } : {})} aria-label={bare || beacon ? undefined : `Turn the piece in row ${y + 1}, column ${x + 1}`}>
                <rect x={X + 2} y={Y + 2} width={C - 4} height={C - 4} rx="7" className={`${p.tileTop} ${state !== 'lit' && out.has(`${x},${y}`) ? p.tileOut : ''}`} />
                {!bare && (
                  <g style={{ transform: `rotate(${spin[y][x]}deg)`, transformOrigin: `${X + C / 2}px ${Y + C / 2}px` }} className={p.tileSpin}>
                    {[N, E, S, W].filter(dd => m & dd).map(dd => {
                      const [ex, ey] = dd === N ? [0, -1] : dd === E ? [1, 0] : dd === S ? [0, 1] : [-1, 0];
                      return (
                        <g key={dd}>
                          <path d={`M${X + C / 2} ${Y + C / 2}l${ex * C / 2} ${ey * C / 2}`} className={live ? (state === 'short' ? p.tileHot : p.tileLive) : p.tileWire} />
                          {!live && <circle cx={X + C / 2 + ex * C / 4} cy={Y + C / 2 + ey * C / 4} r="3" className={p.dot} style={{ fill: '#8f88b8' }} />}
                        </g>
                      );
                    })}
                    <circle cx={X + C / 2} cy={Y + C / 2} r="4.5" className={live ? p.tileJointLive : p.tileJoint} />
                  </g>
                )}
              </g>
            </g>
          );
        }))}

        {/* the battery on the left cliff, its wires to rows 1 and 3, and the finale's switch */}
        <path d={`M${BAT} ${cy(PLUS) + 14}V${cy(PLUS)}H${X0}`} className={p.wire} />
        <path d={`M${BAT} ${cy(MINUS) - 14}V${cy(MINUS)}H${X0}`} className={p.wire} />
        {/* a real D-size look: the shaded standing cell everyone met on Battery Planet, + at the top */}
        <rect x={BAT - 24} y={cy(PLUS) + 4} width="48" height={cy(MINUS) - cy(PLUS) - 8} rx="12" className={p.hotGlow} style={{ opacity: h * .55 }} />
        <ellipse cx={BAT} cy={cy(MINUS) - 9} rx="17" ry="4" fill="#000" opacity=".22" />
        <StandingCell id={id} x={BAT} y={cy(MINUS) - 10} k={.78} />
        <text x={BAT + 21} y={cy(PLUS) + 14} textAnchor="middle" className={p.canyonSign}>+</text>
        <text x={BAT + 21} y={cy(MINUS) - 10} textAnchor="middle" className={p.canyonSign}>−</text>
        {beacon && onTask && (
          <g className={`${p.tappable} ${switched ? '' : p.canyonSwitch}`} {...(switched ? {} : press(flip))} aria-label={switched ? undefined : 'Flip the big switch'}>
            <rect x={BAT + 2} y={cy(PLUS) - 22} width="28" height="30" fill="transparent" />
            <circle cx={BAT + 6} cy={cy(PLUS)} r="3.5" className={p.contact} /><circle cx={BAT + 26} cy={cy(PLUS)} r="3.5" className={p.contact} />
            <path d={`M${BAT + 6} ${cy(PLUS)}l20 0`} className={p.switchArm} style={{ transform: switched ? 'none' : 'rotate(-35deg)', transformOrigin: `${BAT + 6}px ${cy(PLUS)}px` }} />
            {!switched && <circle cx={BAT + 18} cy={cy(PLUS) - 8} r="14" className={p.pulse} />}
          </g>
        )}

        {/* the beacon on the right cliff: a tower with the lamp on top, its two wires down to rows 1 and 3 */}
        <path d={`M${RX} ${cy(PLUS)}H${LAMP - 6}V${LAMP_Y + 8}`} className={p.wire} />
        <path d={`M${RX} ${cy(MINUS)}H${LAMP + 6}V${LAMP_Y + 8}`} className={p.wire} />
        <path d={`M${LAMP - 12} 236L${LAMP - 8} ${LAMP_Y + 14}H${LAMP + 8}L${LAMP + 12} 236Z`} className={p.tower} />
        {state === 'lit' && <path d={`M${LAMP} ${LAMP_Y}L${LAMP - 160} ${LAMP_Y - 46}L${LAMP - 160} ${LAMP_Y + 30}Z`} className={p.beam} />}
        <circle cx={LAMP} cy={LAMP_Y} r="48" fill={`url(#${id}g)`} style={{ opacity: state === 'lit' ? 1 : 0, transition: 'opacity .4s' }} />
        <rect x={LAMP - 14} y={LAMP_Y + 8} width="28" height="8" rx="2" fill="#5d6375" />
        <circle cx={LAMP} cy={LAMP_Y} r="11" className={p.bulb} style={{ fill: state === 'lit' ? '#fff3c4' : undefined }} />
        <path d={`M${LAMP - 12} ${LAMP_Y - 8}Q${LAMP} ${LAMP_Y - 22} ${LAMP + 12} ${LAMP_Y - 8}`} fill="#5d6375" />

        {d && <path ref={pathEl} d={d} fill="none" stroke="none" />}
        {d && Array.from({ length: 34 }, (_, i) => <circle key={`${d.length}:${i}`} ref={c => { dots.current[i] = c; }} r="3.6" className={p.dot} cx={BAT} cy={cy(PLUS)} />)}
      </svg>
      {msg && <p className={`${p.testMsg} ${state === 'short' && !beacon ? p.testBad : state === 'lit' ? p.testGood : ''}`} role="status" aria-live="polite">{msg}</p>}
    </div>
  );
}
