// The app icon: Max's head and shoulders, in a white sticker outline, on a sunburst. Drawn once into a square canvas.
// Built by build-logo.mjs into logo.html; open it (or screenshot it headless) to get the picture.
//   logo.html?bg=sun    warm orange sunburst (default)
//   logo.html?bg=space  deep space with an orange glow
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createMascot } from './mascot.js';
import { EMOTIONS, rest } from './emotions.js';
import { THEMES } from './themes.js';

const q = new URLSearchParams(location.search);
const S = +(q.get('size') ?? 1024), BG = q.get('bg') ?? 'sun', T = THEMES.orange;
const TAU = Math.PI * 2;

/* ---------------------------------------------------------------- Max, on a transparent canvas */
EMOTIONS.push({ id: 'logo', name: 'Logo', face: { eyes: 'big', mouth: 'open' }, fx: [],
  pose: () => ({ ...rest(), h: [-0.04, 0, 0], t: [0, 0, 0] }) });

const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
gl.setPixelRatio(1); gl.setSize(S, S, false); gl.toneMapping = THREE.NeutralToneMapping;
gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap; gl.setClearColor(0, 0);
const pmrem = new THREE.PMREMGenerator(gl), room = new RoomEnvironment();

const scene = new THREE.Scene();
scene.environment = pmrem.fromScene(room, 0.04).texture; scene.environmentIntensity = 0.55;
const key = new THREE.DirectionalLight('#ffffff', 2.2), rim = new THREE.DirectionalLight(T.rim, 1.6), rim2 = new THREE.DirectionalLight('#ffe6b0', 1.0);
key.position.set(-1.8, 4.6, 5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 4; key.shadow.normalBias = 0.03; key.shadow.bias = -0.0004;
Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 14 });
rim.position.set(3.5, 2.5, -4); rim2.position.set(-3.5, 1, -3);
scene.add(new THREE.HemisphereLight('#ffffff', T.bounce, 0.85), key, rim, rim2);

const mascot = createMascot(); mascot.theme('orange', true); mascot.set('logo', true);
mascot.object.position.y = -1.15; scene.add(mascot.object);

const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 60);
for (let i = 0; i < 90; i++) mascot.update(1 / 60, camera);   // antennae settle, eyes open (he first blinks at 2 s)
mascot.object.updateMatrixWorld(true);

// frame the head: its box sets the zoom, so the antennae just clear the top and the shoulders run off the bottom
const box = new THREE.Box3().setFromObject(mascot.head), c = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
const look = new THREE.Vector3(c.x, c.y - size.y * 0.065, c.z);
const span = size.x * 0.98, dist = span / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
camera.position.set(look.x, look.y + 0.12, look.z + dist); camera.lookAt(look);
mascot.update(1 / 60, camera);
gl.compile(scene, camera); gl.render(scene, camera);

/* ---------------------------------------------------------------- the icon */
const out = document.createElement('canvas'); out.width = out.height = S;
const ctx = out.getContext('2d');
const cx = S / 2, cy = S * 0.44;

if (BG === 'space') space(); else sun();
sticker(gl.domElement);
document.body.appendChild(out);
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

// a lightning bolt: yellow, a thick dark-orange outline, a highlight down one side, a glow
function bolt(x, y, h, rot) {
  const P = [[0.12, -0.5], [-0.2, 0.06], [0.02, 0.06], [-0.12, 0.5], [0.24, -0.1], [0.02, -0.1], [0.16, -0.5]];
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(h, h);
  const path = () => { ctx.beginPath(); P.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.closePath(); };
  ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(255,245,170,0.95)'; ctx.shadowBlur = h * 0.5;
  path(); ctx.fillStyle = '#ffe34d'; ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 0.06; ctx.strokeStyle = '#b8400a'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0.1, -0.44); ctx.lineTo(-0.11, 0.01); ctx.lineWidth = 0.045; ctx.strokeStyle = 'rgba(255,255,240,0.95)'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
}
function sparkle(x, y, r) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#fffbe6'; ctx.shadowColor = 'rgba(255,240,180,0.9)'; ctx.shadowBlur = r;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU - Math.PI / 2, d = i % 2 ? r * 0.28 : r; ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d); }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

// Max with a thick white outline (the alpha spread in a ring of copies) and a soft shadow behind it
function sticker(src) {
  const W = S, line = S * 0.022;
  const sil = document.createElement('canvas'); sil.width = sil.height = W;
  const s = sil.getContext('2d');
  for (let i = 0; i < 48; i++) { const a = i / 48 * TAU; s.drawImage(src, Math.cos(a) * line, Math.sin(a) * line); }
  for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; s.drawImage(src, Math.cos(a) * line * 0.5, Math.sin(a) * line * 0.5); }
  s.globalCompositeOperation = 'source-in'; s.fillStyle = '#ffffff'; s.fillRect(0, 0, W, W);

  ctx.save(); ctx.shadowColor = 'rgba(110,25,0,0.45)'; ctx.shadowBlur = S * 0.035; ctx.shadowOffsetY = S * 0.014;
  ctx.drawImage(sil, 0, 0); ctx.restore();
  ctx.drawImage(sil, 0, 0);
  ctx.drawImage(src, 0, 0);
}
