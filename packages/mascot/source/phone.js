// The phone Max surfs on (the landing’s Fly section, and his ride in on the onboarding’s first screen). kind 0 shows
// the StemGrid app (orange), 1 to 3 other apps (blue, purple, green). It lies flat, screen up, 2.5 long along x.
//   const p = phone(0, '#2a211d');  scene.add(p);
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const plastic = (c, o) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.3, specularIntensity: 0.5, toneMapped: false, ...o });

function screenArt(kind) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'), box = (X, Y, W, H, r, f) => { x.fillStyle = f; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); };
  const bolt = (X, Y, s, f) => { x.fillStyle = f; x.beginPath(); [[8, -56], [-36, 10], [-5, 10], [-12, 56], [36, -14], [4, -14]].forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](X + a * s, Y + b * s)); x.fill(); };
  const [bg, card, ink] = [['#FF9A2E', '#ffffff', '#24150C'], ['#DDF3FF', '#2B8CFF', '#ffffff'], ['#EBDFFF', '#8B4DFF', '#ffffff'], ['#D8FBE8', '#12B76A', '#ffffff']][kind];
  x.fillStyle = bg; x.fillRect(0, 0, 1024, 512); box(70, 60, 700, 34, 17, '#ffffff99'); box(70, 60, 420, 34, 17, kind ? card : '#24150C');
  if (!kind) { box(70, 135, 270, 300, 40, card); bolt(205, 285, 2, '#FF8303'); box(380, 135, 270, 300, 40, card); x.fillStyle = '#ff3346'; x.beginPath(); x.arc(515, 270, 72, Math.PI, 0); x.rect(443, 270, 144, 70); x.fill(); box(428, 335, 174, 26, 10, '#ff3346'); box(690, 135, 270, 300, 40, '#24150C'); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(785, 220); x.lineTo(785, 350); x.lineTo(895, 285); x.fill(); }
  else { [0, 1, 2].forEach(i => box(70 + i * 305, 140, 275, 300, 44, card)); bolt(207, 290, 1.8, ink); x.lineWidth = 26; x.strokeStyle = ink; x.beginPath(); x.arc(512, 290, 66, 0, 7); x.stroke(); x.beginPath(); x.moveTo(745, 290); x.lineTo(790, 290); x.lineTo(805, 235); x.lineTo(830, 345); x.lineTo(850, 290); x.lineTo(890, 290); x.lineJoin = 'round'; x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export function phone(kind, body) {
  const g = new THREE.Group(), shell = new THREE.Mesh(new RoundedBoxGeometry(2.5, 0.16, 1.25, 6, 0.08), plastic(body, { roughness: 0.25, clearcoat: 0.8 })); g.add(shell);
  const s = new THREE.Shape(), w = 1.17, h = 0.545, r = 0.13; s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
  const geo = new THREE.ShapeGeometry(s, 10), p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w) / (2 * w), (p.getY(i) + h) / (2 * h));
  const scr = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: screenArt(kind), toneMapped: false })); scr.rotation.x = -Math.PI / 2; scr.position.y = 0.0815; g.add(scr);
  const cam = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.05, 0.5, 4, 0.02), plastic('#3a2f2a')); cam.position.set(0.85, -0.09, -0.25); g.add(cam);
  for (const [a, b] of [[-0.1, -0.1], [0.1, 0.1]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 24), plastic('#0c0c10', { roughness: 0.1 })); l.position.set(0.85 + a, -0.12, -0.25 + b); g.add(l); }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g;
}
