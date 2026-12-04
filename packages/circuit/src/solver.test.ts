import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Circuit } from './index.ts';
import type { Snapshot } from './types.ts';

const near = (actual: number, expected: number, tol: number, what = '') =>
  assert.ok(Math.abs(actual - expected) <= tol, `${what} expected ${expected} ±${tol}, got ${actual}`);

const allFinite = (s: Snapshot) => {
  for (const v of Object.values(s.voltages)) assert.ok(Number.isFinite(v), 'voltage not finite');
  for (const e of Object.values(s.elements)) for (const k of ['current', 'voltage', 'power'] as const)
    assert.ok(Number.isFinite(e[k]), `${k} not finite`);
};

test('divider: 9 V across 1 kΩ + 2 kΩ puts 6 V in the middle', () => {
  const s = new Circuit([
    { kind: 'battery', id: 'bat', pos: 'p', neg: 'n', volts: 9, internalOhms: 0 },
    { kind: 'resistor', id: 'r1', a: 'p', b: 'm', ohms: 1000 },
    { kind: 'resistor', id: 'r2', a: 'm', b: 'n', ohms: 2000 },
  ]).solve();
  near(s.voltages.m - s.voltages.n, 6, 1e-6, 'middle');
});

test('series and parallel: 1 kΩ + (2 kΩ ∥ 2 kΩ) draws 4.5 mA', () => {
  const s = new Circuit([
    { kind: 'battery', id: 'bat', pos: 'p', neg: 'n', volts: 9, internalOhms: 0 },
    { kind: 'resistor', id: 'r1', a: 'p', b: 'm', ohms: 1000 },
    { kind: 'resistor', id: 'r2', a: 'm', b: 'n', ohms: 2000 },
    { kind: 'resistor', id: 'r3', a: 'm', b: 'n', ohms: 2000 },
  ]).solve();
  near(s.elements.bat.current, 0.0045, 1e-6, 'battery current');
  near(s.elements.r1.current, 0.0045, 1e-6, 'r1 current');
});

test('internal resistance limits the current', () => {
  const s = new Circuit([
    { kind: 'battery', id: 'bat', pos: 'p', neg: 'n', volts: 9, internalOhms: 1.8 },
    { kind: 'resistor', id: 'r', a: 'p', b: 'n', ohms: 10 },
  ]).solve();
  near(s.elements.bat.current, 9 / 11.8, 1e-3, 'current');
  assert.equal(s.shortCircuit, false);
});

test('a wire across the battery is a short: 5 A, flagged, no NaN', () => {
  const s = new Circuit([
    { kind: 'battery', id: 'bat', pos: 'p', neg: 'n', volts: 9, internalOhms: 1.8 },
    { kind: 'wire', id: 'w', a: 'p', b: 'n' },
  ]).solve();
  near(s.elements.bat.current, 5, 0.01, 'short current');
  assert.equal(s.shortCircuit, true);
  allFinite(s);
});

test('switch: open passes nothing, closed passes 9 mA', () => {
  const c = new Circuit([
    { kind: 'battery', id: 'bat', pos: 'p', neg: 'n', volts: 9, internalOhms: 0 },
    { kind: 'resistor', id: 'r', a: 'p', b: 'm', ohms: 1000 },
    { kind: 'switch', id: 'sw', a: 'm', b: 'n', closed: false },
  ]);
  assert.ok(Math.abs(c.solve().elements.r.current) < 1e-9, 'open switch leaks');
  c.set('sw', { closed: true });
  const s = c.solve();
  near(s.elements.r.current, 0.009, 1e-4, 'closed');
  assert.equal(s.elements.sw.closed, true);
});

test('set changes a resistance', () => {
  const c = new Circuit([
    { kind: 'battery', id: 'bat', pos: 'p', neg: 'n', volts: 9, internalOhms: 0 },
    { kind: 'resistor', id: 'r', a: 'p', b: 'n', ohms: 1000 },
  ]);
  c.set('r', { ohms: 100 });
  near(c.solve().elements.r.current, 0.09, 1e-6, 'after set');
});

test('an empty circuit solves to nothing', () => {
  const s = new Circuit([]).solve();
  assert.deepEqual(s.voltages, {});
  assert.deepEqual(s.elements, {});
  assert.equal(s.converged, true);
});

test('a floating resistor carries no current and stays finite', () => {
  const s = new Circuit([
    { kind: 'battery', id: 'bat', pos: 'p', neg: 'n', volts: 9, internalOhms: 1.8 },
    { kind: 'resistor', id: 'r', a: 'x', b: 'y', ohms: 1000 },
  ]).solve();
  assert.ok(Math.abs(s.elements.r.current) < 1e-9);
  allFinite(s);
});
