// The social poster: Max front and centre, glossy, giving a thumbs up at the camera, under a bouncy game-title
// headline ("Learn / Electronics") in Bagel Fat One with layered outlines, a red plate and a 3D extrude.
// Built by build-logo.mjs into poster.html; make-poster.sh screenshots it into Socials/Posters.
//   poster.html?w=2160&h=2700   a 1080 × 1350 (4:5) post at 2× (the default)
//   poster.html?w=2160&h=2160   a 1080 × 1080 square post at 2×
// Tuning: &rot= (his turn), &fov= (lens), &face=happy|big|wink, &hand=R|L, &hx= &hy= &hz= (thumbs-up hand, torso space), &hs= (hand size)
import * as THREE from 'three';
import { EMOTIONS, rest } from './emotions.js';
import { studio, silhouette, bolt, sparkle, sticker, TAU } from './art.js';

const q = new URLSearchParams(location.search);
const W = +(q.get('w') ?? 2160), H = +(q.get('h') ?? 2700), u = W / 1080;   // layout is in 1080-wide units
const tall = H / W > 1.1, h = H / u;                                          // h: the height in those units
const INK = '#2A0E04', RED = '#E3121B', RED_DEEP = '#7E0610', GOLD = '#F5D84A';
const TITLE = '"Bagel Fat One", system-ui, sans-serif', BODY = '"Fredoka", system-ui, sans-serif';

/* ---------------------------------------------------------------- where things go (1080 units) */
const L = tall
  ? { pill: 46, l1: 290, l2: 468, l1px: 200, l2px: 172, maxTop: 528, waist: 0.3, zoom: 0.8, band: h - 150, glowY: 660 }
  : { pill: 38, l1: 228, l2: 372, l1px: 165, l2px: 150, maxTop: 425, waist: 0.33, zoom: 0.74, band: h - 118, glowY: 560 };
const cx = 540;

/* ---------------------------------------------------------------- Max: glossy, thumbs up */
const FACES = { wink: { eyes: 'wink', mouth: 'smile' }, happy: { eyes: 'arc', mouth: 'open' }, big: { eyes: 'big', mouth: 'open' } };
const SIDE = q.get('hand') ?? 'R';
const HX = +(q.get('hx') ?? (SIDE === 'R' ? 0.55 : -0.55)), HY = +(q.get('hy') ?? 0.62), HZ = +(q.get('hz') ?? 1.35);
const thumbArm = SIDE === 'L' ? { lh: [HX, HY, HZ], le: [-1, -0.2, -0.6], rh: [0.6, 0.08, 0.12] } : { rh: [HX, HY, HZ], re: [1, -0.2, -0.6], lh: [-0.6, 0.08, 0.12] };
EMOTIONS.push({ id: 'thumbs', face: FACES[q.get('face') ?? 'big'], fx: [],
  pose: () => ({ ...rest(), t: [-0.03, 0, 0.02], h: [-0.02, -0.04, 0.06], ...thumbArm }) });
const { gl, scene, camera, mascot } = studio(16, 16, 'thumbs');
shine();
mascot.object.rotation.y = +(q.get('rot') ?? 0.16);
for (let i = 0; i < 100; i++) mascot.update(1 / 60, camera);
camera.fov = +(q.get('fov') ?? 46); camera.updateProjectionMatrix();

const parts = silhouette(mascot.object);
const ys = parts.map(p => p.y), yTop = Math.max(...ys), yLow = Math.min(...ys), waist = yLow + (yTop - yLow) * +(q.get('waist') ?? L.waist);
const upper = parts.filter(p => p.y >= waist);
const box = new THREE.Box3().setFromPoints(upper), look = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
const dist = Math.max(size.x, size.y) / 2 / tanH / 0.6;               // loose, so a hand near the lens still fits the render
camera.position.set(look.x, look.y + dist * 0.06, look.z + dist); camera.lookAt(look); camera.updateMatrixWorld(true);
mascot.update(1 / 60, camera); mascot.object.updateMatrixWorld(true);
thumbsUp(SIDE);

