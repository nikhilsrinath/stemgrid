// A ¼ W carbon-film resistor: a tan dog-bone body with four colour bands read from its value, and tinned
// leads bent down to the hole spacing it is placed across. Burnt, the body scorches dark.
import * as THREE from 'three';
import { BOARD, resistorBands } from '@stemgrid/circuit';
import type { PartObject } from './types.ts';
import { metalTin } from './materials.ts';
import { bentPath, shell } from './shell.ts';
import { Puffs, smokePuff } from './effects.ts';

const LENGTH = 6.3;
/** The body's radius along its length: end caps a little fatter than the middle. */
function radiusAt(x: number): number {
  const u = Math.abs(x) / (LENGTH / 2);               // 0 middle, 1 end
  if (u > 0.94) return 1.2 * Math.sqrt(Math.max(0, 1 - ((u - 0.94) / 0.06) ** 2)) * 0.9 + 0.12;
  if (u > 0.62) return 1.2;
  if (u > 0.5) return 1.0 + 0.2 * (0.5 - 0.5 * Math.cos(Math.PI * (u - 0.5) / 0.12));
  return 1.0;
}
function lathe(x0: number, x1: number, scale: number, steps: number): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= steps; i++) { const x = x0 + (x1 - x0) * (i / steps); pts.push(new THREE.Vector2(Math.max(0.001, radiusAt(x) * scale), x)); }
  const g = new THREE.LatheGeometry(pts, 40);
  g.rotateZ(-Math.PI / 2);                             // along x
  return g;
}

const BAND_COLOURS: Record<string, number> = {
  black: 0x1b1b1b, brown: 0x7a3d17, red: 0xd22a22, orange: 0xf07a12, yellow: 0xf5cf19, green: 0x249a3c,
  blue: 0x2457c9, violet: 0x7b3fc4, grey: 0x8a8a8a, white: 0xf3f3f0,
};
const bandMaterial = new Map<string, THREE.MeshPhysicalMaterial>();
const band = (c: string) => {
  let m = bandMaterial.get(c);
  if (!m) {
    m = c === 'gold'
      ? new THREE.MeshPhysicalMaterial({ color: 0xd8a63a, metalness: 0.85, roughness: 0.35, name: 'band-gold' })
      : new THREE.MeshPhysicalMaterial({ color: BAND_COLOURS[c], roughness: 0.5, clearcoat: 0.3, name: `band-${c}` });
    m.userData.shared = true;
    bandMaterial.set(c, m);
  }
  return m;
};

/** How far the leads drop below the body's axis to their tips (mm): 6 in the hole, the body about 2 mm up. */
export const RESISTOR_DROP = 9.4;

export function buildResistor(ohms: number, spanPitches = 4): PartObject {
  const span = Math.max(3, Math.min(8, spanPitches)) * BOARD.pitch, half = span / 2;
  const group = new THREE.Group(); group.name = `resistor-${ohms}`;
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: 0xdcc59a, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.5, name: 'resistor-body' });
  const body = new THREE.Mesh(lathe(-LENGTH / 2, LENGTH / 2, 1, 80), bodyMat); group.add(body);
  // bands: three near one end, the gold one near the other
  const [b1, b2, b3, b4] = resistorBands(ohms);
  const bands = ([[b1, -2.15], [b2, -1.3], [b3, -0.45], [b4, 2.15]] as [string, number][]).map(([c, x]) => {
    const m = new THREE.Mesh(lathe(x - 0.3, x + 0.3, 1.012, 6), band(c)); group.add(m); return m;
  });
  const bandBase = bands.map(b => b.material as THREE.MeshPhysicalMaterial);
  const scorched = new THREE.MeshPhysicalMaterial({ color: 0x2a1a10, roughness: 0.95, name: 'scorched' });

  const bend = Math.min(0.9, half - LENGTH / 2 - 0.15);
  const lead = (s: number) => new THREE.Mesh(new THREE.TubeGeometry(bentPath([
    new THREE.Vector3(s * (LENGTH / 2 - 0.4), 0, 0), new THREE.Vector3(s * half, 0, 0), new THREE.Vector3(s * half, -RESISTOR_DROP, 0),
  ], bend), 48, 0.3, 8), metalTin);
  const a = lead(-1), b = lead(1); group.add(a, b);
  const legTips = { a: new THREE.Vector3(-half, -RESISTOR_DROP, 0), b: new THREE.Vector3(half, -RESISTOR_DROP, 0) };

  const puffs = new Puffs();
  return shell({
    group, legTips, legs: { a: [a], b: [b] }, body: [bodyMat],
    onState(s, prev, quiet) {
      bodyMat.color.set(s.damaged ? 0x3a2416 : 0xdcc59a); bodyMat.roughness = s.damaged ? 0.95 : 0.55; bodyMat.clearcoat = s.damaged ? 0 : 0.25;
      bands.forEach((m, i) => { m.material = s.damaged ? scorched : bandBase[i]; });
      if (s.damaged && !prev.damaged && !quiet) puffs.add(smokePuff(group, new THREE.Vector3(0, 1.5, 0), 0.8));
    },
    onUpdate: dt => puffs.update(dt),
    onDispose() { puffs.dispose(); scorched.dispose(); },
  });
}
