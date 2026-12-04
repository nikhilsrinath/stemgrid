import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Circuit, placementProblem, toElements, type Placement } from './index.ts';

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

// the resistor runs from the button's column to the nearest minus rail (a real resistor reaches 3–8 holes)
const RESISTOR_TO_RAIL: Record<string, string> = { '22a': 'T-15', '20j': 'B-14' };
const buttonCircuit = (closed: boolean, resistorFrom: string, batteryAt = '20a'): Placement[] => [
  { id: 'bat', part: 'battery9v', holes: { pos: batteryAt, neg: 'B-1' } },
  { id: 'rails', part: 'jumper', value: 'black', holes: { a: 'B-2', b: 'T-2' } },
  { id: 'btn', part: 'button', holes: { 1: '20e', 2: '20f', 3: '22e', 4: '22f' }, state: { closed } },
  { id: 'r', part: 'resistor', value: 1000, holes: { a: resistorFrom, b: RESISTOR_TO_RAIL[resistorFrom] } },
];

test('the button joins columns 20 and 22 only while pressed', () => {
  const open = new Circuit(toElements(buttonCircuit(false, '22a'))).solve();
  assert.ok(Math.abs(open.elements.r.current) < 1e-6, `open leaks ${open.elements.r.current}`);
  const pressed = new Circuit(toElements(buttonCircuit(true, '22a'))).solve();
  near(pressed.elements.r.current, 9 / 1001.8, 2e-4, 'pressed');
});

test('legs 1 and 2 are always joined inside the button, across the channel', () => {
  const s = new Circuit(toElements(buttonCircuit(false, '20j'))).solve();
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

test('legs at a fixed spacing must reach their holes, in any of the four turns', () => {
  const led = (anode: string, cathode: string): Placement => ({ id: 'led', part: 'led', value: 'red', holes: { anode, cathode } });
  for (const [a, c] of [['14e', '15e'], ['15e', '14e'], ['14d', '14e'], ['14e', '14d']]) assert.equal(placementProblem(led(a, c)), null, `${a}-${c}`);
  for (const [a, c] of [['14e', '20e'], ['14a', '15b'], ['14e', '14f']]) assert.match(placementProblem(led(a, c)) ?? '', /cathode/, `${a}-${c}`);
  assert.throws(() => toElements([led('14e', '20e')]), /cathode/);
  const button = (h: Record<string, string>): Placement => ({ id: 'btn', part: 'button', holes: h });
  assert.equal(placementProblem(button({ 1: '8e', 2: '8f', 3: '10e', 4: '10f' })), null);
  assert.equal(placementProblem(button({ 1: '10f', 2: '10e', 3: '8f', 4: '8e' })), null, 'turned round');
  assert.notEqual(placementProblem(button({ 1: '10e', 2: '10f', 3: '8e', 4: '8f' })), null, 'mirrored is impossible');
  assert.equal(placementProblem({ id: 'led', part: 'led', holes: { anode: '14e', cathode: null } }), null, 'a loose leg is fine');
});

test('a resistor reaches 3 to 8 holes; a jumper or the battery leads reach anywhere', () => {
  const r = (a: string, b: string): Placement => ({ id: 'r', part: 'resistor', value: 470, holes: { a, b } });
  assert.equal(placementProblem(r('10c', '14c')), null);
  assert.equal(placementProblem(r('10a', 'T+9')), null, 'up to a rail');
  assert.match(placementProblem(r('10c', '11c')) ?? '', /resistor/);
  assert.match(placementProblem(r('10c', '25c')) ?? '', /resistor/);
  assert.equal(placementProblem({ id: 'w', part: 'jumper', value: 'red', holes: { a: '1a', b: 'B+25' } }), null);
});
