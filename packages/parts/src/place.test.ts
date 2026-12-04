import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import type { Hole } from '@stemgrid/circuit';
import { holeXZ } from './breadboard.ts';
import { buildButton } from './button.ts';
import { buildResistor } from './resistor.ts';
import { placeOnBoard } from './place.ts';
import type { BoardObject } from './types.ts';

// the real board's hole positions, without its canvas-drawn top (no DOM here)
const board = (): BoardObject => ({
  group: new THREE.Group(),
  holePosition: (h: Hole) => { const { x, z } = holeXZ(h); return new THREE.Vector3(x, 0, z); },
  dispose() {},
});

test('placeOnBoard puts every leg tip in its hole', () => {
  const b = board(), btn = buildButton();
  placeOnBoard(btn, b, { 1: '10f', 2: '10e', 3: '8f', 4: '8e' });
  btn.group.updateMatrixWorld(true);
  for (const [leg, hole] of Object.entries({ 1: '10f', 2: '10e', 3: '8f', 4: '8e' })) {
    const tip = btn.group.localToWorld(btn.legTips[leg].clone()), want = b.holePosition(hole);
    assert.ok(Math.hypot(tip.x - want.x, tip.z - want.z) < 1e-6, `leg ${leg}`);
  }
});

test('placeOnBoard refuses holes the legs cannot reach', () => {
  assert.throws(() => placeOnBoard(buildButton(), board(), { 1: '10e', 2: '10f', 3: '8e', 4: '8f' }), /leg "3"/);
  assert.throws(() => placeOnBoard(buildResistor(470, 4), board(), { a: '10c', b: '16c' }), /leg "b"/);
  assert.doesNotThrow(() => placeOnBoard(buildResistor(470, 6), board(), { a: '10c', b: '16c' }));
});
