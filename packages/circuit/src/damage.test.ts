import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Circuit } from './index.ts';
import type { DamageEvent, ElementSpec, Snapshot } from './types.ts';

const FRAME = 1 / 60;
const ideal: ElementSpec = { kind: 'battery', id: 'bat', pos: 'p', neg: 'n', volts: 9, internalOhms: 0 };

/** Steps for `seconds`, collecting every damage event. */
const run = (c: Circuit, seconds: number) => {
  const events: DamageEvent[] = [];
  let s: Snapshot = c.solve();
  for (let t = 0; t < seconds - 1e-9; t += FRAME) { s = c.step(FRAME); events.push(...s.events); }
  return { s, events };
};

const ledAcross = (): ElementSpec[] => [
  { kind: 'battery', id: 'bat', pos: 'p', neg: 'n', volts: 9, internalOhms: 1.8 },
  { kind: 'led', id: 'led', anode: 'p', cathode: 'n', color: 'red' },
];

test('an LED with no resistor survives the first frame, then pops once and goes open', () => {
  const c = new Circuit(ledAcross());
  const first = c.step(FRAME);
  assert.equal(first.elements.led.damaged, false, 'popped on the first frame');
  assert.deepEqual(first.events, []);
  const { s, events } = run(c, 0.2);
  assert.equal(s.elements.led.damaged, true);
  assert.deepEqual(events, [{ id: 'led', kind: 'pop' }]);
  assert.ok(Math.abs(s.elements.led.current) < 1e-6, `current after pop ${s.elements.led.current}`);
  assert.equal(s.elements.led.brightness, 0);
});

test('a 50 ms spike of 60 mA does not kill an LED', () => {
  const c = new Circuit([
    ideal,
    { kind: 'switch', id: 'sw', a: 'p', b: 'q', closed: true },
    { kind: 'resistor', id: 'r', a: 'q', b: 'm', ohms: 110 },
    { kind: 'led', id: 'led', anode: 'm', cathode: 'n', color: 'red' },
  ]);
  const s = c.step(FRAME);
  assert.ok(s.elements.led.current > 0.055, `spike current ${s.elements.led.current}`);
  c.step(FRAME); c.step(FRAME);                       // 50 ms in all
  c.set('sw', { closed: false });
  assert.equal(run(c, 1).s.elements.led.damaged, false);
});

test('a resistor burns above 0.25 W, then goes open', () => {
  const c = new Circuit([ideal, { kind: 'resistor', id: 'r', a: 'p', b: 'n', ohms: 100, ratingW: 0.25 }]);
  const { s, events } = run(c, 0.6);
  assert.deepEqual(events, [{ id: 'r', kind: 'burn' }]);
  assert.equal(s.elements.r.damaged, true);
  assert.ok(Math.abs(s.elements.r.current) < 1e-6);
});

test('a resistor within its rating never burns', () => {
  const c = new Circuit([ideal, { kind: 'resistor', id: 'r', a: 'p', b: 'n', ohms: 470, ratingW: 0.25 }]);
  assert.equal(run(c, 3).s.elements.r.damaged, false);
});

test('a reversed electrolytic capacitor pops', () => {
  const c = new Circuit([
    ideal,
    { kind: 'resistor', id: 'r', a: 'p', b: 'm', ohms: 1000 },
    { kind: 'capacitor', id: 'c', pos: 'n', neg: 'm', farads: 100e-6, ratedVolts: 16, polarized: true },
  ]);
  const { s, events } = run(c, 0.5);
  assert.deepEqual(events, [{ id: 'c', kind: 'pop' }]);
  assert.ok(Math.abs(s.elements.r.current) < 1e-6, 'should be open after popping');
});

test('a capacitor above its rated voltage pops', () => {
  const c = new Circuit([
    ideal,
    { kind: 'resistor', id: 'r', a: 'p', b: 'm', ohms: 100 },
    { kind: 'capacitor', id: 'c', pos: 'm', neg: 'n', farads: 10e-6, ratedVolts: 6.3, polarized: true },
  ]);
  assert.deepEqual(run(c, 0.2).events, [{ id: 'c', kind: 'pop' }]);
});

test('damage survives rebuilding the circuit from its memory', () => {
  const c = new Circuit(ledAcross());
  run(c, 0.3);
  const again = new Circuit(ledAcross(), c.getState());
  const s = again.step(FRAME);
  assert.equal(s.elements.led.damaged, true);
  assert.deepEqual(s.events, []);
});
