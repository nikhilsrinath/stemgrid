/* The canyon puzzle's levels and its circuit solver (canyon.tsx draws it). Plain TypeScript, so it can be tested on
   its own: canyon-logic.test.ts checks that every level is solvable and doesn't start solved. */

/* ---------------------------------------------------------------- the levels */
/* Each level is its grid as solved: '.' empty air over the river, 'R' a rock, and wire pieces: '-' and '|' straights,
   'a' └ (up and right), 'b' ┌ (right and down), 'c' ┐ (down and left), 'd' ┘ (left and up), and tees named by the
   end they don't have: 'n' ┬ (no up), 'e' ┤ (no right), 's' ┴ (no down), 'w' ├ (no left). `turn` says how many
   quarter turns (clockwise) each piece starts away from solved, row by row ('0' to '3', '.' for no piece). Rows 1 and
   3 meet the battery (+ above −) and the beacon. */
export const COLS = 7, ROWS = 5, PLUS = 1, MINUS = 3;
/** `help` (the first levels, for beginners): pieces out of place glow and the message counts them. */
export type Level = { grid: string[]; turn: string[]; help?: boolean };
export const LEVELS: Record<number, Level> = {
  // Close the loop: up and over one rock, out and back. A beginner's level: only three pieces are out (one gap in
  // each wire and one on the way over the rock), each fixed with a single tap, and they glow
  1: {
    grid: ['..b-c..', '--dRa--', '.......', '-------', '.......'],
    turn: ['..300..', '010.000', '.......', '0000100', '.......'],
    help: true,
  },
  // The short cut: the middle link joins the two lines; turn it away
  2: {
    grid: ['.......', '---s---', '...|...', '---s---', '.......'],
    turn: ['.......', '0002000', '...0...', '0000000', '.......'],
    help: true,
  },
  // Bridge the Canyon, part 1: up and over the rocks
  3: {
    grid: ['b-cRb-c', 'd.|R|.a', '..a-d..', '--cRb--', '..a-d..'],
    turn: ['110.211', '2.1.1.3', '..210..', '011.310', '..112..'],
  },
  // Bridge the Canyon, part 2: a sneaky short cut down the middle
  4: {
    grid: ['.b-s-c.', '-dR|Ra-', '...|...', '-c.|.b-', '.a-n-d.'],
    turn: ['.30212.', '01.0.21', '...0...', '12.0.10', '.11213.'],
  },
};

/* ---------------------------------------------------------------- the circuit */
// ends: N 1, E 2, S 4, W 8
export const N = 1, E = 2, S = 4, W = 8;
export const SHAPES: Record<string, number> = { '-': E | W, '|': N | S, a: N | E, b: E | S, c: S | W, d: W | N, n: E | S | W, e: N | S | W, s: N | E | W, w: N | E | S };
export const rot = (m: number, k: number) => { let r = m; for (let i = 0; i < ((k % 4) + 4) % 4; i++) r = ((r << 1) | (r >> 3)) & 15; return r; };
const DIRS: [number, number, number, number][] = [[N, 0, -1, S], [E, 1, 0, W], [S, 0, 1, N], [W, -1, 0, E]];

export type Cell = { kind: '.' | 'R' | 'wire'; shape: number };
export type State = 'open' | 'short' | 'lit';

/** Solves a layout: which way the charges go (cells in order from + round to −, through the beacon if lit). */
export function solve(cells: Cell[][], turns: number[][]) {
  const mask = (x: number, y: number) => (cells[y]?.[x]?.kind === 'wire' ? rot(cells[y][x].shape, turns[y][x]) : 0);
  // the graph: cells, plus four ends: + (P), − (M), the beacon's top (A) and bottom (B)
  const key = (x: number, y: number) => `${x},${y}`;
  const adj = new Map<string, string[]>();
  const link = (a: string, b: string) => { (adj.get(a) ?? adj.set(a, []).get(a)!).push(b); (adj.get(b) ?? adj.set(b, []).get(b)!).push(a); };
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    const m = mask(x, y); if (!m) continue;
    for (const [d, dx, dy, back] of DIRS) if (m & d && mask(x + dx, y + dy) & back && (d === E || d === S)) link(key(x, y), key(x + dx, y + dy));
  }
  if (mask(0, PLUS) & W) link('P', key(0, PLUS));
  if (mask(0, MINUS) & W) link('M', key(0, MINUS));
  if (mask(COLS - 1, PLUS) & E) link('A', key(COLS - 1, PLUS));
  if (mask(COLS - 1, MINUS) & E) link('B', key(COLS - 1, MINUS));
  const route = (from: string, to: string) => {
    const prev = new Map<string, string>([[from, '']]), q = [from];
    while (q.length) {
      const n = q.shift()!; if (n === to) break;
      for (const m of adj.get(n) ?? []) if (!prev.has(m)) { prev.set(m, n); q.push(m); }
    }
    if (!prev.has(to)) return null;
    const out: string[] = []; for (let n: string = to; n; n = prev.get(n)!) out.unshift(n);
    return out;
  };
  const short = route('P', 'M');
  if (short) return { state: 'short' as State, path: short };
  const pa = route('P', 'A'), mb = route('M', 'B'), pb = route('P', 'B'), ma = route('M', 'A');
  if (pa && mb) return { state: 'lit' as State, path: [...pa, 'LAMP_AB', ...mb.reverse()] };
  if (pb && ma) return { state: 'lit' as State, path: [...pb, 'LAMP_BA', ...ma.reverse()] };
  return { state: 'open' as State, path: [] as string[] };
}


/** The pieces that aren't turned the way the level's answer has them (a straight turned half round still counts as
    right), for a `help` level's glow. */
export function outOfPlace(cells: Cell[][], turns: number[][]) {
  const out: [number, number][] = [];
  cells.forEach((row, y) => row.forEach((c, x) => { if (c.kind === 'wire' && rot(c.shape, turns[y][x]) !== c.shape) out.push([x, y]); }));
  return out;
}
