// The app icon: Max's head and shoulders, in a white sticker outline, on a sunburst. Drawn once into a square canvas.
// Built by build-logo.mjs into logo.html; open it (or screenshot it headless) to get the picture.
//   logo.html?bg=sun    warm orange sunburst (default)
//   logo.html?bg=space  deep space with an orange glow
//   logo.html?bg=none   no background: Max's headshot alone, for the store's character portraits (the app draws the
//                       sunburst behind it in the character's colour); the picture is also written into #png as a
//                       webp data URL, for packages/characters/make-portraits.mjs
import * as THREE from 'three';
import { EMOTIONS, rest } from './emotions.js';
import { studio, silhouette, bolt as boltAt, sparkle as sparkleAt, sticker as stickerAt, TAU } from './art.js';

const q = new URLSearchParams(location.search);
const S = +(q.get('size') ?? 1024), BG = q.get('bg') ?? 'sun';

/* ---------------------------------------------------------------- Max, on a transparent canvas */
EMOTIONS.push({ id: 'logo', name: 'Logo', face: { eyes: 'big', mouth: 'open' }, fx: [],
  pose: () => ({ ...rest(), h: [-0.04, 0, 0], t: [0, 0, 0] }) });

const { gl, scene, camera, mascot } = studio(S, S, 'logo');
for (let i = 0; i < 90; i++) mascot.update(1 / 60, camera);   // antennae settle, eyes open (he first blinks at 2 s)
mascot.object.updateMatrixWorld(true);

// Frame the head by its real silhouette on screen (every vertex of the head, ears and antennae, projected),
// so the whole head sits in the middle of the square and nothing is cut. The shoulders run off the bottom.
//   default   the head's widest side spans FILL of the icon (favicon, apple-touch, PWA "any")
//   mask=1    the head fits inside the maskable safe zone, a circle of 0.4 × the icon (PWA "maskable")
const MASK = q.get('mask') === '1';
const FILL = MASK ? 0.74 : 0.84;             // mask: the silhouette's farthest point from the centre, as a diameter
const pts = silhouette(mascot.head);
const box = new THREE.Box3().setFromPoints(pts), look = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
let dist = Math.max(size.x, size.y) / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / FILL;
const tilt = 0.12 / 3.6;                     // look down on him a little, as before
for (let k = 0; k < 6; k++) {                // project, then re-aim and re-zoom; settles in a few rounds
  camera.position.set(look.x, look.y + dist * tilt, look.z + dist); camera.lookAt(look); camera.updateMatrixWorld(true);
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const ndc = pts.map(p => { const n = p.clone().project(camera); x0 = Math.min(x0, n.x); x1 = Math.max(x1, n.x); y0 = Math.min(y0, n.y); y1 = Math.max(y1, n.y); return n; });
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const reach = MASK ? Math.max(...ndc.map(n => Math.hypot(n.x - mx, n.y - my))) : Math.max(x1 - x0, y1 - y0) / 2;
  // move the target so the silhouette's centre lands mid-frame, and the camera so it spans FILL
  const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * dist;
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
  look.addScaledVector(right, mx * half).addScaledVector(up, my * half);
  dist *= reach / FILL;
}
camera.position.set(look.x, look.y + dist * tilt, look.z + dist); camera.lookAt(look);
mascot.update(1 / 60, camera);
gl.compile(scene, camera); gl.render(scene, camera);

/* ---------------------------------------------------------------- the icon */
const out = document.createElement('canvas'); out.width = out.height = S;
const ctx = out.getContext('2d');
const cx = S / 2, cy = S / 2;     // the head sits dead centre, so the glow does too

if (BG === 'space') space(); else if (BG !== 'none') sun();
sticker(gl.domElement);
document.body.appendChild(out);
if (BG === 'none') { const pre = document.createElement('pre'); pre.id = 'png'; pre.textContent = out.toDataURL('image/webp', 0.9); document.body.appendChild(pre); }
document.title = 'ready';

