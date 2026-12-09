// The 30-second StemGrid launch film (HyperFrames: launch/index.html; bundled to launch/film.js by launch/build.mjs).
// One continuous shot, no cuts: the six Product Hunt images are its storyboard, and every scene grows out of the last.
//   0.0  the logo and "StemGrid" in the middle; Max bursts out of the logo, lands, waves
//   4.4  Battery Planet's day sky opens from Max; he hops onto his gold planet; the phone flies up with /learn
//   8.8  hot orange opens from the phone; it spins to the lesson screen; Max leaps across in his shades
//   13.0 night space; Max hops on his hover-board; the phone spins to the first build (the LED lit)
//   17.4 StemGrid red; the phone dives into a laptop (the desktop app); Max lands on the lid and waves
//   21.8 game-show teal; the three reward panels rise; Max dives into the mystery box and bursts out of it
//   26.0 the brand's orange sunburst; Max jumps to the middle; the tagline; the logo up top
// Deterministic: everything is drawn from the timeline time alone. Max's rig (springs, blinks) is stepped at a fixed
// 1/60 s from 0 with a seeded Math.random, so any frame, in any order, comes out the same.
// Layout is in poster units (the posters are 1270 × 760): video px = units × 1.512, y shifted up 34.5 px.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createMascot } from './mascot.js';
import { EMOTIONS, MOVES, rest } from './emotions.js';
import { THEMES } from './themes.js';
import { sparkle, bolt, TAU } from './art.js';
import { paintPlanet } from './warp-stage.js';
import { phone as phoneBoard } from './phone.js';
import { flameGeometry } from './streak-stage.js';
import { phoneModel, screenTexture, canvas } from './hunt-kit.js';

(async () => {
const VW = 1920, VH = 1080, K = 1.512, OY = -34.5;
const X = u => u * K, Y = u => u * K + OY;
const BROWN = '#24150C', YELLOW = '#FFE14D', ORANGE = '#FF8303';
const DISPLAY = '"Bricolage Grotesque", system-ui, sans-serif', BODY = '"Plus Jakarta Sans", system-ui, sans-serif';
const T1 = 4.4, T2 = 8.8, T3 = 13.0, T4 = 17.4, T5 = 21.8, T6 = 26.0, IRIS = 1.5;

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, P = (t, a, b) => clamp((t - a) / (b - a));
const sm = k => k * k * (3 - 2 * k), io = k => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2), oc = k => 1 - Math.pow(1 - k, 3), ic = k => k * k * k;
const ob = (k, s = 1.7) => { const c = s + 1; return 1 + c * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const ring = (t, t0, f = 22, d = 8) => (t < t0 ? 0 : Math.exp(-(t - t0) * d) * Math.cos((t - t0) * f));          // a damped wobble after t0

/* ------------------------------------------------------------------ assets */
const load = (src, tries = 4) => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => (tries > 1 ? load(src, tries - 1).then(r, j) : j(new Error(src))); i.src = src; });
await Promise.all([`800 100px ${DISPLAY}`, `800 100px ${BODY}`, `700 100px ${BODY}`, `600 100px ${BODY}`].map(f => document.fonts.load(f)));
const NAMES = ['w0', 'w1', 'w2', 'w3', 'w4', 'w5', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'xp', 'p0', 'p1', 'p2'];
const L = Object.fromEntries(await Promise.all(NAMES.map(async n => [n, await load(`assets/layers/${n}.png`)])));
const [logoImg, shotLearn, shotLesson, shotBuild, shotDesk] = await Promise.all(['assets/logo.png', 'assets/screens/learn.png', 'assets/screens/lesson.png', 'assets/screens/build.png', 'assets/screens/desk.png'].map(load));

// a layer's rows of drawn pixels (the headline's lines, the sub-line, the chips, the button): each animates on its own
function bands(img) {
  const c = canvas(img.width, img.height), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height).data, rows = [];
  for (let y = 0; y < c.height; y++) { let x0 = -1, x1 = -1; for (let i = 0; i < c.width; i++) if (d[(y * c.width + i) * 4 + 3] > 12) { if (x0 < 0) x0 = i; x1 = i; } rows.push(x0 < 0 ? null : [x0, x1]); }
  const out = []; let cur = null, gap = 0;
  rows.forEach((r, y) => {
    if (r) { if (!cur) cur = { y0: y, y1: y, x0: r[0], x1: r[1] }; else { cur.y1 = y; cur.x0 = Math.min(cur.x0, r[0]); cur.x1 = Math.max(cur.x1, r[1]); } gap = 0; }
    else if (cur && ++gap > 10) { out.push(cur); cur = null; }
  });
  if (cur) out.push(cur);
  return out.map(b => ({ ...b, y0: Math.max(0, b.y0 - 6), y1: Math.min(img.height - 1, b.y1 + 6), x0: Math.max(0, b.x0 - 6), x1: Math.min(img.width - 1, b.x1 + 6) }));
}
const B = Object.fromEntries(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'xp', 'p0', 'p1', 'p2'].map(n => [n, bands(L[n])]));
const bbox = n => B[n].reduce((a, b) => ({ x0: Math.min(a.x0, b.x0), y0: Math.min(a.y0, b.y0), x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1) }), { x0: 1e9, y0: 1e9, x1: 0, y1: 0 });

/* ------------------------------------------------------------------ the main canvas */
const film = document.getElementById('film'), ctx = film.getContext('2d');
film.width = VW; film.height = VH;

/* ------------------------------------------------------------------ 3D: Max's studio (one renderer, a square) */
const MR = 1400;
const mgl = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
mgl.setPixelRatio(1); mgl.setSize(MR, MR, false); mgl.toneMapping = THREE.NeutralToneMapping;
mgl.shadowMap.enabled = true; mgl.shadowMap.type = THREE.PCFShadowMap; mgl.setClearColor(0, 0);
const studioScene = () => {
  const T = THEMES.orange, scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(mgl);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight('#ffffff', 2.2), rim = new THREE.DirectionalLight(T.rim, 1.6), rim2 = new THREE.DirectionalLight('#ffe6b0', 1.0);
  key.position.set(-1.8, 4.6, 5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 4; key.shadow.normalBias = 0.03; key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 14 });
  rim.position.set(3.5, 2.5, -4); rim2.position.set(-3.5, 1, -3);
  scene.add(new THREE.HemisphereLight('#ffffff', T.bounce, 0.85), key, rim, rim2);
  return scene;
};
const mscene = studioScene();
const mcam = new THREE.PerspectiveCamera(24, 1, 0.1, 60); mcam.position.set(0, 0.35, 11.5); mcam.lookAt(0, -0.4, 0); mcam.updateMatrixWorld(true);
const proj = (cam, v, w, h) => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h]; };
const ANCHOR = proj(mcam, new THREE.Vector3(0, -1.15, 0), MR, MR), TOPM = proj(mcam, new THREE.Vector3(0, 1.2, 0), MR, MR);
const PPU = (ANCHOR[1] - TOPM[1]) / 2.35;                                  // layer px per world unit, near Max
const carrier = new THREE.Group(); carrier.position.y = -1.15; mscene.add(carrier);
const body = new THREE.Group(); carrier.add(body);                         // Max (and his board) ride on this

