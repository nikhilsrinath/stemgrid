/* A character's portrait for the store: its head and shoulders, in a thick white sticker outline, on a transparent
   square, framed exactly like StemGrid's app icon (Max's head on the sunburst, packages/mascot/source/logo.js): the
   head's real silhouette (every vertex of the object named 'head', projected) is centred and spans FILL of the
   square, seen from a little above; the shoulders run off the bottom. The app draws the sunburst behind it in the
   character's own colour (Portrait in apps/stemgrid/src/market/Market.tsx), so every character's portrait matches.

   portrait.html?id=nikolas&size=720[&pose=idle]. When it is drawn the title is 'ready' and #png holds the picture as a
   webp data URL; make-portraits.mjs saves it to apps/stemgrid/public/market/characters/<id>-face.webp.
   A new character needs a mesh group named 'head' (its head, hair, ears…) and an entry in MAKERS. */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createNikolas } from './nikolas.js';

const MAKERS = { nikolas: createNikolas };
const q = new URLSearchParams(location.search);
const id = q.get('id') ?? 'nikolas', S = +(q.get('size') ?? 720);
const FILL = 0.84, TILT = 0.12 / 3.6, TAU = Math.PI * 2;

const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
gl.setPixelRatio(1); gl.setSize(S, S, false); gl.setClearColor(0, 0);
gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.08;

// the same soft studio as the viewer and the store's showroom
const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(gl).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
scene.add(new THREE.HemisphereLight('#ffffff', '#c9c3cf', 0.9));
const key = new THREE.DirectionalLight('#fff6ee', 2.3); key.position.set(-2.2, 5.5, 4.2); scene.add(key);
const fill = new THREE.DirectionalLight('#dfe8ff', 0.7); fill.position.set(3.5, 2.5, 3); scene.add(fill);
const rim = new THREE.DirectionalLight('#ffffff', 1.6); rim.position.set(1.5, 4, -4.5); scene.add(rim);

const ch = MAKERS[id]();
scene.add(ch.object);
ch.pose(q.get('pose') ?? 'idle');
const size = new THREE.Vector2(S, S);
for (let i = 0; i < 150; i++) ch.update(1 / 60, size);   // into the pose, settled
ch.object.updateMatrixWorld(true);

const head = ch.object.getObjectByName('head');
const pts = [];
head.traverseVisible(o => {
  if (!o.isMesh || !o.geometry?.attributes?.position) return;
  const p = o.geometry.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 2) pts.push(v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).clone());
});

// project, re-aim and re-zoom until the silhouette sits mid-frame spanning FILL (as the app icon does)
const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 60);
const box = new THREE.Box3().setFromPoints(pts), look = box.getCenter(new THREE.Vector3()), dim = box.getSize(new THREE.Vector3());
let dist = Math.max(dim.x, dim.y) / 2 / Math.tan(THREE.MathUtils.degToRad(11)) / FILL;
for (let k = 0; k < 6; k++) {
  camera.position.set(look.x, look.y + dist * TILT, look.z + dist); camera.lookAt(look); camera.updateMatrixWorld(true);
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const p of pts) { const n = p.clone().project(camera); x0 = Math.min(x0, n.x); x1 = Math.max(x1, n.x); y0 = Math.min(y0, n.y); y1 = Math.max(y1, n.y); }
  const half = Math.tan(THREE.MathUtils.degToRad(11)) * dist;
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
  look.addScaledVector(right, (x0 + x1) / 2 * half).addScaledVector(up, (y0 + y1) / 2 * half);
  dist *= Math.max(x1 - x0, y1 - y0) / 2 / FILL;
}
camera.position.set(look.x, look.y + dist * TILT, look.z + dist); camera.lookAt(look);
gl.render(scene, camera);

// the sticker: a thick white outline round the whole figure, and a soft shadow under it
const out = document.createElement('canvas'); out.width = out.height = S;
const ctx = out.getContext('2d'), src = gl.domElement, line = S * 0.022, shade = S * 0.035;
const sil = document.createElement('canvas'); sil.width = sil.height = S;
const s = sil.getContext('2d');
for (let i = 0; i < 48; i++) { const a = i / 48 * TAU; s.drawImage(src, Math.cos(a) * line, Math.sin(a) * line); }
for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; s.drawImage(src, Math.cos(a) * line * 0.5, Math.sin(a) * line * 0.5); }
s.globalCompositeOperation = 'source-in'; s.fillStyle = '#ffffff'; s.fillRect(0, 0, S, S);
ctx.save(); ctx.shadowColor = 'rgba(20,30,70,0.4)'; ctx.shadowBlur = shade; ctx.shadowOffsetY = shade * 0.4; ctx.drawImage(sil, 0, 0); ctx.restore();
ctx.drawImage(sil, 0, 0); ctx.drawImage(src, 0, 0);

out.style.cssText = 'width:min(90vmin,720px);height:auto;background:repeating-conic-gradient(#eee 0 25%,#fff 0 50%) 0 0/24px 24px';
document.body.appendChild(out);
const pre = document.createElement('pre'); pre.id = 'png'; pre.hidden = true; pre.textContent = out.toDataURL('image/webp', 0.9);
document.body.appendChild(pre);
document.title = 'ready';