// scale him so antennae-to-waist spans maxTop to the bottom, and centre his head
let nTop = -Infinity;
for (const p of silhouette(mascot.object).filter(p => p.y >= waist)) nTop = Math.max(nTop, p.clone().project(camera).y);
const nWaist = new THREE.Vector3(look.x, waist, look.z).project(camera).y;
const maxTop = +(q.get('top') ?? L.maxTop) * u;
const F = Math.round((H - maxTop) / ((nTop - nWaist) / 2) * +(q.get('zoom') ?? L.zoom));   // zoom < 1: smaller, his top stays put
gl.setSize(F, F, false); camera.aspect = 1; camera.updateProjectionMatrix();
gl.compile(scene, camera); gl.render(scene, camera);
const headC = new THREE.Box3().setFromPoints(silhouette(mascot.object.getObjectByName('Head'))).getCenter(new THREE.Vector3()).project(camera);
const mx = (+(q.get('mx') ?? cx)) * u - (headC.x + 1) / 2 * F, my = maxTop - (1 - nTop) / 2 * F;
const headPx = { x: mx + (headC.x + 1) / 2 * F, y: my + (1 - headC.y) / 2 * F };

/* A glossier Max for the poster: a clear lacquer over his shell, a brighter studio, and a hot key light. */
function shine() {
  mascot.object.traverse(o => {
    const m = o.material; if (!m || !m.isMeshPhysicalMaterial) return;
    if (m.name === 'skin' || m.name === 'sole') { m.clearcoat = 0.4; m.clearcoatRoughness = 0.3; }
    if (m.name === 'dark') { m.clearcoat = 0.7; m.clearcoatRoughness = 0.2; }
  });
  scene.environmentIntensity = 0.6;
  const spec = new THREE.DirectionalLight('#ffffff', 0.5); spec.position.set(-2.5, 5, 4);
  const rimA = new THREE.DirectionalLight('#ffb050', 2.0); rimA.position.set(4, 3, -3);
  const rimB = new THREE.DirectionalLight('#ffc070', 1.2); rimB.position.set(-4, 3, -2.5);
  scene.add(spec, rimA, rimB);
}

/* Curl the mitten into a fist, finger rolls to the camera, and stand the thumb straight up. */
function thumbsUp(K) {
  const hand = mascot.object.getObjectByName('Hand_' + K), thumb = mascot.object.getObjectByName('Thumb_' + K);
  const at = hand.getWorldPosition(new THREE.Vector3());
  const toCam = camera.position.clone().sub(at).normalize();
  const up = new THREE.Vector3(0, 1, 0).addScaledVector(toCam, -toCam.y).normalize();
  // local -y (the fingers) towards the camera, the thumb's side (local -x on the right hand, +x on the left) up
  const s = K === 'L' ? -1 : 1;
  const x = up.clone().multiplyScalar(-s), y = toCam.clone().negate(), z = x.clone().cross(y).normalize();
  const world = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  const parentQ = hand.parent.getWorldQuaternion(new THREE.Quaternion());
  hand.quaternion.copy(parentQ.invert().multiply(world));
  for (let i = 0; i < 3; i++) {                                       // curled fingers: rolls across the front, stacked
    const f = mascot.object.getObjectByName(`Finger_${K}${i}`);
    f.rotation.set(Math.PI / 2, 0, 0); f.scale.set(1, 1.55, 1); f.position.set((i - 1) * 0.088, -0.165, 0.035 - Math.abs(i - 1) * 0.01);
  }
  thumb.scale.set(1.45, 1.9, 1.45); thumb.position.set(-s * 0.27, -0.07, 0.0); thumb.rotation.set(0, 0, Math.PI / 2 + s * 0.1);
  hand.scale.setScalar(+(q.get('hs') ?? 1.3));
  hand.updateMatrixWorld(true);
}

/* ---------------------------------------------------------------- the poster */
const out = document.createElement('canvas'); out.width = W; out.height = H;
const ctx = out.getContext('2d');
const icon = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = '../../logos/max-sun-512.png'; });
await Promise.all([document.fonts.load(`400 100px ${TITLE}`), document.fonts.load(`700 100px ${BODY}`), document.fonts.load(`600 100px ${BODY}`)]);

background();
sticker(ctx, gl.domElement, 14 * u, 40 * u, mx, my);
headline();
topPill();
band();
document.body.appendChild(out);
document.title = 'ready';