// his poses for the film, each with a slow breath so he's never frozen
const breathe = t => 0.014 * Math.sin(t * TAU / 2);
const surf = MOVES.find(m => m.id === 'surf').pose;
EMOTIONS.push(
  { id: 'f_s1', face: { eyes: 'round', mouth: 'open' }, fx: ['sparkL'],
    pose: t => ({ ...rest(), ry: -0.38, sq: breathe(t), t: [0, -0.12, 0.05], h: [-0.05, -0.28, -0.08 + 0.03 * Math.sin(t * 2)],
      lh: [-0.86, 0.5 + 0.04 * Math.sin(t * 3), 0.42], le: [-0.8, -1, 0], rh: [0.6, 0.12, 0.14] }) },
  { id: 'f_s2', face: { eyes: 'none', mouth: 'smile' }, props: ['glasses'], fx: [],
    pose: t => ({ ...rest(), ry: 0.28, rz: -0.03, sq: breathe(t), t: [-0.06, 0.12, -0.03], h: [-0.04, 0.22 + 0.04 * Math.sin(t * 1.4), -0.1 + 0.04 * Math.sin(t * 2.2)],
      lh: [0.2, 0.3, 0.46], rh: [-0.22, 0.36, 0.56], le: [-1, -1.1, 0.6], re: [1, -1.1, 0.7], lf: [-0.28, 0.12, 0.09], rf: [0.3, 0.12, 0.09], lfr: [-0.2, -0.3, 0] }) },
  { id: 'f_s3', face: { eyes: 'chev', mouth: 'laugh' }, fx: [],
    pose: t => ({ ...surf(t), ry: 0, h: [-0.06, 0, 0.1 + 0.05 * Math.sin(t * 2)], t: [0.02, 0, 0.05],
      rh: [0.9 + 0.12 * Math.sin(t * 9), 0.9 - 0.06 * Math.sin(t * 9), 0.36], re: [1, -1.3, 0], lh: [-0.86, 0.34, 0.18], le: [-1, -0.6, 0] }) },
  { id: 'f_s4', face: { eyes: 'arc', mouth: 'open' }, fx: [],
    pose: t => ({ ...rest(), ry: 0.18, sq: breathe(t), tp: [0, -0.32, -0.06], t: [0.06, 0, 0.02], h: [-0.02, -0.12, 0.1 + 0.04 * Math.sin(t * 2.4)],
      rh: [0.86 + 0.18 * Math.sin(t * 9), 0.86 - 0.08 * Math.sin(t * 9), 0.4], re: [1, -1.3, 0], lh: [-0.68, -0.1, 0.18], le: [-1, 0, -0.2],
      lf: [-0.26, -0.2 + 0.05 * Math.sin(t * 4), 0.5], rf: [0.28, -0.32 - 0.05 * Math.sin(t * 4), 0.46], lfr: [-0.35, -0.15, 0], rfr: [0.1, 0.2, 0], lk: [-0.2, 0.5, 1], rk: [0.2, 0.5, 1] }) },
  { id: 'f_s5', face: { eyes: 'arc', mouth: 'laugh' }, props: ['hat'], fx: [],
    pose: t => ({ ...rest(), sq: 0.03 + breathe(t), t: [-0.05, 0, 0.04 * Math.sin(t * 3)], h: [-0.08, 0, -0.1 + 0.06 * Math.sin(t * 3)],
      lh: [-0.8, 0.7 + 0.06 * Math.sin(t * 6), 0.42], rh: [0.8, 0.7 + 0.06 * Math.sin(t * 6 + 1.5), 0.42], le: [-1, -1.2, 0], re: [1, -1.2, 0] }) },
  { id: 'f_s6', face: { eyes: 'arc', mouth: 'laugh' }, fx: [],
    pose: t => ({ ...rest(), sq: 0.02 + breathe(t), h: [-0.08, 0.04 * Math.sin(t * 1.3), 0.06 * Math.sin(t * 1.8)],
      lh: [-0.92, 0.72 + 0.05 * Math.sin(t * 4), 0.36], rh: [0.92, 0.72 + 0.05 * Math.sin(t * 4 + 1.2), 0.36], le: [-1, -0.9, 0.1], re: [1, -0.9, 0.1],
      lf: [-0.3, 0, 0.04], rf: [0.3, 0, 0.04], lfr: [0, -0.25, 0], rfr: [0, 0.25, 0] }) },
  { id: 'f_tuck', face: { eyes: 'chev', mouth: 'laugh' }, fx: [],
    pose: () => ({ ...rest(), sq: -0.06, tp: [0, -0.2, 0], lh: [-0.5, 0.5, 0.4], rh: [0.5, 0.5, 0.4], le: [-1, -1, 0], re: [1, -1, 0], lf: [-0.25, 0.3, 0.2], rf: [0.25, 0.3, 0.2] }) },
);
// what he feels when (the rig eases from one to the next)
const MOODS = [[0, 'leap'], [3.12, 'wave'], [4.42, 'leap'], [5.25, 'f_s1'], [8.82, 'leap'], [9.72, 'f_s2'], [12.95, 'leap'], [13.45, 'f_s3'], [17.5, 'leap'], [18.2, 'f_s4'],
  [21.72, 'leap'], [22.4, 'f_tuck'], [23.05, 'f_s5'], [25.92, 'leap'], [26.8, 'f_s6']];
const GAZE = [[0, 0, 0], [5.25, -0.8, 0.1], [8.82, 0, 0], [9.72, 0.8, 0], [12.95, 0, 0]];
const at = (list, t) => { let v = list[0]; for (const e of list) if (t >= e[0]) v = e; return v; };

// the board (the poster's: a phone he surfs, jets of fire behind)
const board = phoneBoard(0, '#2a211d'); board.position.y = -0.085; board.rotation.y = Math.PI; body.add(board);
const jets = [];
{
  const fire = flameGeometry(40, 6);
  const fm = ['#ff4a10', '#ff9d00', '#ffe26a'].map(c => new THREE.MeshPhysicalMaterial({ color: new THREE.Color(c).multiplyScalar(0.45), emissive: c, emissiveIntensity: 0.7, roughness: 0.4, toneMapped: false }));
  for (const z of [-0.3, 0.3]) {
    const nz = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.2, 24), new THREE.MeshPhysicalMaterial({ color: '#5a4a42', metalness: 0.4, roughness: 0.4 }));
    nz.rotation.z = -Math.PI / 2; nz.position.set(-1.27, 0, z); board.add(nz);
    const j = new THREE.Group(); j.rotation.z = Math.PI / 2;
    [1, 0.68, 0.4].forEach((s, i) => { const m = new THREE.Mesh(fire, fm[i]); m.scale.setScalar(s); m.position.set(0, -(1 - s) * 0.9, i * 0.2); j.add(m); });
    j.position.set(-1.36 - 0.41, 0, z); board.add(j); jets.push(j);
  }
}

// the rig, stepped from 0 at 1/60 s (re-run from 0 when a frame asks for the past)
const seeded = s => () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
let mascot = null, step = 0, mood = '';
function resetRig() {
  globalThis.__filmRandom = seeded(20261210);                // every Math.random() in the bundle calls this (launch/build.mjs)
  if (mascot) body.remove(mascot.object);
  mascot = createMascot(); mascot.theme('orange', true); mascot.set('leap', true); mood = 'leap';
  mascot.object.traverse(o => { if (o.isMesh) o.castShadow = true; });
  body.add(mascot.object); step = 0;
}
function stepRig(t) {
  const target = Math.max(0, Math.round(t * 60));
  if (!mascot || step > target) resetRig();
  while (step < target) {
    const now = step / 60, m = at(MOODS, now)[1];
    if (m !== mood) { mascot.set(m); mood = m; }
    const g = at(GAZE, now); mascot.lookAt(g[1], g[2]);
    mascot.update(1 / 60, mcam); step++;
  }
}

