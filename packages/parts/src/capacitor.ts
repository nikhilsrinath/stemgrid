// An aluminium electrolytic capacitor: a can wrapped in a dark-blue sleeve with a pale minus stripe over
// the shorter (negative) leg, the value printed on it, a scored vent on top and a rubber bung underneath.
// Popped, the vent bulges and splits with a puff of smoke.
import * as THREE from 'three';
import { CAPACITOR_RATING, type CapacitorValue } from '@stemgrid/circuit';
import type { PartObject } from './types.ts';
import { canvasTexture, metalAluminium, metalTin, rubber } from './materials.ts';
import { shell } from './shell.ts';
import { Puffs, smokePuff } from './effects.ts';

/** Can diameter and height (mm) for each value, typical for 16–25 V parts. */
export const CAP_SIZE: Record<CapacitorValue, { d: number; h: number }> = {
  10: { d: 5, h: 11 }, 100: { d: 6.3, h: 11 }, 470: { d: 8, h: 12 }, 1000: { d: 10, h: 16 },
};
export const CAP_LEGS = { pos: 17, neg: 15 };
const PITCH = 2.54;
const SLEEVE = '#16295e', STRIPE = '#c3cde3';

/** The sleeve's print, wrapped round the can. u = 0.25 faces +x, where the negative leg is. */
function sleeveTexture(uF: CapacitorValue): THREE.CanvasTexture {
  return canvasTexture(1024, 512, ctx => {
    const W = 1024, H = 512;
    ctx.fillStyle = SLEEVE; ctx.fillRect(0, 0, W, H);
    const sw = W * 0.2, sx = W * 0.25 - sw / 2;
    ctx.fillStyle = STRIPE; ctx.fillRect(sx, 0, sw, H);
    ctx.fillStyle = SLEEVE; ctx.font = '700 70px Poppins, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let y = 60; y < H; y += 92) ctx.fillText('−', W * 0.25, y);
    ctx.fillStyle = '#e9eef8'; ctx.font = '600 64px Poppins, Arial, sans-serif';
    ctx.fillText(`${uF}µF`, W * 0.75, H * 0.36);
    ctx.font = '500 52px Poppins, Arial, sans-serif';
    ctx.fillText(`${CAPACITOR_RATING[uF]}V`, W * 0.75, H * 0.56);
    ctx.font = '500 34px Poppins, Arial, sans-serif'; ctx.fillStyle = '#b9c4de';
    ctx.fillText('105°C', W * 0.75, H * 0.73);
  });
}

/** The scored "K" vent on the aluminium top (a bump map: dark = groove). */
function ventTexture(): THREE.CanvasTexture {
  return canvasTexture(256, 256, ctx => {
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#000'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(100, 50); ctx.lineTo(100, 206); ctx.moveTo(100, 128); ctx.lineTo(176, 56); ctx.moveTo(100, 128); ctx.lineTo(176, 200); ctx.stroke();
  }, false);
}

export function buildCapacitor(uF: CapacitorValue): PartObject {
  const { d, h } = CAP_SIZE[uF], r = d / 2;
  const group = new THREE.Group(); group.name = `capacitor-${uF}`;
  const lift = 1.8;                                      // the bung sits this far above the leg roots
  const can = new THREE.Group(); can.position.y = lift; group.add(can);

  const sleeveMap = sleeveTexture(uF);
  const sleeveMat = new THREE.MeshPhysicalMaterial({ map: sleeveMap, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.25, name: 'sleeve' });
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h - 0.9, 64, 1, true), sleeveMat);
  sleeve.position.y = (h - 0.9) / 2 + 0.45; can.add(sleeve);
  // the crimp groove near the bottom, and the sleeve rolled over the top and bottom edges
  const lipMat = new THREE.MeshPhysicalMaterial({ color: SLEEVE, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.25, name: 'sleeve-edge' });
  const lip = (y: number) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r - 0.22, 0.25, 10, 64), lipMat); t.rotation.x = Math.PI / 2; t.position.y = y; can.add(t); };
  lip(h - 0.45); lip(0.45);
  const groove = new THREE.Mesh(new THREE.TorusGeometry(r + 0.01, 0.14, 8, 64), new THREE.MeshPhysicalMaterial({ color: 0x14285e, roughness: 0.5 }));
  groove.rotation.x = Math.PI / 2; groove.position.y = 1.6; can.add(groove);
  const ventBump = ventTexture();
  const topMat = new THREE.MeshStandardMaterial({ color: 0xdfe3e8, metalness: 1, roughness: 0.28, bumpMap: ventBump, bumpScale: 2, name: 'cap-top' });
  const top = new THREE.Mesh(new THREE.CircleGeometry(r - 0.3, 48), topMat); top.rotation.x = -Math.PI / 2; top.position.y = h - 0.2; can.add(top);
  const bung = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.35, r - 0.35, 0.5, 40), rubber); bung.position.y = 0.2; can.add(bung);

  // popped: the top bulges up and splits
  const bulge = new THREE.Group(); bulge.visible = false; bulge.position.y = h - 0.2; can.add(bulge);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(r - 0.3, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2), metalAluminium);
  dome.scale.y = 0.38; bulge.add(dome);
  const split = new THREE.Mesh(new THREE.BoxGeometry(r * 1.2, 0.5, 0.25), new THREE.MeshStandardMaterial({ color: 0x3a2a1a, roughness: 0.9 }));
  split.position.y = (r - 0.3) * 0.36; bulge.add(split);

  // legs: + at −x (long), − at +x under the stripe
  const leg = (len: number, x: number) => { const g = new THREE.CylinderGeometry(0.25, 0.25, len + lift, 10); g.translate(0, (lift - len) / 2, 0); const m = new THREE.Mesh(g, metalTin); m.position.x = x; group.add(m); return m; };
  const pos = leg(CAP_LEGS.pos, -PITCH / 2), neg = leg(CAP_LEGS.neg, PITCH / 2);
  const legTips = { pos: new THREE.Vector3(-PITCH / 2, -CAP_LEGS.pos, 0), neg: new THREE.Vector3(PITCH / 2, -CAP_LEGS.neg, 0) };

  const puffs = new Puffs();
  return shell({
    group, legTips, legs: { pos: [pos], neg: [neg] }, body: [sleeveMat, lipMat],
    onState(s, prev, quiet) {
      top.visible = !s.damaged; bulge.visible = s.damaged;
      if (s.damaged && !prev.damaged && !quiet) puffs.add(smokePuff(group, new THREE.Vector3(0, lift + h + 1, 0), 1.2));
    },
    onUpdate: dt => puffs.update(dt),
    onDispose: () => puffs.dispose(),
  });
}
