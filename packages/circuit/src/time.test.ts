import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Circuit } from './index.ts';
import type { ElementSpec } from './types.ts';

const FRAME = 1 / 60;
const within = (actual: number, expected: number, fraction: number, what = '') =>
  assert.ok(Math.abs(actual - expected) <= Math.abs(expected) * fraction, `${what} expected ${expected} ±${fraction * 100}%, got ${actual}`);

const rc = (withBattery = true): ElementSpec[] => [
  withBattery
    ? { kind: 'battery', id: 'bat', pos: 'p', neg: 'n', volts: 9, internalOhms: 0 }
    : { kind: 'wire', id: 'bat', a: 'p', b: 'n' },
  { kind: 'resistor', id: 'r', a: 'p', b: 'm', ohms: 1000 },
  { kind: 'capacitor', id: 'c', pos: 'm', neg: 'n', farads: 1000e-6, ratedVolts: 25, polarized: true },
];

const run = (c: Circuit, seconds: number, dt = FRAME) => {
  let s = c.solve();
  for (let t = 0; t < seconds - 1e-9; t += dt) s = c.step(Math.min(dt, seconds - t));
  return s;
};

test('RC charges to 63% of the supply at one time constant', () => {
  const c = new Circuit(rc());
  const s = run(c, 1.0);
  within(c.time, 1.0, 1e-6, 'time');
  within(s.elements.c.voltage, 9 * (1 - Math.exp(-1)), 0.02, 'cap voltage');
});

test('RC discharges to 37% at one time constant, starting from the remembered charge', () => {
  const charging = new Circuit(rc());
  run(charging, 10, 0.25);
  const discharging = new Circuit(rc(false), charging.getState());
  const start = discharging.solve().elements.c.voltage;
  within(start, 9, 0.01, 'start');
  const s = run(discharging, 1.0);
  within(s.elements.c.voltage, start * Math.exp(-1), 0.02, 'after one τ');
});

test('a huge time step is clamped to 0.25 s and stays accurate', () => {
  const big = new Circuit(rc());
  const s = big.step(5);
  within(big.time, 0.25, 1e-9, 'clamped time');
  const small = run(new Circuit(rc()), 0.25);
  within(s.elements.c.voltage, small.elements.c.voltage, 0.01, 'same as small steps');
});

test('opening a switch mid-run keeps the capacitor charged', () => {
  const c = new Circuit([
    { kind: 'battery', id: 'bat', pos: 'p', neg: 'n', volts: 9, internalOhms: 0 },
    { kind: 'switch', id: 'sw', a: 'p', b: 'q', closed: true },
    { kind: 'resistor', id: 'r', a: 'q', b: 'm', ohms: 1000 },
    { kind: 'capacitor', id: 'c', pos: 'm', neg: 'n', farads: 1000e-6, ratedVolts: 25, polarized: true },
  ]);
  const charged = run(c, 0.5).elements.c.voltage;
  c.set('sw', { closed: false });
  const later = run(c, 1).elements.c.voltage;
  within(later, charged, 0.01, 'held charge');
});

test('after a step, the capacitor reports the charging current flowing through it', () => {
  const c = new Circuit(rc());
  const s = c.step(FRAME);
  assert.ok(s.elements.r.current > 0.008, `resistor ${s.elements.r.current}`);
  within(s.elements.c.current, s.elements.r.current, 0.01, 'capacitor current equals series resistor current');
  assert.ok(s.elements.c.power > 0, 'capacitor power');
});
