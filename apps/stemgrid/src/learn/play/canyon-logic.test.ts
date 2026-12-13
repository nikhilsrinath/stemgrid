import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, SHAPES, outOfPlace, rot, solve, type Cell } from './canyon-logic.ts';

const cellsOf = (grid: string[]): Cell[][] => grid.map(r => [...r].map(ch => (ch === '.' || ch === 'R' ? { kind: ch, shape: 0 } : { kind: 'wire', shape: SHAPES[ch] })));
const zero = (grid: string[]) => grid.map(r => [...r].map(() => 0));
const start = (turn: string[]) => turn.map(r => [...r].map(ch => (ch === '.' ? 0 : Number(ch))));

for (const [n, L] of Object.entries(LEVELS)) {
  test(`level ${n}: its grid is well formed`, () => {
    assert.equal(L.grid.length, 5); assert.equal(L.turn.length, 5);
    L.grid.forEach((r, y) => {
      assert.equal(r.length, 7, `row ${y}`); assert.equal(L.turn[y].length, 7, `turn row ${y}`);
      [...r].forEach((ch, x) => {
        const piece = ch !== '.' && ch !== 'R';
        assert.ok(!piece || ch in SHAPES, `unknown piece ${ch}`);
        assert.equal(L.turn[y][x] !== '.', piece, `level ${n} (${x},${y}): a turn for every piece and only pieces`);
      });
    });
  });
  test(`level ${n}: solved, the beacon lights`, () => assert.equal(solve(cellsOf(L.grid), zero(L.grid)).state, 'lit'));
  test(`level ${n}: it doesn't start solved`, () => assert.notEqual(solve(cellsOf(L.grid), start(L.turn)).state, 'lit'));
}
test('level 2 starts as a short circuit', () => assert.equal(solve(cellsOf(LEVELS[2].grid), start(LEVELS[2].turn)).state, 'short'));
test('level 4: lit except for the middle tees is a short', () => {
  const t = zero(LEVELS[4].grid); t[0][3] = 2; t[4][3] = 2;
  assert.equal(solve(cellsOf(LEVELS[4].grid), t).state, 'short');
  t[0][3] = 0; assert.equal(solve(cellsOf(LEVELS[4].grid), t).state, 'lit');
});
test('a lit path runs from + through the beacon to −', () => {
  const r = solve(cellsOf(LEVELS[1].grid), zero(LEVELS[1].grid));
  assert.equal(r.path[0], 'P'); assert.equal(r.path[r.path.length - 1], 'M'); assert.ok(r.path.includes('LAMP_AB'));
});
test('level 1 is for beginners: three pieces out, each one tap from right', () => {
  const L = LEVELS[1], cells = cellsOf(L.grid), t = start(L.turn), out = outOfPlace(cells, t);
  assert.equal(out.length, 3);
  for (const [x, y] of out) assert.equal(rot(cells[y][x].shape, t[y][x] + 1), cells[y][x].shape, `(${x},${y}) needs one tap`);
  for (const [x, y] of out) t[y][x] += 1;
  assert.equal(solve(cells, t).state, 'lit');
});