/* sprites rendered once in Max's studio, from his camera: they line up with him when drawn with his transform */
function shoot(build) {
  const scene = studioScene(), group = new THREE.Group(); scene.add(group); build(group);
  mgl.render(scene, mcam); const c = canvas(MR, MR); c.getContext('2d').drawImage(mgl.domElement, 0, 0); return c;
}
// the gold Battery Planet under his feet (poster 1)
const planetImg = shoot(g => {
  const PR = 0.82, feet = -1.15;
  const pc = canvas(1024, 512); paintPlanet(pc, '#f7c948', '#ff9f1c', '#c9921a');
  const pt = new THREE.CanvasTexture(pc); pt.colorSpace = THREE.SRGBColorSpace;
  const planet = new THREE.Mesh(new THREE.SphereGeometry(PR, 96, 64), new THREE.MeshPhysicalMaterial({ map: pt, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3, emissive: '#ffb020', emissiveIntensity: 0.04 }));
  planet.position.set(0, feet - PR + 0.06, 0); planet.rotation.set(0.25, 0.6, 0.1); g.add(planet);
  const rings = new THREE.Group(); rings.position.copy(planet.position); rings.rotation.set(Math.PI / 2 - 0.26, 0.1, -0.14); g.add(rings);
  [1.06, 1.15, 1.23, 1.3].forEach((r, i) => {
    const m = new THREE.MeshPhysicalMaterial({ color: i % 2 ? '#ffd968' : '#f7c948', roughness: 0.3, metalness: 0.15, emissive: '#ffb020', emissiveIntensity: 0.25, transparent: true, opacity: 0.95 - i * 0.12 });
    rings.add(new THREE.Mesh(new THREE.TorusGeometry(r, 0.035 - i * 0.004, 12, 220), m));
  });
});
// the mystery box (poster 5): its back (walls, inside), its front (in front of Max), its lid; the rim 0.95 over his feet
const RIM = -0.2, BX = 2.3, BH = 1.7, BT = 0.12;
function qTexture() {
  const c = canvas(512, 512), x = c.getContext('2d');
  x.fillStyle = '#D90F18'; x.fillRect(0, 0, 512, 512);
  x.font = `800 380px ${DISPLAY}`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineWidth = 26; x.strokeStyle = '#8E0A10'; x.strokeText('?', 262, 290);
  const g = x.createLinearGradient(0, 100, 0, 440); g.addColorStop(0, '#FFE98A'); g.addColorStop(1, '#F5A700');
  x.fillStyle = g; x.fillText('?', 256, 282);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const red = new THREE.MeshPhysicalMaterial({ color: '#E3121B', roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.15 });
const gold = new THREE.MeshPhysicalMaterial({ color: '#FFC21A', metalness: 0.9, roughness: 0.28, emissive: '#ff9d00', emissiveIntensity: 0.12 });
function boxPart(g, front) {
  const box = new THREE.Group(); box.position.y = RIM - BH / 2; g.add(box);
  const wall = (w, h, d, x, y, z, m = red) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, 0.04), m); o.position.set(x, y, z); box.add(o); };
  if (front) {
    wall(BX, BH, BT, 0, 0, BX / 2 - BT / 2);
    for (const x of [-1, 1]) wall(0.16, BH + 0.02, 0.16, x * (BX / 2 - 0.05), 0, BX / 2 - 0.05, gold);
    wall(BX + 0.04, 0.14, 0.16, 0, BH / 2 - 0.07, BX / 2 - 0.05, gold);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(BX * 0.62, BH * 0.72), new THREE.MeshPhysicalMaterial({ map: qTexture(), roughness: 0.35, clearcoat: 0.6 }));
    face.position.set(0, -0.05, BX / 2 + 0.002); box.add(face);
  } else {
    wall(BX, BH, BT, 0, 0, -BX / 2 + BT / 2); wall(BT, BH, BX, -BX / 2 + BT / 2, 0, 0); wall(BT, BH, BX, BX / 2 - BT / 2, 0, 0);
    wall(BX, BT, BX, 0, -BH / 2 + BT / 2, 0, new THREE.MeshBasicMaterial({ color: '#FFD86A', toneMapped: false }));
    for (const x of [-1, 1]) wall(0.16, BH + 0.02, 0.16, x * (BX / 2 - 0.05), 0, -(BX / 2 - 0.05), gold);
    wall(BX + 0.04, 0.14, 0.16, 0, BH / 2 - 0.07, -(BX / 2 - 0.05), gold);
    for (const x of [-1, 1]) wall(0.16, 0.14, BX + 0.04, x * (BX / 2 - 0.05), BH / 2 - 0.07, 0, gold);
  }
}
const boxBack = shoot(g => boxPart(g, false)), boxFront = shoot(g => boxPart(g, true));
const lidImg = shoot(g => {
  const lid = new THREE.Group(); lid.position.set(0, RIM + 0.15, 0); g.add(lid);
  lid.add(new THREE.Mesh(new RoundedBoxGeometry(BX + 0.2, 0.3, BX + 0.2, 4, 0.06), red));
  const band = new THREE.Mesh(new RoundedBoxGeometry(BX + 0.26, 0.12, BX + 0.26, 4, 0.04), gold); band.position.y = -0.1; lid.add(band);
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.08, 12, 32), gold); bow.position.y = 0.3; bow.rotation.x = Math.PI / 2 - 0.4; lid.add(bow);
});
const LID_HINGE = proj(mcam, new THREE.Vector3(-BX / 2 - 0.1, RIM + 0.15, 0), MR, MR), LID_MID = proj(mcam, new THREE.Vector3(0, RIM + 0.2, 0), MR, MR);
// a Sparks coin
const coinImg = (() => {
  const c = canvas(256, 256), x = c.getContext('2d');
  const g = x.createRadialGradient(100, 90, 10, 128, 128, 128); g.addColorStop(0, '#FFF1A8'); g.addColorStop(0.6, '#FFC21A'); g.addColorStop(1, '#D98A00');
  x.fillStyle = g; x.beginPath(); x.arc(128, 128, 124, 0, TAU); x.fill();
  x.strokeStyle = '#B86E00'; x.lineWidth = 10; x.beginPath(); x.arc(128, 128, 102, 0, TAU); x.stroke();
  x.fillStyle = '#8A4B00'; x.beginPath(); [[12, -70], [-44, 8], [-4, 8], [-14, 70], [44, -10], [4, -10]].forEach(([a, b], i) => (i ? x.lineTo(128 + a, 128 + b) : x.moveTo(128 + a, 128 + b))); x.closePath(); x.fill();
  return c;
})();

/* ------------------------------------------------------------------ 3D: the devices (phone, laptop), full frame */
const dgl = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
dgl.setPixelRatio(1); dgl.setSize(VW, VH, false); dgl.toneMapping = THREE.NeutralToneMapping; dgl.setClearColor(0, 0);
const dscene = new THREE.Scene();
{ const pmrem = new THREE.PMREMGenerator(dgl); dscene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture; dscene.environmentIntensity = 1.0;
  const key = new THREE.DirectionalLight('#ffffff', 2.4); key.position.set(-3, 4, 5);
  const warm = new THREE.DirectionalLight('#ffd27a', 1.4); warm.position.set(4, 1, 2);
  dscene.add(new THREE.HemisphereLight('#eaf6ff', '#f2d9a0', 0.7), key, warm); }
const dcam = new THREE.PerspectiveCamera(22, VW / VH, 0.1, 100); dcam.position.set(0, 0, 12); dcam.lookAt(0, 0, 0); dcam.updateMatrixWorld(true);
const DPPU = VH / (2 * 12 * Math.tan(THREE.MathUtils.degToRad(11)));
const W3 = (ux, uy) => [(X(ux) - VW / 2) / DPPU, (VH / 2 - Y(uy)) / DPPU];
const toUnits = v => { const [px, py] = proj(dcam, v, VW, VH); return [px / K, (py - OY) / K]; };

const { phone, screen: phoneScreen } = phoneModel(shotLearn, BODY); dscene.add(phone);
const SCREENS = [phoneScreen.material.map, screenTexture(shotLesson, BODY), screenTexture(shotBuild, BODY)];
const PHONE_H = 0.7 * 2532 / 1170 + 0.052;

