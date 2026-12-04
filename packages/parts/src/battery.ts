// A 9 V battery standing up, with a snap clip on its terminals and flexible red and black leads ending in
// tinned wire that goes into the breadboard. StemGrid's own label: no real brand.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { PartObject } from './types.ts';
import { canvasTexture, insulation, metalSteel, metalTin, plasticBlack } from './materials.ts';
import { shell } from './shell.ts';
import { INSERT_DEPTH } from './jumper.ts';

export const BATTERY_SIZE = { w: 26.5, h: 48.5, d: 17.5 };
const TERMINAL_GAP = 12.7;
const LEAD_RADIUS = 0.75;

function labelTexture(): THREE.CanvasTexture {
  return canvasTexture(512, 940, ctx => {
    const W = 512, H = 940;
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#24262c'); g.addColorStop(1, '#15161a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffc21a'; ctx.fillRect(0, H * 0.62, W, H * 0.2);           // Max's battery yellow
    ctx.fillStyle = '#ff8303'; ctx.fillRect(0, H * 0.82, W, H * 0.025);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff'; ctx.font = '800 260px Poppins, Arial, sans-serif'; ctx.fillText('9V', W / 2, H * 0.36);
    ctx.fillStyle = '#9ba1ad'; ctx.font = '600 44px Poppins, Arial, sans-serif'; ctx.fillText('BATTERY', W / 2, H * 0.53);
    ctx.fillStyle = '#1b1c20'; ctx.font = '700 56px Poppins, Arial, sans-serif'; ctx.fillText('StemGrid', W / 2, H * 0.72);
    ctx.fillStyle = '#6f7480'; ctx.font = '500 30px Poppins, Arial, sans-serif'; ctx.fillText('6LR61 · 9 V', W / 2, H * 0.92);
  });
}

export function buildBattery9v(): PartObject & { setLeadEnds(pos: THREE.Vector3, neg: THREE.Vector3): void } {
  const { w, h, d } = BATTERY_SIZE;
  const group = new THREE.Group(); group.name = 'battery-9v';
  const caseMat = new THREE.MeshPhysicalMaterial({ color: 0x1b1c20, roughness: 0.5, clearcoat: 0.4, name: 'battery-case' });
  const body = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, 1.8), caseMat); body.position.y = h / 2; group.add(body);
  const map = labelTexture();
  const labelMat = new THREE.MeshPhysicalMaterial({ map, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3, name: 'battery-label' });
  for (const s of [-1, 1]) {
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w - 3.4, h - 4), labelMat);
    face.position.set(0, h / 2 - 0.4, s * (d / 2 + 0.01)); face.rotation.y = s > 0 ? 0 : Math.PI; group.add(face);
  }
  const cap = new THREE.Mesh(new RoundedBoxGeometry(w - 1.2, 1.2, d - 1.2, 2, 0.5), metalSteel); cap.position.y = h + 0.2; group.add(cap);
  // terminals: the small round one is +, the hexagonal one is −
  const posT = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 2.9, 3, 32), metalSteel); posT.position.set(-TERMINAL_GAP / 2, h + 2.2, 0); group.add(posT);
  const negT = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 3, 6), metalSteel); negT.position.set(TERMINAL_GAP / 2, h + 2.2, 0); group.add(negT);
  // the snap clip over them
  const clip = new THREE.Mesh(new RoundedBoxGeometry(w - 3, 7, d - 4, 3, 1.4), plasticBlack); clip.position.y = h + 5.4; group.add(clip);

  const leads = { pos: new THREE.Group(), neg: new THREE.Group() };
  group.add(leads.pos, leads.neg);
  const legTips = { pos: new THREE.Vector3(), neg: new THREE.Vector3() };
  const exits = { pos: new THREE.Vector3(-3.5, h + 8.9, 0), neg: new THREE.Vector3(3.5, h + 8.9, 0) };
  const buildLead = (which: 'pos' | 'neg', end: THREE.Vector3) => {
    const g = leads[which];
    g.children.slice().forEach(c => { (c as THREE.Mesh).geometry.dispose(); g.remove(c); });
    const start = exits[which];
    const top = end.clone().setY(Math.max(end.y + 10, start.y * 0.4));
    const curve = new THREE.CatmullRomCurve3([
      start, start.clone().add(new THREE.Vector3(Math.sign(start.x) * 4, 7, 0)),
      start.clone().lerp(top, 0.5).add(new THREE.Vector3(0, 10, 0)),
      top, end.clone().add(new THREE.Vector3(0, 1.2, 0)),
    ], false, 'centripetal');
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 96, LEAD_RADIUS, 10, false), insulation(which === 'pos' ? 'red' : 'black')));
    const tinned = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, INSERT_DEPTH + 1.4, 10), metalTin);
    tinned.position.copy(end).add(new THREE.Vector3(0, 1.2 - (INSERT_DEPTH + 1.4) / 2, 0)); g.add(tinned);
    legTips[which].copy(end).setY(end.y - INSERT_DEPTH);
  };
  const setLeadEnds = (pos: THREE.Vector3, neg: THREE.Vector3) => { buildLead('pos', pos); buildLead('neg', neg); };
  setLeadEnds(new THREE.Vector3(-14, 0, 34), new THREE.Vector3(-8, 0, 40));

  const part = shell({
    group, legTips, legs: {}, body: [caseMat],
    onDispose() { for (const g of Object.values(leads)) g.children.forEach(c => (c as THREE.Mesh).geometry.dispose()); },
  });
  return { ...part, setLeadEnds };
}
