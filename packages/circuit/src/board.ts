// The half-size breadboard (400 tie points): 30 columns × rows a–j, split by the centre channel, plus four
// power rails of 25 holes in groups of five. The 3D breadboard places its holes from holeGrid().
import type { Net } from './types.ts';

/** '12c' (column 12, row c), or a rail hole: 'T+7', 'T-7', 'B+7', 'B-7' (position 1–25). */
export type Hole = string;

export const BOARD = { columns: 30, rows: 'abcdefghij', railHoles: 25, pitch: 2.54 } as const;
const RAILS = ['T+', 'T-', 'B-', 'B+'] as const;
/** Where each rail sits across the board, in pitches (rows a–e are 0–4, f–j are 7–11). */
const RAIL_Y: Record<(typeof RAILS)[number], number> = { 'T+': -3, 'T-': -2, 'B-': 13, 'B+': 14 };

const MAIN = /^([1-9]|[12][0-9]|30)([a-j])$/;
const RAIL = /^([TB][+-])([1-9]|1[0-9]|2[0-5])$/;

export function isHole(h: string): h is Hole { return MAIN.test(h) || RAIL.test(h); }

/** The strip a hole belongs to: a–e of a column, f–j of a column, or a whole rail. */
export function holeNet(h: Hole): Net {
  const m = MAIN.exec(h);
  if (m) return `c${m[1]}:${'abcde'.includes(m[2]) ? 'top' : 'bot'}`;
  const r = RAIL.exec(h);
  if (r) return `rail:${r[1]}`;
  throw new Error(`breadboard: no hole "${h}"`);
}

/** A hole's position in pitches: columns along x (column 1 at 0), rows down y. */
export function holeGrid(h: Hole): { x: number; y: number } {
  const m = MAIN.exec(h);
  if (m) {
    const row = BOARD.rows.indexOf(m[2]);
    return { x: Number(m[1]) - 1, y: row < 5 ? row : row + 2 };
  }
  const r = RAIL.exec(h);
  if (r) {
    const k = Number(r[2]) - 1;
    return { x: k + Math.floor(k / 5) + 1.5, y: RAIL_Y[r[1] as (typeof RAILS)[number]] };
  }
  throw new Error(`breadboard: no hole "${h}"`);
}

export function allHoles(): Hole[] {
  const holes: Hole[] = [];
  for (let c = 1; c <= BOARD.columns; c++) for (const r of BOARD.rows) holes.push(`${c}${r}`);
  for (const rail of RAILS) for (let k = 1; k <= BOARD.railHoles; k++) holes.push(`${rail}${k}`);
  return holes;
}