function deskTexture() {
  const SW = 2560, BAR = 104, SH = 1600 + BAR, c = canvas(SW, SH), x = c.getContext('2d');
  x.fillStyle = '#ECEEF2'; x.fillRect(0, 0, SW, BAR);
  [['#FF5F57', 44], ['#FEBC2E', 84], ['#28C840', 124]].forEach(([col, cx]) => { x.fillStyle = col; x.beginPath(); x.arc(cx, BAR / 2, 13, 0, TAU); x.fill(); });
  x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(180, 16, 420, BAR - 16 + 20, 18); x.fill();
  x.save(); x.beginPath(); x.arc(220, BAR / 2 + 6, 18, 0, TAU); x.clip(); x.drawImage(logoImg, 202, BAR / 2 - 12, 36, 36); x.restore();
  x.fillStyle = '#2A2F3A'; x.font = `700 28px ${BODY}`; x.textBaseline = 'middle'; x.fillText('StemGrid · Learn', 252, BAR / 2 + 7);
  x.fillStyle = '#ffffff'; x.strokeStyle = '#D9DCE3'; x.lineWidth = 2; x.beginPath(); x.roundRect(760, 20, 1040, BAR - 40, (BAR - 40) / 2); x.fill(); x.stroke();
  x.strokeStyle = '#5B6372'; x.lineWidth = 3.5; x.beginPath(); x.roundRect(796, BAR / 2 - 4, 22, 18, 4); x.stroke(); x.beginPath(); x.arc(807, BAR / 2 - 5, 7, Math.PI, 0); x.stroke();
  x.fillStyle = '#1B2130'; x.font = `600 30px ${BODY}`; x.fillText('stemgrid.in', 836, BAR / 2 + 1);
  const dw = x.measureText('stemgrid.in').width; x.fillStyle = '#8A91A0'; x.fillText('/learn', 836 + dw, BAR / 2 + 1);
  x.fillStyle = '#D9DCE3'; x.fillRect(0, BAR - 2, SW, 2);
  x.drawImage(shotDesk, 0, BAR, SW, 1600);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return { t, aspect: SW / SH };
}
function keyboardTexture() {
  const c = canvas(1600, 1000), x = c.getContext('2d');
  x.fillStyle = '#C9CDD4'; x.fillRect(0, 0, 1600, 1000);
  x.fillStyle = '#B5BAC2'; x.beginPath(); x.roundRect(110, 60, 1380, 520, 20); x.fill();
  [14, 14, 13, 12, 11].forEach((k, r) => {
    const kw = (1340 - 14 * (k - 1)) / k;
    for (let i = 0; i < k; i++) { x.fillStyle = '#1E2229'; x.beginPath(); x.roundRect(130 + i * (kw + 14), 80 + r * 96 * 1.02, kw, 82, 12); x.fill(); }
  });
  x.fillStyle = '#BEC3CA'; x.strokeStyle = '#AEB3BB'; x.lineWidth = 4; x.beginPath(); x.roundRect(520, 640, 560, 330, 26); x.fill(); x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}
const laptop = new THREE.Group(), lid = new THREE.Group(), flashMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
const LAP = {};
{
  const { t: tex, aspect } = deskTexture();
  const DW = 3.0, DH = DW / aspect, BZ = 0.07, LW = DW + BZ * 2, LH = DH + BZ * 2 + 0.06, T = 0.05, BD = 2.15;
  Object.assign(LAP, { LW, LH, T, BD });
  const alu = new THREE.MeshPhysicalMaterial({ color: '#C3C7CE', metalness: 0.85, roughness: 0.32, clearcoat: 0.3 });
  const base = new THREE.Mesh(new RoundedBoxGeometry(LW, 0.09, BD, 6, 0.04), alu); base.position.set(0, -0.045, BD / 2); laptop.add(base);
  const kb = new THREE.Mesh(new THREE.PlaneGeometry(LW - 0.1, BD - 0.1), new THREE.MeshStandardMaterial({ map: keyboardTexture(), roughness: 0.6, metalness: 0.2 }));
  kb.rotation.x = -Math.PI / 2; kb.position.set(0, 0.0015, BD / 2); laptop.add(kb);
  laptop.add(lid);
  const shell = new THREE.Mesh(new RoundedBoxGeometry(LW, LH, T, 6, 0.024), alu); shell.position.set(0, LH / 2, -T / 2); lid.add(shell);
  const bezel = new THREE.Mesh(new RoundedBoxGeometry(LW - 0.01, LH - 0.01, 0.004, 4, 0.002), new THREE.MeshPhysicalMaterial({ color: '#08090b', roughness: 0.08, clearcoat: 1 }));
  bezel.position.set(0, LH / 2, 0.002); lid.add(bezel);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(DW, DH), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.set(0, BZ + 0.06 + DH / 2, 0.0045); lid.add(scr);
  const flash = new THREE.Mesh(new THREE.PlaneGeometry(DW, DH), flashMat); flash.position.set(0, BZ + 0.06 + DH / 2, 0.006); lid.add(flash);
  LAP.screenY = BZ + 0.06 + DH / 2;
  dscene.add(laptop);
}
// where the laptop rests in the red scene, and the seat on its lid (in poster units)
const LAP_REST = { pos: [...W3(880, 715), 0], rot: [0.36, -0.32, 0], s: 1.0, open: 0.5 };
function placeLaptop(dy, open, tilt = 0) {
  laptop.position.set(LAP_REST.pos[0], LAP_REST.pos[1] - dy, 0); laptop.rotation.set(LAP_REST.rot[0] + tilt, LAP_REST.rot[1], 0); laptop.scale.setScalar(LAP_REST.s);
  lid.rotation.x = -open; laptop.updateMatrixWorld(true);
}
placeLaptop(0, LAP_REST.open);
const SEAT = toUnits(new THREE.Vector3(LAP.LW * 0.26, LAP.LH - 0.01, -LAP.T / 2).applyMatrix4(lid.matrixWorld));
const LAP_SCREEN = new THREE.Vector3(0, LAP.screenY, 0.01).applyMatrix4(lid.matrixWorld);
const LAP_SCREEN_U = toUnits(LAP_SCREEN);

/* ------------------------------------------------------------------ the choreography (pure functions of t) */
const BOX = { x: 635, y: 540, h: 232 };
const S1X = 1100, S1Y = 548, S1H = 245;                       // Max's feet when he stands in the box, his height then
const panelDy = (t, i) => {                                   // the reward panels rise in, then drop away
  const a = ob(P(t, T5 + 0.2 + i * 0.12, T5 + 1.05 + i * 0.12), 1.2), b = io(P(t, T6 - 0.1 + i * 0.08, T6 + 0.7 + i * 0.08));
  return (1 - a) * 760 + b * 800;
};
const boxShake = t => (t > 22.72 && t < 23.05 ? Math.sin(t * 70) * 0.05 * Math.sin(Math.PI * P(t, 22.72, 23.05)) : 0);

