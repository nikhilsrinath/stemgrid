// A male–male jumper wire: tinned pins into two holes, black moulded housings standing on the board, and
// flexible insulated wire between them in a soft arc.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { JumperColor } from '@stemgrid/circuit';
import type { PartObject } from './types.ts';
import { insulation, metalTin, plasticBlack } from './materials.ts';

/** How deep pins and legs go into a hole (mm). */
export const INSERT_DEPTH = 6;
const HOUSING = { side: 2.5, height: 14 };
const WIRE_RADIUS = 0.8;

const pinGeo = new THREE.BoxGeometry(0.64, INSERT_DEPTH + 1, 0.64); pinGeo.userData.shared = true;
const housingGeo = new RoundedBoxGeometry(HOUSING.side, HOUSING.height, HOUSING.side, 2, 0.35); housingGeo.userData.shared = true;

/** A smooth wire path from one point straight up out of `from`, over an arc, and down into `to`. */
export function wireCurve(from: THREE.Vector3, to: THREE.Vector3, rise: number): THREE.CatmullRomCurve3 {
  const d = from.distanceTo(to), h = rise + 0.2 * d, up = new THREE.Vector3(0, 1, 0);
  const mid = from.clone().lerp(to, 0.5).addScaledVector(up, h);
  return new THREE.CatmullRomCurve3([
    from.clone(), from.clone().addScaledVector(up, h * 0.55), mid, to.clone().addScaledVector(up, h * 0.55), to.clone(),
  ], false, 'centripetal');
}

export function buildJumper(color: JumperColor, from: THREE.Vector3, to: THREE.Vector3): PartObject & { setEnds(from: THREE.Vector3, to: THREE.Vector3): void } {
  const group = new THREE.Group(); group.name = `jumper-${color}`;
  const ends = [0, 1].map(() => {
    const e = new THREE.Group();
    const pin = new THREE.Mesh(pinGeo, metalTin); pin.position.y = -(INSERT_DEPTH + 1) / 2 + 0.5; e.add(pin);
    const housing = new THREE.Mesh(housingGeo, plasticBlack); housing.position.y = HOUSING.height / 2 + 0.05; e.add(housing);
    group.add(e); return e;
  });
  const wire = new THREE.Mesh(new THREE.BufferGeometry(), insulation(color)); group.add(wire);
  const legTips = { a: new THREE.Vector3(), b: new THREE.Vector3() };
  const setEnds = (a: THREE.Vector3, b: THREE.Vector3) => {
    ends[0].position.copy(a); ends[1].position.copy(b);
    legTips.a.copy(a).setY(a.y - INSERT_DEPTH); legTips.b.copy(b).setY(b.y - INSERT_DEPTH);
    const top = new THREE.Vector3(0, HOUSING.height - 0.5, 0);
    wire.geometry.dispose();
    wire.geometry = new THREE.TubeGeometry(wireCurve(a.clone().add(top), b.clone().add(top), 4), 72, WIRE_RADIUS, 10, false);
  };
  setEnds(from, to);
  return {
    group, legTips, setEnds,
    setState: () => {},
    update: () => {},
    dispose: () => { wire.geometry.dispose(); group.removeFromParent(); },
  };
}
