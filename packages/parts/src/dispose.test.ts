import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { buildResistor } from './resistor.ts';
import { disposeTree } from './materials.ts';

// Records every dispose() call on what a tree uses.
function watch(root: THREE.Object3D): Set<string> {
  const disposed = new Set<string>();
  root.traverse(o => {
    const m = o as THREE.Mesh;
    const things: { uuid: string; addEventListener: THREE.EventDispatcher['addEventListener'] }[] = [];
    if (m.geometry) things.push(m.geometry as never);
    for (const mat of m.material ? [m.material].flat() : []) {
      things.push(mat as never);
      for (const v of Object.values(mat)) if (v instanceof THREE.Texture) things.push(v as never);
    }
    for (const t of things) (t as unknown as THREE.EventDispatcher<{ dispose: object }>).addEventListener('dispose', () => disposed.add(t.uuid));
  });
  return disposed;
}

test('disposing one resistor leaves the colour-band materials other resistors share', () => {
  const a = buildResistor(470, 4), b = buildResistor(470, 4);
  const disposedFromB = watch(b.group);
  a.dispose();
  assert.equal(disposedFromB.size, 0, 'nothing resistor b uses was disposed');
  b.dispose();
});

test('disposing a tree spares the shared sprite geometry and textures marked shared', () => {
  const tex = new THREE.Texture(); tex.userData.shared = true;
  const root = new THREE.Group();
  root.add(new THREE.Sprite(new THREE.SpriteMaterial({ map: tex })));
  const other = new THREE.Sprite();
  const disposed = new Set<string>();
  other.geometry.addEventListener('dispose', () => disposed.add('sprite geometry'));
  tex.addEventListener('dispose', () => disposed.add('shared texture'));
  disposeTree(root);
  assert.deepEqual([...disposed], []);
});