// Max's feet (units), height (units), turn, and his 3D extras
function maxAt(t) {
  const hop = (a, b, t0, t1, arc, ease = sm) => { const k = P(t, t0, t1), e = ease(k); return { x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e) - arc * 4 * k * (1 - k), h: lerp(a.h, b.h, e), k }; };
  const S0 = { x: 635, y: 690, h: 370 }, S1 = { x: S1X, y: S1Y, h: S1H }, S2 = { x: 232, y: 726, h: 330 }, S3 = { x: 1050, y: 470, h: 290 }, S4 = { x: SEAT[0], y: SEAT[1], h: 232 }, S6 = { x: 635, y: 692, h: 372 };
  const box = { x: BOX.x, y: BOX.y + panelDy(t, 1), h: BOX.h };
  let m, ry = 0, land = -9, spin = 0, lift = 0, shrink = 1, surfK = 0, boardK = 0, alpha = 1;
  if (t < 3.1) {                                              // out of the logo: tiny in its middle, up, and down to the floor
    const k = P(t, 2.25, 3.1), e = oc(Math.min(1, k * 1.6));
    m = { x: 635, y: lerp(316, S0.y, sm(k)) - 190 * 4 * k * (1 - k), h: lerp(46, S0.h, sm(k)) }; land = 3.1; alpha = t < 2.25 ? 0 : 1;
  } else if (t < T1 + 0.05) { m = S0; land = 3.1; }
  else if (t < 5.25) { m = hop(S0, S1, T1 + 0.05, 5.25, 200); land = 5.25; }
  else if (t < 8.85) { m = S1; land = 5.25; }
  else if (t < 9.75) { m = hop(S1, S2, 8.85, 9.75, 220); spin = -TAU * io(m.k); land = 9.75; }
  else if (t < 12.95) { m = S2; land = 9.75; }
  else if (t < 13.6) { m = hop(S2, S3, 12.95, 13.6, 160, oc); }
  else if (t < 17.5) { const b = Math.sin((t - 13.6) * 2.2); m = { x: S3.x + 8 * Math.sin((t - 13.6) * 1.3), y: S3.y + 12 * b, h: S3.h }; }
  else if (t < 18.2) { const f = { x: S3.x, y: S3.y + 12 * Math.sin(3.9 * 2.2), h: S3.h }; m = hop(f, S4, 17.5, 18.2, 120); land = 18.2; }
  else if (t < 21.72) { m = S4; land = 18.2; }
  else if (t < 22.42) { m = hop(S4, box, 21.72, 22.42, 330); land = 22.42; }
  else if (t < 25.92) {                                       // in the box: tucked away under the lid, then out with a bang
    m = box; land = 23.05;
    const down = io(P(t, 22.42, 22.62)), up = ob(P(t, 23.05, 23.4), 2.2);
    lift = -2.6 * down * (1 - up) ; shrink = lerp(1, 0.4, down * (1 - P(t, 23.05, 23.2)));
  } else { const from = { ...box, y: BOX.y + panelDy(T6 - 0.01, 1) }; m = hop(from, S6, 25.92, 26.8, 150); spin = TAU * io(m.k); land = 26.8; }
  if (t > 12.95 && t < 18.0) { surfK = sm(P(t, 13.1, 13.55)) * (1 - sm(P(t, 17.55, 17.95))); boardK = ob(P(t, 13.05, 13.4)) * (1 - ic(P(t, 17.6, 17.95))); }
  // squash and stretch: long in the air, a squash and a wobble on landing
  const air = [[2.25, 3.1], [T1 + 0.05, 5.25], [8.85, 9.75], [12.95, 13.6], [17.5, 18.2], [21.72, 22.42], [25.92, 26.8]].find(([a, b]) => t > a && t < b);
  let sy = air ? 1 + 0.1 * Math.sin(Math.PI * P(t, air[0], air[1])) : 1;
  sy -= 0.16 * ring(t, land, 20, 7);
  return { ...m, ry, spin, lift, shrink, surfK, boardK, sy, alpha };
}

// the phone: where it is (units), its height, its turn, which screen
const PH1 = { x: 762, y: 380, h: 668, r: [0.04, 0.36, -0.045] }, PH2 = { x: 512, y: 384, h: 668, r: [0.04, -0.34, 0.045] }, PH3 = { x: 735, y: 392, h: 668, r: [0.04, 0.34, -0.04] };
function phoneAt(t) {
  const mix = (a, b, e, extra = [0, 0, 0]) => ({ x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), h: lerp(a.h, b.h, e), r: a.r.map((v, i) => lerp(v, b.r[i], e) + extra[i] * e) });
  const bob = t => 7 * Math.sin(t * 1.6);
  if (t < 4.55) return null;
  if (t < 5.45) { const k = P(t, 4.55, 5.45), e = ob(k, 1.1); return { ...mix({ x: 800, y: 1250, h: 668, r: [0.9, -0.9, 0.4] }, PH1, e), screen: 0 }; }
  if (t < 8.85) return { ...PH1, y: PH1.y + bob(t - 5.45), screen: 0 };
  if (t < 9.7) { const e = io(P(t, 8.85, 9.7)); return { ...mix({ ...PH1, y: PH1.y + bob(8.85 - 5.45) }, PH2, e, [0, -TAU, 0]), screen: e < 0.5 ? 0 : 1 }; }
  if (t < 12.95) return { ...PH2, y: PH2.y + bob(t - 9.7), screen: 1 };
  if (t < 13.75) { const e = io(P(t, 12.95, 13.75)); return { ...mix({ ...PH2, y: PH2.y + bob(12.95 - 9.7) }, PH3, e, [0, TAU, 0]), screen: e < 0.5 ? 1 : 2 }; }
  if (t < 17.45) return { ...PH3, y: PH3.y + bob(t - 13.75), screen: 2 };
  if (t < 18.15) {                                            // into the laptop's screen
    const k = P(t, 17.45, 18.15), e = io(k), from = { ...PH3, y: PH3.y + bob(17.45 - 13.75) };
    const to = { x: LAP_SCREEN_U[0], y: LAP_SCREEN_U[1], h: 60, r: [0.2, -0.32, -Math.PI / 2] };
    return { ...mix(from, to, e), h: lerp(from.h, 40, ic(k)), screen: 2 };
  }
  return null;
}
function laptopAt(t) {
  if (t < 17.3 || t > 22.3) return null;
  const up = ob(P(t, 17.3, 18.05), 1.1), down = ic(P(t, 21.74, 22.25));
  return { dy: (1 - up) * 6.5 + down * 7, open: lerp(-1.45, LAP_REST.open, sm(P(t, 17.55, 18.15))) - down * 1.2, tilt: (1 - up) * 0.3, flash: Math.sin(Math.PI * P(t, 18.02, 18.55)) };
}

/* ------------------------------------------------------------------ drawing */
const WORLDS = [
  { img: 'w0', t0: -9, fx: 'sun', ray: [960, 721, '255,246,200', 0.16] },
  { img: 'w1', t0: T1, f: () => [1100, 470], fx: 'sky', ray: [1200, 440, '255,252,235', 0.14] },
  { img: 'w2', t0: T2, f: () => [512, 384], fx: 'energy', ray: [774, 546, '255,220,150', 0.13] },
  { img: 'w3', t0: T3, f: () => [1050, 420], fx: 'space' },
  { img: 'w4', t0: T4, f: () => [880, 380], fx: 'red', ray: [1330, 540, '255,225,205', 0.09] },
  { img: 'w5', t0: T5, f: () => [635, 420], fx: 'teal', ray: [960, 676, '255,226,120', 0.13] },
  { img: 'w0', t0: T6, f: () => [635, 560], fx: 'sun', ray: [960, 721, '255,246,200', 0.16] }];