function background() {
  const gx = cx * u, gy = L.glowY * u;
  let g = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.hypot(W, H) * 0.62);
  g.addColorStop(0, '#FFE28A'); g.addColorStop(0.16, '#FFB348'); g.addColorStop(0.42, '#F57A22'); g.addColorStop(0.75, '#D94E15'); g.addColorStop(1, '#A8300A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // rays
  ctx.save(); ctx.translate(gx, gy); ctx.rotate(0.06);
  const n = 24;
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU, w = (i % 2 ? 0.035 : 0.07) * TAU / 2;
    const rg = ctx.createRadialGradient(0, 0, 80 * u, 0, 0, H * 0.75);
    rg.addColorStop(0, 'rgba(255,245,200,0.34)'); rg.addColorStop(0.5, 'rgba(255,236,175,0.1)'); rg.addColorStop(1, 'rgba(255,230,160,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, H * 1.3, a - w, a + w); ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // fine concentric lines in the top corners, like sound waves
  ctx.save(); ctx.lineWidth = 1.6 * u;
  for (const [ox, oy] of [[-120, -60], [1200, 140]]) for (let r = 90; r < 520; r += 26) {
    ctx.strokeStyle = `rgba(255,240,215,${0.2 * (1 - r / 560)})`;
    ctx.beginPath(); ctx.arc(ox * u, oy * u, r * u, 0, TAU); ctx.stroke();
  }
  ctx.restore();

  // the breadboard, faint
  const step = 34 * u, r = 3.2 * u;
  for (let row = 0, y = step * 0.7; y < H; y += step, row++) {
    if (row % 6 === 5) continue;
    for (let col = 0, x = step * 0.5; x < W; x += step, col++) {
      if (col % 6 === 5) continue;
      const d = Math.min(1, Math.hypot(x - gx, y - gy) / (W * 0.8));
      ctx.fillStyle = `rgba(255,226,190,${0.04 + 0.12 * d})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    }
  }

  // a big orbit ring round Max, with sparkles riding it
  const R = (tall ? 470 : 400) * u, ry = gy + 40 * u;
  ctx.save(); ctx.lineWidth = 3.5 * u; ctx.strokeStyle = 'rgba(255,248,225,0.55)'; ctx.shadowColor = 'rgba(255,240,200,0.9)'; ctx.shadowBlur = 12 * u;
  ctx.beginPath(); ctx.ellipse(gx, ry, R, R * 0.98, 0, Math.PI * 0.86, Math.PI * 2.14); ctx.stroke(); ctx.restore();
  for (const a of [Math.PI * 0.95, Math.PI * 1.62, Math.PI * 2.08]) sparkle(ctx, gx + Math.cos(a) * R, ry + Math.sin(a) * R * 0.98, 20 * u);

  // soft bokeh
  for (const [x, y, rr, al] of [[110, 860, 70, 0.16], [980, 980, 90, 0.14], [90, 1150, 45, 0.18], [1010, 620, 40, 0.2], [200, 640, 28, 0.22]]) {
    if (y > h) continue;
    const bg = ctx.createRadialGradient(x * u, y * u, 0, x * u, y * u, rr * u);
    bg.addColorStop(0, `rgba(255,240,190,${al})`); bg.addColorStop(1, 'rgba(255,240,190,0)');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(x * u, y * u, rr * u, 0, TAU); ctx.fill();
  }

  // electricity
  const by = tall ? 0 : -90;
  bolt(ctx, 120 * u, (700 + by) * u, 110 * u, -0.3);
  bolt(ctx, 965 * u, (760 + by) * u, 120 * u, 0.35);
  sparkle(ctx, 70 * u, (540 + by) * u, 24 * u); sparkle(ctx, 1010 * u, (520 + by) * u, 20 * u);
}

/* Lens glints on Max's glossy head: a long four-point flare and a pin-point. */
function glints() {
  const s = F / 2600;
  flare(headPx.x - 330 * s, headPx.y - 330 * s, 150 * u, 0.35);
  flare(headPx.x + 400 * s, headPx.y - 140 * s, 80 * u, 0.3);
}
function flare(x, y, r, a) {
  ctx.save(); ctx.translate(x, y); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.45);
  g.addColorStop(0, `rgba(255,255,245,${a})`); g.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 0.45, 0, TAU); ctx.fill();
  for (const [rot, len, wd] of [[0, r, r * 0.035], [Math.PI / 2, r * 0.75, r * 0.035], [Math.PI / 4, r * 0.32, r * 0.02], [-Math.PI / 4, r * 0.32, r * 0.02]]) {
    ctx.save(); ctx.rotate(rot);
    const lg = ctx.createLinearGradient(-len, 0, len, 0);
    lg.addColorStop(0, 'rgba(255,250,230,0)'); lg.addColorStop(0.5, `rgba(255,255,250,${Math.min(1, a + 0.3)})`); lg.addColorStop(1, 'rgba(255,250,230,0)');
    ctx.fillStyle = lg; ctx.beginPath(); ctx.ellipse(0, 0, len, wd, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}

/* ---------------------------------------------------------------- the funky title */
// Each letter bounces: its own tilt, lift and size. Layers, bottom up: soft shadow, red plate extruded into 3D,
// the red plate, a dark ink outline, the gradient fill, and a gloss across the top of the letters.
function funky(word, base, px, opt) {
  const { fill, rot = 0, jitter = 1, plate = RED, deep = RED_DEEP } = opt;
  const T = [-0.07, 0.05, -0.04, 0.07, -0.05, 0.04, -0.06, 0.06, -0.03, 0.05, -0.05];
  const D = [0.02, -0.05, 0.03, -0.02, 0.05, -0.04, 0.02, -0.05, 0.04, -0.02, 0.03];
  const S = [1.04, 0.97, 1.02, 0.98, 1.03, 0.96, 1.02, 0.99, 1.03, 0.97, 1.02];
  ctx.font = `400 ${px}px ${TITLE}`;
  const kern = -0.02 * px;
  const glyphs = [...word].map((c, i) => ({ c, w: ctx.measureText(c).width * S[i % S.length], i }));
  const total = glyphs.reduce((s, g) => s + g.w + kern, -kern);
  let x = -total / 2;
  for (const g of glyphs) { g.x = x + g.w / 2; x += g.w + kern; }

  const each = (c2, fn) => {
    for (const g of glyphs) {
      c2.save(); c2.translate(cx * u, base); c2.rotate(rot);
      c2.translate(g.x, D[g.i % D.length] * px * jitter); c2.rotate(T[g.i % T.length] * jitter); c2.scale(S[g.i % S.length], S[g.i % S.length]);
      c2.font = `400 ${px}px ${TITLE}`; c2.textAlign = 'center'; c2.textBaseline = 'alphabetic'; c2.lineJoin = 'round'; c2.miterLimit = 2;
      fn(c2, g.c); c2.restore();
    }
  };
  const P = px * 0.46, O = px * 0.17, depth = px * 0.11;

  // shadow + extrude
  ctx.save(); ctx.shadowColor = 'rgba(70,8,0,0.55)'; ctx.shadowBlur = px * 0.25; ctx.shadowOffsetY = px * 0.16;
  each(ctx, (c, t) => { c.lineWidth = P; c.strokeStyle = deep; c.strokeText(t, 0, depth); c.fillStyle = deep; c.fillText(t, 0, depth); });
  ctx.restore();
  for (let k = depth; k > 0; k -= px * 0.015) each(ctx, (c, t) => { c.lineWidth = P; c.strokeStyle = deep; c.strokeText(t, 0, k); });
  // red plate, with a light rim on its top edge
  each(ctx, (c, t) => { c.lineWidth = P; c.strokeStyle = plate; c.strokeText(t, 0, 0); });
  each(ctx, (c, t) => { c.lineWidth = P * 0.86; c.strokeStyle = 'rgba(255,120,110,0.55)'; c.strokeText(t, 0, -px * 0.02); });
  each(ctx, (c, t) => { c.lineWidth = P * 0.8; c.strokeStyle = plate; c.strokeText(t, 0, px * 0.01); });
  // ink outline
  each(ctx, (c, t) => { c.lineWidth = O; c.strokeStyle = INK; c.strokeText(t, 0, 0); });

  // fill + gloss, on their own layer so the gloss only lands on the letters
  const fc = document.createElement('canvas'); fc.width = W; fc.height = H;
  const f = fc.getContext('2d');
  each(f, (c, t) => {
    const g = c.createLinearGradient(0, -px * 0.75, 0, px * 0.05);
    fill.forEach(([at, col]) => g.addColorStop(at, col));
    c.fillStyle = g; c.fillText(t, 0, 0);
  });
  f.globalCompositeOperation = 'source-atop';
  each(f, (c) => {
    c.fillStyle = 'rgba(255,255,255,0.55)';
    c.beginPath(); c.ellipse(0, -px * 0.62, px * 0.7, px * 0.2, -0.15, 0, TAU); c.fill();
  });
  f.globalCompositeOperation = 'source-over';
  ctx.drawImage(fc, 0, 0);
}

function headline() {
  funky('Learn', L.l1 * u, L.l1px * u, { rot: -0.06, fill: [[0, '#FFFFFF'], [0.7, '#FFFFFF'], [1, '#FFE3C8']] });
  funky('Electronics', L.l2 * u, L.l2px * u, { rot: -0.045, fill: [[0, '#FFF7A8'], [0.45, '#FFE14D'], [1, '#FFAE1A']] });
  // a star flare on the corner of the title, like a camera catching the shine
  flare((cx + 330) * u, (L.l1 - 150) * u, 160 * u, 0.55);
}

/* The logo pill: Max's app icon and the StemGrid name, on white. */
function topPill() {
  const ph = 84 * u, py = L.pill * u;
  ctx.font = `400 ${46 * u}px ${TITLE}`;
  const tw = ctx.measureText('StemGrid').width, iw = ph - 16 * u, pw = iw + tw + 70 * u, px = cx * u - pw / 2;
  ctx.save(); ctx.shadowColor = 'rgba(90,20,0,0.35)'; ctx.shadowBlur = 24 * u; ctx.shadowOffsetY = 8 * u;
  ctx.fillStyle = '#ffffff'; round(px, py, pw, ph, ph / 2); ctx.fill(); ctx.restore();
  if (icon) { ctx.save(); round(px + 8 * u, py + 8 * u, iw, iw, iw / 2); ctx.clip(); ctx.drawImage(icon, px + 8 * u, py + 8 * u, iw, iw); ctx.restore(); }
  ctx.fillStyle = INK; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillText('Stem', px + iw + 26 * u, py + ph / 2 + 3 * u);
  const sw = ctx.measureText('Stem').width;
  ctx.fillStyle = RED; ctx.fillText('Grid', px + iw + 26 * u + sw, py + ph / 2 + 3 * u);
}

/* The promise, on a dark ribbon across his chest: "in the most Fun and Easiest way!" */
function band() {
  const runs = [['in the most ', '#ffffff'], ['Fun', GOLD], [' and ', '#ffffff'], ['Easiest', GOLD], [' way!', '#ffffff']];
  const px = (tall ? 58 : 52) * u;
  ctx.font = `700 ${px}px ${BODY}`;
  const tw = runs.reduce((s, [t]) => s + ctx.measureText(t).width, 0);
  const bh = px * 1.75, bw = tw + px * 1.3, bx = cx * u - bw / 2, by = L.band * u;
  ctx.save(); ctx.translate(cx * u, by + bh / 2); ctx.rotate(-0.025); ctx.translate(-cx * u, -(by + bh / 2));
  ctx.save(); ctx.shadowColor = 'rgba(60,5,0,0.5)'; ctx.shadowBlur = 30 * u; ctx.shadowOffsetY = 12 * u;
  ctx.fillStyle = RED_DEEP; round(bx, by + 10 * u, bw, bh, bh / 2); ctx.fill(); ctx.restore();
  const g = ctx.createLinearGradient(0, by, 0, by + bh); g.addColorStop(0, '#3a1408'); g.addColorStop(1, INK);
  ctx.fillStyle = g; round(bx, by, bw, bh, bh / 2); ctx.fill();
  ctx.lineWidth = 5 * u; ctx.strokeStyle = '#ffffff'; round(bx, by, bw, bh, bh / 2); ctx.stroke();
  let x = bx + px * 0.65; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  for (const [t, c] of runs) {
    ctx.fillStyle = c; ctx.fillText(t, x, by + bh / 2 + px * 0.04); x += ctx.measureText(t).width;
  }
  ctx.restore();
}

function round(x, y, w, h2, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h2, r); }