function sun() {
  // warm glow behind his head, deepening to a red-orange at the corners
  let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, S * 0.78);
  g.addColorStop(0, '#ffd45a'); g.addColorStop(0.32, '#ffa21f'); g.addColorStop(0.62, '#ff7a06'); g.addColorStop(1, '#e8471a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  // rays: alternating wide and thin, lighter, fading out to the edge
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.12);
  const R = S * 1.1, n = 12;
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU, w = (i % 2 ? 0.075 : 0.13) * TAU / 2;
    const rg = ctx.createRadialGradient(0, 0, S * 0.08, 0, 0, R);
    rg.addColorStop(0, 'rgba(255,246,200,0.55)'); rg.addColorStop(0.5, 'rgba(255,236,170,0.28)'); rg.addColorStop(1, 'rgba(255,230,160,0.06)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, a - w, a + w); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // soft corner shade, so the middle glows
  g = ctx.createRadialGradient(cx, cy, S * 0.35, cx, cy, S * 0.85);
  g.addColorStop(0, 'rgba(160,30,0,0)'); g.addColorStop(1, 'rgba(150,28,0,0.38)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  // electricity: bolts peeking out from behind him, and sparkles
  bolt(S * 0.09, S * 0.13, S * 0.15, -0.35);
  bolt(S * 0.91, S * 0.12, S * 0.13, 0.4);
  bolt(S * 0.09, S * 0.87, S * 0.12, 0.25);
  bolt(S * 0.92, S * 0.86, S * 0.13, -0.3);
  sparkle(S * 0.3, S * 0.09, S * 0.03); sparkle(S * 0.75, S * 0.07, S * 0.022); sparkle(S * 0.06, S * 0.47, S * 0.024);
  sparkle(S * 0.95, S * 0.44, S * 0.028); sparkle(S * 0.22, S * 0.36, S * 0.016); sparkle(S * 0.8, S * 0.33, S * 0.015);
}

function space() {
  let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, S * 0.8);
  g.addColorStop(0, '#5a2a8c'); g.addColorStop(0.45, '#2a1460'); g.addColorStop(1, '#0b0726');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.12);
  const R = S * 1.1, n = 12;
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU, w = (i % 2 ? 0.075 : 0.13) * TAU / 2;
    const rg = ctx.createRadialGradient(0, 0, S * 0.08, 0, 0, R);
    rg.addColorStop(0, 'rgba(255,170,80,0.42)'); rg.addColorStop(0.5, 'rgba(255,120,60,0.14)'); rg.addColorStop(1, 'rgba(255,120,60,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, a - w, a + w); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  g = ctx.createRadialGradient(cx, cy, 0, cx, cy, S * 0.45);
  g.addColorStop(0, 'rgba(255,150,40,0.75)'); g.addColorStop(1, 'rgba(255,120,30,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(255,255,255,${0.3 + rnd() * 0.6})`; ctx.beginPath(); ctx.arc(rnd() * S, rnd() * S, S * (0.0015 + rnd() * 0.003), 0, TAU); ctx.fill(); }
  bolt(S * 0.13, S * 0.2, S * 0.16, -0.35); bolt(S * 0.9, S * 0.17, S * 0.13, 0.4);
  sparkle(S * 0.3, S * 0.09, S * 0.03); sparkle(S * 0.78, S * 0.08, S * 0.022); sparkle(S * 0.07, S * 0.5, S * 0.024); sparkle(S * 0.94, S * 0.46, S * 0.026);
}

function bolt(x, y, h, rot) { boltAt(ctx, x, y, h, rot); }
function sparkle(x, y, r) { sparkleAt(ctx, x, y, r); }
// Max with a thick white outline and a soft shadow behind it
function sticker(src) { stickerAt(ctx, src, S * 0.022, S * 0.035); }