// a world, alive: the camera drifts and breathes over it, its light turns, and its own things move (on target g)
function drawWorld(w, t, g = ctx, push = 0) {
  const age = t - w.t0, s = WORLDS.indexOf(w);
  const z = (1.075 + 0.1 * (1 - io(P(age, 0, 2.2))) + 0.02 * Math.sin(age * 0.35 + s)) * (1 + 0.12 * push);
  const px = 26 * Math.sin(age * 0.23 + s * 1.7), py = 16 * Math.cos(age * 0.19 + s);
  g.save(); g.translate(VW / 2 + px, VH / 2 + py); g.scale(z, z); g.translate(-VW / 2, -VH / 2);
  g.drawImage(L[w.img], 0, OY);
  if (w.ray) {                                                // its light, turning slowly
    const [rx, ry, col, al] = w.ray;
    g.save(); g.translate(rx, ry); g.rotate(age * 0.09 + s);
    const rg = g.createRadialGradient(0, 0, 40, 0, 0, 1500); rg.addColorStop(0, `rgba(${col},${al})`); rg.addColorStop(0.5, `rgba(${col},${al * 0.35})`); rg.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = rg;
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, wd = 0.055 + 0.03 * Math.sin(i * 2.3 + age * 0.6); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1600, a - wd, a + wd); g.closePath(); g.fill(); }
    g.restore();
  }
  g.restore();
  worldLife(w.fx, age, g, s);
}
function worldLife(fx, age, g, s) {
  const r = seeded(100 + s);
  if (fx === 'space') {                                       // stars streaming past (he's flying), twinkling
    for (let i = 0; i < 90; i++) {
      const depth = 0.2 + r() * 0.8, y = r() * VH, x0 = r() * (VW + 200), sp = 60 + 260 * depth, x = ((x0 - age * sp) % (VW + 200) + VW + 200) % (VW + 200) - 100;
      const tw = 0.5 + 0.5 * Math.sin(age * (2 + r() * 3) + i), len = 6 + 40 * depth * depth;
      g.strokeStyle = `rgba(255,246,255,${(0.25 + 0.6 * depth) * (0.6 + 0.4 * tw)})`; g.lineWidth = 1 + 2.2 * depth; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + len, y); g.stroke();
    }
    return;
  }
  if (fx === 'teal') {                                        // confetti drifting down
    const C = ['#FFE14D', '#FF5A5F', '#FF8303', '#ffffff', '#A855F7', '#5FE3FF'];
    for (let i = 0; i < 70; i++) {
      const x0 = r() * VW, y0 = r() * (VH + 100), vy = 50 + r() * 90, sway = 20 + r() * 40, sz = 7 + r() * 9, spin = 1 + r() * 3, ph = r() * TAU;
      const y = ((y0 + age * vy) % (VH + 100)) - 50, x = x0 + sway * Math.sin(age * 1.3 + ph);
      g.save(); g.translate(x, y); g.rotate(age * spin + ph); g.scale(1, Math.cos(age * spin * 1.4 + ph)); g.globalAlpha = 0.85; g.fillStyle = C[i % C.length];
      g.fillRect(-sz / 2, -sz / 4, sz, sz / 2); g.restore();
    }
    return;
  }
  if (fx === 'sky') {                                         // soft clouds drifting by
    for (let i = 0; i < 4; i++) {
      const y = 120 + r() * 520, sc = 0.6 + r() * 0.7, x = ((r() * (VW + 600) + age * (14 + 18 * sc)) % (VW + 600)) - 300;
      g.save(); g.translate(x, y); g.scale(sc, sc); g.globalAlpha = 0.75; g.fillStyle = '#ffffff'; g.shadowColor = 'rgba(120,170,220,0.35)'; g.shadowBlur = 20; g.shadowOffsetY = 8;
      for (const [cx, cy, cr] of [[-90, 10, 55], [-30, -25, 70], [45, -10, 62], [100, 15, 48], [0, 20, 60]]) { g.beginPath(); g.arc(cx, cy, cr, 0, TAU); g.fill(); }
      g.restore();
    }
  }
  if (fx === 'energy') {                                      // bolts flickering on
    const fl = seeded(Math.floor(age * 10) + 500);
    for (let i = 0; i < 6; i++) { const x = 80 + r() * 1760, y = 80 + r() * 900, h = 50 + r() * 40, on = fl() > 0.35; if (on) bolt(g, x, y, h * (0.85 + 0.25 * fl()), -0.5 + r()); }
  }
  // floating motes of light, rising
  for (let i = 0; i < 34; i++) {
    const x0 = r() * VW, y0 = r() * (VH + 80), vy = 18 + r() * 40, sz = 2 + r() * 6, ph = r() * TAU;
    const y = VH + 40 - (((VH + 80 - y0) + age * vy) % (VH + 80)), x = x0 + 18 * Math.sin(age * 0.8 + ph);
    const a = (0.25 + 0.35 * r()) * (0.6 + 0.4 * Math.sin(age * 2 + ph));
    const col = fx === 'sky' ? '255,255,255' : '255,240,200';
    const gr = g.createRadialGradient(x, y, 0, x, y, sz * 2.4); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, sz * 2.4, 0, TAU); g.fill();
  }
}
const off = canvas(VW, VH), octx = off.getContext('2d');
function worlds(t) {
  let i = 0; WORLDS.forEach((w, j) => { if (t >= w.t0) i = j; });
  const cur = WORLDS[i], k = P(t, cur.t0, cur.t0 + IRIS);
  if (k >= 1 || i === 0) { drawWorld(cur, t); return; }
  drawWorld(WORLDS[i - 1], t, ctx, io(k));                  // the camera pushes on through the old world
  // the new world opens from the focus, its edge soft and wobbling
  const [fx, fy] = cur.f().map((v, j) => (j ? Y(v) : X(v))), e = io(k), R = e * 2400, path = new Path2D();
  for (let a = 0; a <= 90; a++) { const th = a / 90 * TAU, r = R * (1 + 0.06 * Math.sin(th * 5 + t * 3) + 0.035 * Math.sin(th * 9 - t * 2.4)); path[a ? 'lineTo' : 'moveTo'](fx + Math.cos(th) * r, fy + Math.sin(th) * r); }
  path.closePath();
  octx.save(); octx.clearRect(0, 0, VW, VH); drawWorld(cur, t, octx);
  octx.globalCompositeOperation = 'destination-in'; octx.filter = `blur(${30 + 40 * (1 - e)}px)`; octx.fillStyle = '#000'; octx.fill(path); octx.restore();
  ctx.drawImage(off, 0, 0);
  // a soft glow riding the edge
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.filter = 'blur(22px)'; ctx.globalAlpha = 0.7 * Math.sin(Math.PI * k);
  ctx.strokeStyle = '#fff6dc'; ctx.lineWidth = 60; ctx.stroke(path); ctx.restore();
}
// a few sparkles twinkling over the world, so it never sits still
function twinkles(t) {
  const r = seeded(7); for (let i = 0; i < 14; i++) {
    const x = r() * VW, y = r() * VH, s = 7 + r() * 10, ph = r() * TAU, v = 0.5 + 0.5 * Math.sin(t * (1.4 + r()) + ph);
    if (v > 0.15) sparkle(ctx, x, y, s * v);
  }
}

// a layer drawn band by band: each line wipes in from the left out of a blur, rises and settles, floats, then wipes away
function hook(n, tin, tout, t) {
  const img = L[n];
  B[n].forEach((b, i) => {
    const st = tin + i * 0.14, a = P(t, st, st + 1.05), en = tout + i * 0.06, e = P(t, en, en + 0.75);
    if (a <= 0 || e >= 1) return;
    const k = io(a), kb = ob(a, 1.15), w = b.x1 - b.x0, h = b.y1 - b.y0, cy = b.y0 + h / 2 + OY;
    const dy = (1 - kb) * 80 - io(e) * 70 + 3 * Math.sin(t * 1.5 + i * 0.8) * k;
    const reveal = w * oc(clamp(a * 1.25)) + 40, start = w * io(e);
    ctx.save(); ctx.globalAlpha = sm(clamp(a * 1.8)) * (1 - sm(e));
    ctx.translate(b.x0, cy + dy); ctx.rotate((1 - kb) * 0.035 - io(e) * 0.02);
    ctx.beginPath(); ctx.rect(start - 20, -h, reveal - start + 20, h * 2); ctx.clip();
    const blur = (1 - k) * 10 + io(e) * 8; if (blur > 0.4) ctx.filter = `blur(${blur.toFixed(1)}px)`;
    ctx.drawImage(img, b.x0, b.y0, w, h, 0, -h / 2, w, h); ctx.restore();
  });
}
// a whole layer, offset (the panels)
function layer(n, dy, alpha = 1) { if (alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.drawImage(L[n], 0, OY + X(dy)); ctx.restore(); }
// a sprite popping in and out about its middle
function pop(n, tin, tout, t) {
  const a = P(t, tin, tin + 0.45), e = P(t, tout, tout + 0.3); if (a <= 0 || e >= 1) return;
  const b = bbox(n), cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2 + OY, s = ob(a, 2.4) * (1 - ic(e));
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.12 * (1 - a) + 0.04 * Math.sin(t * 3)); ctx.scale(s, s); ctx.drawImage(L[n], b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0, -(cx - b.x0), -(b.y1 - b.y0) / 2, b.x1 - b.x0, b.y1 - b.y0); ctx.restore();
}

