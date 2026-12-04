import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Circuit, ledBrightness } from './index.ts';
import type { ElementSpec, LedColor } from './types.ts';

const near = (actual: number, expected: number, tol: number, what = '') =>
  assert.ok(Math.abs(actual - expected) <= tol, `${what} expected ${expected} ±${tol}, got ${actual}`);
const battery = (internalOhms = 1.8): ElementSpec => ({ kind: 'battery', id: 'bat', pos: 'p', neg: 'n', volts: 9, internalOhms });

test('first build: 9 V + 470 Ω + red LED gives about 15 mA and lights it', () => {
  const s = new Circuit([
    battery(),
    { kind: 'resistor', id: 'r', a: 'p', b: 'm', ohms: 470 },
    { kind: 'led', id: 'led', anode: 'm', cathode: 'n', color: 'red' },
  ]).solve();
  assert.equal(s.converged, true);
  near(s.elements.led.current, 0.015, 0.0005, 'LED current');
  assert.ok(s.elements.led.brightness! > 0.8, `brightness ${s.elements.led.brightness}`);
});

test('a reversed LED passes nothing and stays dark', () => {
  const s = new Circuit([
    battery(),
    { kind: 'resistor', id: 'r', a: 'p', b: 'm', ohms: 470 },
    { kind: 'led', id: 'led', anode: 'n', cathode: 'm', color: 'red' },
  ]).solve();
  assert.ok(Math.abs(s.elements.led.current) < 1e-6, `current ${s.elements.led.current}`);
  assert.equal(s.elements.led.brightness, 0);
});

const VF: Record<LedColor, number> = { red: 1.9, yellow: 2.0, green: 2.1, blue: 3.0, white: 3.0 };
for (const color of Object.keys(VF) as LedColor[]) {
  test(`${color} LED drops ${VF[color]} V at 20 mA`, () => {
    const s = new Circuit([
      battery(0),
      { kind: 'resistor', id: 'r', a: 'p', b: 'm', ohms: (9 - VF[color]) / 0.02 },
      { kind: 'led', id: 'led', anode: 'm', cathode: 'n', color },
    ]).solve();
    near(s.elements.led.voltage, VF[color], 0.1, `${color} Vf`);
    near(s.elements.led.current, 0.02, 0.002, `${color} current`);
  });
}

test('stiff: an LED straight across the battery converges to a big finite current', () => {
  const s = new Circuit([battery(), { kind: 'led', id: 'led', anode: 'p', cathode: 'n', color: 'red' }]).solve();
  assert.equal(s.converged, true);
  assert.ok(Number.isFinite(s.elements.led.current) && s.elements.led.current > 0.5, `current ${s.elements.led.current}`);
});

test('stiff: red and green LEDs in parallel share the current, red taking more', () => {
  const s = new Circuit([
    battery(),
    { kind: 'resistor', id: 'r', a: 'p', b: 'm', ohms: 330 },
    { kind: 'led', id: 'red', anode: 'm', cathode: 'n', color: 'red' },
    { kind: 'led', id: 'green', anode: 'm', cathode: 'n', color: 'green' },
  ]).solve();
  assert.equal(s.converged, true);
  assert.ok(s.elements.red.current > s.elements.green.current, 'red should take more');
  const total = s.elements.red.current + s.elements.green.current, expected = (9 - 1.9) / 330;
  assert.ok(Math.abs(total - expected) / expected < 0.15, `total ${total}, expected about ${expected}`);
});

test('brightness curve', () => {
  assert.equal(ledBrightness(0), 0);
  assert.equal(ledBrightness(-0.01), 0);
  assert.equal(ledBrightness(0.02), 1);
  assert.equal(ledBrightness(0.5), 1);
  const mid = ledBrightness(0.005);
  assert.ok(mid > 0.3 && mid < 0.7, `mid ${mid}`);
});
