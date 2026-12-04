// A 6 × 6 mm tactile push button: a black body, a steel top plate with its clips, a round plunger, and four
// flat legs that bend down across the breadboard's centre channel. Legs 1–2 and 3–4 are joined inside.
// Pressed, the plunger goes down (further than the real 0.25 mm, so it reads on screen).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { BOARD } from '@stemgrid/circuit';
import type { PartObject } from './types.ts';
import { metalSteel, metalTin, plasticBlack } from './materials.ts';
import { shell } from './shell.ts';
import { INSERT_DEPTH } from './jumper.ts';

const P = BOARD.pitch;
const BODY = { w: 6, h: 3.4, d: 6 };
const CAPS = { black: 0x2a2a2e, red: 0xe0362f, blue: 0x2f6bd8, yellow: 0xf2c12e } as const;
export type ButtonCap = keyof typeof CAPS;
export const PRESS_TRAVEL = 0.6;

export function buildButton(cap: ButtonCap = 'black'): PartObject {
  const group = new THREE.Group(); group.name = `button-${cap}`;
  // the legs sit on the catalog grid: 1 [0,0], 2 [0,3], 3 [2,0], 4 [2,3] pitches (x columns, z rows)
  const centre = new THREE.Vector3(P, 0, 1.5 * P);
  const body = new THREE.Mesh(new RoundedBoxGeometry(BODY.w, BODY.h, BODY.d, 3, 0.35), plasticBlack);
  body.position.set(centre.x, BODY.h / 2 + 0.25, centre.z); group.add(body);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(BODY.w + 0.1, 0.22, BODY.d + 0.1), metalSteel);
  plate.position.set(centre.x, BODY.h + 0.36, centre.z); group.add(plate);
  for (const s of [-1, 1]) {                       // the plate's clips folded down the sides
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.2, 1.6), metalSteel);
    clip.position.set(centre.x + s * (BODY.w / 2 + 0.1), BODY.h - 0.6, centre.z); group.add(clip);
  }
  const capMat = new THREE.MeshPhysicalMaterial({ color: CAPS[cap], roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.3, name: 'button-cap' });
  const plunger = new THREE.Group(); plunger.position.set(centre.x, BODY.h + 0.47, centre.z); group.add(plunger);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 1.3, 40), capMat); stem.position.y = 0.65; plunger.add(stem);
  const top = new THREE.Mesh(new THREE.SphereGeometry(1.75, 40, 10, 0, Math.PI * 2, 0, Math.PI * 0.18), capMat);
  top.position.y = 1.3 - 1.75 * Math.cos(Math.PI * 0.18); plunger.add(top);

  // flat legs: out of the body's side at a low height, then straight down into the hole
  const legs: Record<string, THREE.Mesh[]> = {}, legTips: Record<string, THREE.Vector3> = {};
  const spots: [string, number, number][] = [['1', 0, 0], ['2', 0, 3], ['3', 2, 0], ['4', 2, 3]];
  for (const [id, cx, cz] of spots) {
    const x = cx * P, z = cz * P, side = cz === 0 ? -1 : 1;
    const edge = centre.z + side * (BODY.d / 2 - 0.2), y = 0.9;
    const out = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.3, Math.abs(z - edge) + 0.3), metalTin);
    out.position.set(x, y, (z + edge) / 2); group.add(out);
    const down = new THREE.Mesh(new THREE.BoxGeometry(0.7, y + INSERT_DEPTH + 0.15, 0.3), metalTin);
    down.position.set(x, (y - INSERT_DEPTH) / 2, z); group.add(down);
    legs[id] = [out, down];
    legTips[id] = new THREE.Vector3(x, -INSERT_DEPTH, z);
  }

  return shell({
    group, legTips, legs, body: [capMat],
    onState(s) { plunger.position.y = BODY.h + 0.47 - (s.pressed ? PRESS_TRAVEL : 0); },
  });
}