// Max's layer: rendered square, the brand's white sticker outline, drawn so his feet land at (x, y)
const mcopy = canvas(MR, MR), mcx = mcopy.getContext('2d'), sil = canvas(MR, MR), scx = sil.getContext('2d');
function placed(ux, uy, h) { const kv = X(h) / 2.35, s = kv / PPU; return { s, x: X(ux) - ANCHOR[0] * s, y: Y(uy) - ANCHOR[1] * s }; }
function drawSprite(img, pl, alpha = 1) { if (alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.drawImage(img, pl.x, pl.y, MR * pl.s, MR * pl.s); ctx.restore(); }
function drawMax(m, t) {
  carrier.position.set(0, -1.15 + m.lift, 0);
  const sy = m.sy, sx = 1 / Math.sqrt(sy);
  carrier.scale.set(sx * m.shrink, sy * m.shrink, sx * m.shrink);
  carrier.rotation.set(0.32 * m.surfK, m.ry + m.spin - 0.55 * m.surfK, -0.14 * m.surfK);
  body.rotation.y = 0;
  board.visible = m.boardK > 0.001; board.scale.setScalar(Math.max(0.001, m.boardK));
  jets.forEach((j, i) => { const f = 0.46 * (1 + 0.18 * Math.sin(t * 41 + i * 2) + 0.1 * Math.sin(t * 67 + i)); j.scale.set(0.22, f, 0.22); j.position.x = -1.36 - f * 0.9; });
  mascot.update(0, mcam);                                     // billboards face the camera after the moves above
  mgl.render(mscene, mcam);
  mcx.clearRect(0, 0, MR, MR); mcx.drawImage(mgl.domElement, 0, 0);
  const pl = placed(m.x, m.y, m.h), line = 7 / pl.s;
  scx.globalCompositeOperation = 'source-over'; scx.clearRect(0, 0, MR, MR);
  for (let i = 0; i < 32; i++) { const a = i / 32 * TAU; scx.drawImage(mcopy, Math.cos(a) * line, Math.sin(a) * line); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; scx.drawImage(mcopy, Math.cos(a) * line * 0.5, Math.sin(a) * line * 0.5); }
  scx.globalCompositeOperation = 'source-in'; scx.fillStyle = '#ffffff'; scx.fillRect(0, 0, MR, MR);
  ctx.save(); ctx.globalAlpha = m.alpha;
  ctx.shadowColor = 'rgba(60,20,0,0.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14;
  ctx.drawImage(sil, pl.x, pl.y, MR * pl.s, MR * pl.s); ctx.shadowColor = 'transparent';
  ctx.drawImage(mcopy, pl.x, pl.y, MR * pl.s, MR * pl.s); ctx.restore();
}

function drawDevices(t) {
  const ph = phoneAt(t), lp = laptopAt(t);
  if (!ph && !lp) return;
  phone.visible = !!ph; laptop.visible = !!lp;
  if (ph) {
    const [wx, wy] = W3(ph.x, ph.y); phone.position.set(wx, wy, 0); phone.rotation.set(...ph.r); phone.scale.setScalar(X(ph.h) / DPPU / PHONE_H);
    phoneScreen.material.map = SCREENS[ph.screen];
  }
  if (lp) { placeLaptop(lp.dy, lp.open, lp.tilt); flashMat.opacity = 0.9 * lp.flash; }
  dgl.render(dscene, dcam);
  ctx.save(); ctx.shadowColor = 'rgba(30,10,30,0.45)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 30; ctx.drawImage(dgl.domElement, 0, 0); ctx.restore();
}

function bubble(text, ux, uy, k, tail = 1) {
  if (k <= 0) return;
  const s = ob(clamp(k), 2);
  ctx.save(); ctx.translate(X(ux), Y(uy)); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 3);
  ctx.font = `800 ${X(22)}px ${BODY}`;
  const w = ctx.measureText(text).width + X(44), h = X(54), x0 = -w / 2, y0 = -h / 2;
  ctx.fillStyle = BROWN; ctx.beginPath(); ctx.roundRect(x0 + X(5), y0 + X(6), w, h, h / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, h / 2); ctx.fill();
  const tx = tail > 0 ? x0 + w - X(70) : x0 + X(40);
  ctx.beginPath(); ctx.moveTo(tx, y0 + h - 2); ctx.lineTo(tx + X(30) * (tail > 0 ? 1 : -0.2), y0 + h + X(22)); ctx.lineTo(tx + X(34), y0 + h - 2); ctx.fill();
  ctx.fillStyle = BROWN; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, X(1));
  ctx.restore();
}
const BUBBLES = [['Hi, I’m Max!', 3.35, T1 - 0.1, m => [m.x + 210, m.y - m.h * 1.1], 1], ['Every lesson is a level!', 5.6, T2 - 0.15, m => [m.x - 40, m.y - m.h * 1.22 - 30], 1],
  ['Psst… I’ll show you first!', 10.0, T3 - 0.15, m => [m.x + 40, m.y - m.h * 1.22 - 30], -1], ['Hop on, let’s build!', 13.9, T4 - 0.1, m => [m.x - 30, m.y - m.h * 1.22 - 40], 1],
  ['See you on any screen!', 18.5, T5 - 0.15, m => [m.x - 170, m.y - m.h * 1.22 - 20], 1]];

