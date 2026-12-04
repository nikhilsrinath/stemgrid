import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allHoles, holeGrid, holeNet, isHole, resistorBands, CATALOG, E12_VALUES } from './index.ts';

test('a column\'s five holes are one strip, and the channel splits top from bottom', () => {
  assert.equal(holeNet('5a'), holeNet('5e'));
  assert.equal(holeNet('5f'), holeNet('5j'));
  assert.notEqual(holeNet('5e'), holeNet('5f'));
  assert.notEqual(holeNet('5a'), holeNet('6a'));
});

test('each rail runs the whole length, and + and − are separate', () => {
  assert.equal(holeNet('T+1'), holeNet('T+25'));
  assert.notEqual(holeNet('T+1'), holeNet('T-1'));
  assert.notEqual(holeNet('T+1'), holeNet('B+1'));
});

test('a half-size board has 400 holes, all valid and unique', () => {
  const holes = allHoles();
  assert.equal(holes.length, 400);
  assert.equal(new Set(holes).size, 400);
  assert.ok(holes.every(isHole));
  assert.equal(isHole('31a'), false);
  assert.equal(isHole('5k'), false);
  assert.equal(isHole('T+26'), false);
  assert.equal(isHole('T+0'), false);
});

test('hole positions: rows a–e then a 0.3" channel, rails grouped in fives', () => {
  assert.deepEqual(holeGrid('1a'), { x: 0, y: 0 });
  assert.deepEqual(holeGrid('1e'), { x: 0, y: 4 });
  assert.deepEqual(holeGrid('1f'), { x: 0, y: 7 });
  assert.deepEqual(holeGrid('30j'), { x: 29, y: 11 });
  assert.equal(holeGrid('T+1').x, 1.5);
  assert.equal(holeGrid('T+6').x - holeGrid('T+5').x, 2);   // gap between groups of five
  assert.equal(holeGrid('T+2').x - holeGrid('T+1').x, 1);
  assert.ok(holeGrid('T+1').y < 0 && holeGrid('B+1').y > 11);
});

test('resistor colour bands', () => {
  assert.deepEqual(resistorBands(470), ['yellow', 'violet', 'brown', 'gold']);
  assert.deepEqual(resistorBands(220), ['red', 'red', 'brown', 'gold']);
  assert.deepEqual(resistorBands(10), ['brown', 'black', 'black', 'gold']);
  assert.deepEqual(resistorBands(1000), ['brown', 'black', 'red', 'gold']);
  assert.deepEqual(resistorBands(4700), ['yellow', 'violet', 'red', 'gold']);
  assert.deepEqual(resistorBands(1_000_000), ['brown', 'black', 'green', 'gold']);
});

test('E12 values run from 10 Ω to 1 MΩ and include the usual ones', () => {
  assert.equal(E12_VALUES[0], 10);
  assert.equal(E12_VALUES[E12_VALUES.length - 1], 1_000_000);
  for (const v of [220, 330, 470, 1000, 10_000]) assert.ok(E12_VALUES.includes(v), `missing ${v}`);
  assert.equal(new Set(E12_VALUES).size, E12_VALUES.length, 'a value appears twice');
  assert.equal(E12_VALUES.length, 61);
  assert.ok(E12_VALUES.every((v, i) => i === 0 || v > E12_VALUES[i - 1]), 'not ascending');
});

test('the catalog describes all seven parts, with the LED\'s long leg as anode', () => {
  assert.deepEqual(Object.keys(CATALOG).sort(), ['battery9v', 'breadboard', 'button', 'capacitor', 'jumper', 'led', 'resistor']);
  const anode = CATALOG.led.legs.find(l => l.id === 'anode')!;
  assert.equal(anode.polarity, '+');
  assert.match(anode.label, /long/);
  assert.equal(CATALOG.button.legs.length, 4);
});
