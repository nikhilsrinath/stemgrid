import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Circuit, toElements, type Placement } from './index.ts';

const near = (actual: number, expected: number, tol: number, what = '') =>
  assert.ok(Math.abs(actual - expected) <= tol, `${what} expected ${expected} ±${tol}, got ${actual}`);

const firstBuild = (withResistor = true): Placement[] => [
  { id: 'bat', part: 'battery9v', holes: { pos: 'T+1', neg: 'T-1' } },
  { id: 'w1', part: 'jumper', value: 'red', holes: { a: 'T+3', b: '10a' } },
  withResistor
    ? { id: 'r', part: 'resistor', value: 470, holes: { a: '10c', b: '14c' } }
    : { id: 'r', part: 'jumper', value: 'yellow', holes: { a: '10c', b: '14c' } },
  { id: 'led', part: 'led', value: 'red', holes: { anode: '14e', cathode: '15e' } },
  { id: 'w2', part: 'jumper', value: 'black', holes: { a: '15a', b: 'T-5' } },
];

test('the first build on the breadboard lights the LED at about 15 mA', () => {
  const s = new Circuit(toElements(firstBuild())).solve();
  near(s.elements.led.current, 0.015, 0.0005, 'LED current');
});

test('skipping the resistor (a wire in its place) pops the LED', () => {
  const c = new Circuit(toElements(firstBuild(false)));
  for (let i = 0; i < 12; i++) c.step(1 / 60);
  assert.equal(c.solve().elements.led.damaged, true);
});

const buttonCircuit = (closed: boolean, resistorTo: string, batteryAt = '20a'): Placement[] => [
  { id: 'bat', part: 'battery9v', holes: { pos: batteryAt, neg: 'B-1' } },
  { id: 'btn', part: 'button', holes: { 1: '20e', 2: '20f', 3: '22e', 4: '22f' }, state: { closed } },
  { id: 'r', part: 'resistor', value: 1000, holes: { a: resistorTo, b: 'B-3' } },
];

test('the button joins columns 20 and 22 only while pressed', () => {
  const open = new Circuit(toElements(buttonCircuit(false, '22c'))).solve();
  assert.ok(Math.abs(open.elements.r.current) < 1e-6, `open leaks ${open.elements.r.current}`);
  const pressed = new Circuit(toElements(buttonCircuit(true, '22c'))).solve();
  near(pressed.elements.r.current, 9 / 1001.8, 2e-4, 'pressed');
});

test('legs 1 and 2 are always joined inside the button, across the channel', () => {
  const s = new Circuit(toElements(buttonCircuit(false, '20h'))).solve();
  near(s.elements.r.current, 9 / 1001.8, 2e-4, 'through the internal pair');
});

test('a half-built board: a battery with one lead in and a loose LED', () => {
  const s = new Circuit(toElements([
    { id: 'bat', part: 'battery9v', holes: { pos: 'T+1', neg: null } },
    { id: 'led', part: 'led', value: 'green', holes: { anode: '3a' } },
  ])).solve();
  assert.equal(s.elements.led.current, 0);
  for (const v of Object.values(s.voltages)) assert.ok(Number.isFinite(v));
});

test('unknown holes are rejected with a clear message', () => {
  assert.throws(() => toElements([{ id: 'r', part: 'resistor', value: 470, holes: { a: '40a', b: '1a' } }]), /40a/);
});