// the logo: the round icon, and the word "StemGrid" (big and outlined at the start, then in its white pill)
function cover(text, x, y, px, fill, alpha) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = `800 ${px}px ${DISPLAY}`; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const lw = px * 0.16, drop = px * 0.075;
  ctx.fillStyle = BROWN; ctx.strokeStyle = BROWN; ctx.lineWidth = lw; ctx.strokeText(text, x, y + drop); ctx.fillText(text, x, y + drop);
  ctx.strokeText(text, x, y); ctx.fillStyle = fill; ctx.fillText(text, x, y); ctx.restore();
}
function brand(t) {
  try { ctx.fontStretch = 'semi-condensed'; } catch {}
  // the pill's place: top left in the poster scenes, a little higher in the panels, top middle at the end
  const p5 = sm(P(t, T5, T5 + 0.8)), p6 = sm(P(t, T6, T6 + 0.8));
  const ph = X(lerp(lerp(62, 62, p5), 56, p6)), iw = ph - X(12), fpx = ph * 30 / 62;
  ctx.font = `800 ${fpx}px ${DISPLAY}`;
  const sw = ctx.measureText('Stem').width, tw = sw + ctx.measureText('Grid').width, pw = iw + tw + ph * 40 / 62;
  const px0 = lerp(lerp(X(64), X(40), p5), X(635) - pw / 2, p6), pcy = lerp(lerp(Y(86), Y(66), p5), Y(66), p6);
  // the morph from the big word (centre) to the pill (corner)
  const mk = io(P(t, 1.55, 2.25)), big = { px: 160, x: VW / 2, y: 820 };
  ctx.font = `800 ${big.px}px ${DISPLAY}`; const bigW = ctx.measureText('StemGrid').width, bigSw = ctx.measureText('Stem').width;
  const tx = lerp(big.x - bigW / 2, px0 + iw + ph * 18 / 62, mk), ty = lerp(big.y, pcy + fpx * 0.36, mk), size = lerp(big.px, fpx, mk);
  // the pill grows in behind the word as it arrives
  const pk = ob(P(t, 2.0, 2.4), 1.6);
  if (pk > 0) {
    ctx.save(); ctx.translate(px0 + pw / 2, pcy); ctx.scale(pk, pk);
    ctx.fillStyle = 'rgba(60,10,0,0.3)'; ctx.beginPath(); ctx.roundRect(-pw / 2 + 5, -ph / 2 + 6, pw, ph, ph / 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, ph / 2); ctx.fill();
    ctx.restore();
    const ik = ob(P(t, 2.15, 2.55), 2);
    if (ik > 0) { ctx.save(); ctx.translate(px0 + X(6) + iw / 2, pcy); ctx.scale(ik, ik); ctx.beginPath(); ctx.arc(0, 0, iw / 2, 0, TAU); ctx.clip(); ctx.drawImage(logoImg, -iw / 2, -iw / 2, iw, iw); ctx.restore(); }
  }
  // the letters: dropped in one by one at the start
  const letters = [...'StemGrid'];
  ctx.font = `800 ${size}px ${DISPLAY}`;
  let x = tx;
  letters.forEach((ch, i) => {
    const a = P(t, 0.55 + i * 0.07, 0.95 + i * 0.07); if (a <= 0) { x += ctx.measureText(ch).width; return; }
    const dy = (1 - ob(a, 2)) * -90 * (1 - mk), al = clamp(a * 3), grid = i >= 4;
    if (mk < 1) cover(ch, x, ty + dy, size, grid ? YELLOW : '#ffffff', al * (1 - mk));
    if (mk > 0) { ctx.save(); ctx.globalAlpha = al * mk; ctx.font = `800 ${size}px ${DISPLAY}`; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = grid ? ORANGE : BROWN; ctx.fillText(ch, x, ty + dy); ctx.restore(); }
    ctx.font = `800 ${size}px ${DISPLAY}`; x += ctx.measureText(ch).width;
  });
}
// the big round icon at the start: pops in, glows, shakes, and bursts (Max comes out of it)
const ICON = [VW / 2, 430, 170];
function icon(t) {
  if (t > 2.7) return;
  const [cx, cy, r] = ICON, inK = ob(P(t, 0.1, 0.75), 1.8), burst = P(t, 2.22, 2.5);
  const s = inK * (1 + 0.12 * Math.sin(Math.PI * clamp(burst * 2))) * (1 - ic(burst)) * (1 + 0.025 * Math.sin(t * 5));
  const shake = t > 1.75 && t < 2.25 ? Math.sin(t * 80) * 6 * P(t, 1.75, 2.2) : 0;
  // the glow behind, swelling before the burst
  const gk = 0.5 + 0.5 * P(t, 1.5, 2.25);
  let g = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 2.4 * gk);
  g.addColorStop(0, `rgba(255,240,170,${0.8 * inK * (1 - burst)})`); g.addColorStop(1, 'rgba(255,240,170,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  if (s > 0.01) {
    ctx.save(); ctx.translate(cx + shake, cy); ctx.scale(s, s); ctx.rotate(0.04 * Math.sin(t * 60) * P(t, 1.75, 2.2));
    ctx.shadowColor = 'rgba(120,30,0,0.45)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16;
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, r + 12, 0, TAU); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip(); ctx.drawImage(logoImg, -r, -r, r * 2, r * 2); ctx.restore();
  }
  // the burst: a white ring and sparks flying out
  if (burst > 0 && burst < 1 || (t > 2.22 && t < 2.7)) {
    const k = P(t, 2.22, 2.7);
    ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 30 * (1 - k) + 2; ctx.beginPath(); ctx.arc(cx, cy, r + 400 * oc(k), 0, TAU); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + 0.2, d = r + 340 * oc(k); sparkle(ctx, cx + Math.cos(a) * d, cy + Math.sin(a) * d, 22 * (1 - k)); }
  }
}

// the surprise: the box (back, Max, front), its lid, the coins, the light
function boxScene(t, layerFn) {
  const dy = panelDy(t, 1); if (dy > 760) return;
  const pl = placed(BOX.x, BOX.y + dy, BOX.h), rot = boxShake(t);
  const draw = img => { ctx.save(); const cx = pl.x + MR * pl.s / 2, cy = pl.y + MR * pl.s * 0.62; ctx.translate(cx, cy); ctx.rotate(rot); ctx.translate(-cx, -cy); drawSprite(img, pl); ctx.restore(); };
  if (layerFn === 'back') { draw(boxBack); return; }
  draw(boxFront);
  // the lid: on, flipped open for Max, slammed shut, then blown off
  const open = Math.sin(Math.PI * P(t, 22.22, 22.72)), off = P(t, 23.05, 23.75);
  const hx = pl.x + LID_HINGE[0] * pl.s, hy = pl.y + LID_HINGE[1] * pl.s;
  ctx.save();
  if (off > 0) { const e = oc(off); ctx.translate(-260 * e, -1100 * e); ctx.translate(hx, hy); ctx.rotate(-0.7 * e); ctx.translate(-hx, -hy); ctx.globalAlpha = 1 - P(off, 0.35, 0.8); }
  else { ctx.translate(hx, hy); ctx.rotate(-1.9 * open + rot); ctx.translate(-hx, -hy); }
  drawSprite(lidImg, pl); ctx.restore();
  // the bang: light and coins
  const bang = P(t, 23.05, 23.6);
  if (bang > 0 && bang < 1) {
    const cx = pl.x + LID_MID[0] * pl.s, cy = pl.y + LID_MID[1] * pl.s;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 500 * oc(bang)); g.addColorStop(0, `rgba(255,244,180,${0.9 * (1 - bang)})`); g.addColorStop(1, 'rgba(255,244,180,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  }
}
function coins(t) {
  const t0 = 23.05; if (t < t0 || t > 25.0) return;
  const pl = placed(BOX.x, BOX.y, BOX.h), cx = pl.x + LID_MID[0] * pl.s, cy = pl.y + LID_MID[1] * pl.s, r = seeded(31);
  for (let i = 0; i < 11; i++) {
    const vx = (r() - 0.5) * 1300, vy = -900 - r() * 700, spin = 6 + r() * 8, dt = t - t0 - i * 0.025; if (dt < 0) continue;
    const x = cx + vx * dt, y = cy + vy * dt + 1500 * dt * dt, s = 44 + r() * 20, f = Math.cos(dt * spin);
    ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(0.12, Math.abs(f)), 1); ctx.drawImage(coinImg, -s / 2, -s / 2, s, s); ctx.restore();
  }
}

/* ------------------------------------------------------------------ one frame */
function renderAt(t) {
  stepRig(t);
  const m = maxAt(t);
  ctx.clearRect(0, 0, VW, VH);
  worlds(t);
  twinkles(t);
  // things behind the words
  if (t > T1 && t < T2 + 1) {                                 // the gold planet: rises in, sinks away
    const up = ob(P(t, 4.5, 5.15), 1.3), down = ic(P(t, 8.95, 9.55)), pl = placed(S1X, S1Y + (1 - up) * 500 + down * 520, S1H);
    drawSprite(planetImg, pl);
  }
  if (t > T5 - 0.1 && t < T6 + 1) { ['p0', 'p1', 'p2'].forEach((n, i) => layer(n, panelDy(t, i))); boxScene(t, 'back'); }
  icon(t);
  hook('h1', T1 + 0.55, T2 - 0.8, t); hook('h2', T2 + 0.6, T3 - 0.8, t); hook('h3', T3 + 0.55, T4 - 0.8, t);
  hook('h4', T4 + 0.55, T5 - 0.8, t); hook('h5', T5 + 0.55, T6 - 0.8, t); hook('h6', T6 + 0.7, 99, t);
  drawDevices(t);
  pop('xp', 10.05, T3 - 0.5, t);
  drawMax(m, t);
  if (t > T5 - 0.1 && t < T6 + 1) { boxScene(t, 'front'); coins(t); }
  for (const [text, a, b, where, tail] of BUBBLES) { const k = P(t, a, a + 0.45) * (1 - P(t, b - 0.3, b)); if (k > 0) { const [x, y] = where(m); bubble(text, x, y, k, tail); } }
  brand(t);
}

window.__renderAt = renderAt;
window.addEventListener('hf-seek', e => renderAt(e.detail.time));
renderAt(0);
// the composition's timeline: 30 s long; the frames themselves come from hf-seek above
const tl = window.gsap.timeline({ paused: true }); tl.to({ k: 0 }, { k: 1, duration: 30, ease: 'none' }, 0);
window.__timelines = window.__timelines || {}; window.__timelines.main = tl;
window.__filmReady?.();
})();
