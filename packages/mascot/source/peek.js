// The "launching soon" poster: Max peeks out from behind a yellow wall, one hand curled round its edge, looking
// across at a loud, hand-lettered headline on a hot orange page full of rays, halftone, circuit traces and sparks.
// Type: Lilita One (chunky stacked headline, arched "Psst…"), Anton (sticker blocks), Nunito (logo, small text).
// Built by build-logo.mjs into peek.html; PAGE=peek make-poster.sh screenshots it into Socials/Posters.
//   peek.html?w=2160&h=2700   a 1080 × 1350 (4:5) post at 2× (the default)
// Tuning: &lean= (body tilt), &rot= (his turn), &tilt= (head tilt), &hx= &hy= &hz= (gripping hand, torso space),
//         &head= (head width in px), &mx= &my= (head centre), &wall= (wall edge x), &look= (eyes sideways)
import * as THREE from 'three';
import { EMOTIONS, rest } from './emotions.js';
import { studio, silhouette, sparkle, bolt, sticker, TAU } from './art.js';

const q = new URLSearchParams(location.search);
const n = (k, d) => +(q.get(k) ?? d);
const W = n('w', 2160), H = n('h', 2700), u = W / 1080, h = H / u;           // layout in 1080-wide units
const INK = '#2A0E04', ORANGE = '#FF8303', GOLD = '#FFD93D', CYAN = '#2FD4F0';
const FONT = '"Nunito", system-ui, sans-serif', CHUNK = '"Lilita One", system-ui, sans-serif', TALL = '"Anton", system-ui, sans-serif';
const WALL = n('wall', 250);                                                   // the wall's edge

/* ---------------------------------------------------------------- Max, peeking */
EMOTIONS.push({ id: 'peek', face: { eyes: 'round', mouth: 'smile', look: [n('look', 34), 4] }, fx: [],
  pose: () => ({ ...rest(), rz: n('lean', -0.45), t: [0, 0, -0.04], h: [0.02, 0.1, n('tilt', -0.2)],
    lh: [n('hx', -0.45), n('hy', 0.85), n('hz', 0.45)], le: [-1, -0.4, -0.3], rh: [0.5, 0.0, 0.1] }) });
const { gl, scene, camera, mascot } = studio(16, 16, 'peek');
mascot.object.rotation.y = n('rot', 0.3);
for (let i = 0; i < 100; i++) mascot.update(1 / 60, camera);
camera.fov = 30; camera.updateProjectionMatrix();

const all = silhouette(mascot.object);
const box = new THREE.Box3().setFromPoints(all), look = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
const dist = Math.max(size.x, size.y) / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / 0.8;
camera.position.set(look.x, look.y + dist * 0.04, look.z + dist); camera.lookAt(look); camera.updateMatrixWorld(true);
mascot.update(1 / 60, camera); mascot.object.updateMatrixWorld(true);

// size him so his head is `head` px wide, then put the head centre at (mx, my)
const headBox = () => {
  const b = new THREE.Box2();
  for (const p of silhouette(mascot.object.getObjectByName('Head'))) { const v = p.clone().project(camera); b.expandByPoint(new THREE.Vector2(v.x, v.y)); }
  return b;
};
const hb = headBox();
const F = Math.round(n('head', 400) * u / ((hb.max.x - hb.min.x) / 2));
gl.setSize(F, F, false); camera.aspect = 1; camera.updateProjectionMatrix();
gl.compile(scene, camera); gl.render(scene, camera);
const body = copy(gl.domElement);
const hc = hb.getCenter(new THREE.Vector2());
const mx = n('mx', 330) * u - (hc.x + 1) / 2 * F, my = n('my', 960) * u - (1 - hc.y) / 2 * F;

// the gripping hand alone, drawn again over the wall
const hand = mascot.object.getObjectByName('Hand_L');
const inHand = o => { for (let p = o; p; p = p.parent) if (p === hand) return true; return false; };
mascot.object.traverse(o => { if (o.isMesh && !inHand(o)) o.visible = false; });
gl.render(scene, camera);
const grip = copy(gl.domElement);

function copy(src) { const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; c.getContext('2d').drawImage(src, 0, 0); return c; }

/* ---------------------------------------------------------------- the poster */
const out = document.createElement('canvas'); out.width = W; out.height = H;
const ctx = out.getContext('2d');
const icon = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = '../../logos/max-sun-512.png'; });
await Promise.all([`400 100px ${CHUNK}`, `400 100px ${TALL}`, `900 100px ${FONT}`, `800 100px ${FONT}`].map(f => document.fonts.load(f)));

const TX = (WALL + 1080) / 2 + 20;                     // the centre of the open space, right of the wall
background();
sticker(ctx, body, 12 * u, 36 * u, mx, my);
wall();
sticker(ctx, grip, 12 * u, 20 * u, mx, my);
logo(TX, 92);
arch('PSST…', TX, 640, 340, 92);
headline();
blocks();
stamp(935, 1200, 104);
corner();
document.body.appendChild(out);
document.title = 'ready';

/* ---------------------------------------------------------------- background: hot orange, full of electricity */
function background() {
  const gx = TX * u, gy = 520 * u;
  let g = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.hypot(W, H) * 0.7);
  g.addColorStop(0, '#FF9A2A'); g.addColorStop(0.35, '#FF5A14'); g.addColorStop(0.75, '#E02A0C'); g.addColorStop(1, '#A8160A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // speed rays out from behind the headline
  ctx.save(); ctx.translate(gx, gy);
  for (let i = 0; i < 40; i++) {
    const a = i / 40 * TAU + 0.03, w = (i % 3 ? 0.012 : 0.03) * TAU;
    const rg = ctx.createRadialGradient(0, 0, 140 * u, 0, 0, H);
    rg.addColorStop(0, 'rgba(255,230,170,0.28)'); rg.addColorStop(1, 'rgba(255,230,170,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, H * 1.4, a - w, a + w); ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // circuit traces with solder pads, faint, in the corners
  ctx.save(); ctx.lineWidth = 5 * u; ctx.lineCap = ctx.lineJoin = 'round';
  const traces = [
    [[1080, 250], [960, 250], [900, 310], [900, 380]], [[1080, 300], [990, 300], [950, 340]],
    [[1080, 640], [1010, 640], [960, 690], [960, 720]], [[260, 1350], [260, 1290], [330, 1220], [460, 1220]],
    [[520, 1350], [520, 1300], [560, 1260]], [[1080, 1010], [1050, 1010], [1010, 970]],
  ];
  for (const t of traces) {
    ctx.strokeStyle = 'rgba(255,214,150,0.32)'; ctx.beginPath(); t.forEach(([x, y], i) => (i ? ctx.lineTo(x * u, y * u) : ctx.moveTo(x * u, y * u))); ctx.stroke();
    const [ex, ey] = t[t.length - 1];
    ctx.fillStyle = 'rgba(255,214,150,0.45)'; ctx.beginPath(); ctx.arc(ex * u, ey * u, 11 * u, 0, TAU); ctx.fill();
    ctx.fillStyle = '#E8400F'; ctx.beginPath(); ctx.arc(ex * u, ey * u, 5 * u, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // halftone: big dots fading out from the top-right and bottom corners
  halftone(1080, 0, 520, 'rgba(255,200,120,0.32)');
  halftone(1080, 1350, 560, 'rgba(120,0,0,0.22)');
  halftone(250, 1350, 420, 'rgba(120,0,0,0.2)');

  // pixel squares behind the headline
  const sq = 58;
  for (const [cxp, cyp, a] of [[-4, -2, 0.12], [-3, -2, 0.08], [-3, -1, 0.16], [-2, -1, 0.1], [2, -2, 0.12], [3, -1, 0.1], [3, 0, 0.16], [4, 0, 0.08], [-4, 1, 0.1], [2, 2, 0.12], [-1, 2, 0.08], [1, -2, 0.07]]) {
    ctx.fillStyle = `rgba(255,236,200,${a})`; ctx.fillRect((TX + cxp * sq - sq / 2) * u, (540 + cyp * sq) * u, (sq - 4) * u, (sq - 4) * u);
  }

  // sparks
  bolt(ctx, 1010 * u, 470 * u, 110 * u, 0.35);
  bolt(ctx, 330 * u, 250 * u, 80 * u, -0.3);
  for (const [x, y, r] of [[1000, 180, 26], [370, 560, 20], [1030, 760, 18], [620, 1260, 22], [880, 965, 16]]) sparkle(ctx, x * u, y * u, r * u);
}

function halftone(ox, oy, R, col) {
  const step = 22 * u; ctx.fillStyle = col;
  for (let y = (oy - R) * u; y < (oy + R) * u; y += step) for (let x = (ox - R) * u; x < (ox + R) * u; x += step) {
    const d = Math.hypot(x - ox * u, y - oy * u) / (R * u); if (d >= 1) continue;
    ctx.beginPath(); ctx.arc(x, y, step * 0.42 * (1 - d), 0, TAU); ctx.fill();
  }
}

/* The wall: sunny yellow, halftone shade towards the open edge, a lit rim, a hard shadow on the page. */
function wall() {
  const x = WALL * u;
  ctx.save(); ctx.fillStyle = 'rgba(90,10,0,0.35)'; ctx.fillRect(0, 0, x + 18 * u, H); ctx.restore();
  const g = ctx.createLinearGradient(0, 0, x, 0);
  g.addColorStop(0, '#FFC21A'); g.addColorStop(0.75, '#FFD84A'); g.addColorStop(1, '#FFE680');
  ctx.fillStyle = g; ctx.fillRect(0, 0, x, H);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, x, H); ctx.clip();
  const step = 20 * u; ctx.fillStyle = 'rgba(230,120,0,0.35)';
  for (let y = step / 2; y < H; y += step) for (let xx = step / 2; xx < x; xx += step) {
    const k = 1 - xx / x; ctx.beginPath(); ctx.arc(xx + (Math.round(y / step) % 2) * step / 2, y, step * 0.4 * k, 0, TAU); ctx.fill();
  }
  ctx.restore();
  ctx.fillStyle = '#FFF4C0'; ctx.fillRect(x - 7 * u, 0, 7 * u, H);
}

/* ---------------------------------------------------------------- type */
// "Psst…": letters on an arc, gold with a dashed stitch inside and a cyan drop shadow (the FRIENDS look).
function arch(text, x, cy, R, px) {
  px *= u;
  ctx.save(); ctx.font = `400 ${px}px ${CHUNK}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const chars = [...text], widths = chars.map(c => ctx.measureText(c).width + 6 * u);
  const total = widths.reduce((a, b) => a + b, 0), span = total / (R * u);
  let a = -Math.PI / 2 - span / 2;
  for (let i = 0; i < chars.length; i++) {
    const mid = a + widths[i] / 2 / (R * u);
    ctx.save(); ctx.translate(x * u + Math.cos(mid) * R * u, cy * u + Math.sin(mid) * R * u); ctx.rotate(mid + Math.PI / 2);
    ctx.fillStyle = CYAN; ctx.fillText(chars[i], 5 * u, 7 * u);
    ctx.lineWidth = 10 * u; ctx.strokeStyle = INK; ctx.strokeText(chars[i], 0, 0);
    ctx.fillStyle = GOLD; ctx.fillText(chars[i], 0, 0);
    ctx.setLineDash([7 * u, 6 * u]); ctx.lineWidth = 2.6 * u; ctx.strokeStyle = 'rgba(160,70,0,0.85)';
    ctx.save(); ctx.scale(0.86, 0.86); ctx.translate(0, -px * 0.06); ctx.strokeText(chars[i], 0, 0); ctx.restore();
    ctx.restore();
    a += widths[i] / (R * u);
  }
  ctx.restore();
}

// "this is / max.": chunky lowercase, letters crowding into each other, a deep 3D extrude (the creatives look).
function headline() {
  chunky('this is', TX - 10, 480, 132, -0.07);
  chunky('max.', TX + 20, 690, 260, -0.07);
  flare((TX + 250) * u, 455 * u, 190 * u);
}
function chunky(word, x, base, px, rot) {
  ctx.save(); ctx.translate(x * u, base * u); ctx.rotate(rot);
  ctx.font = `400 ${px * u}px ${CHUNK}`; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.lineJoin = 'round';
  const kern = -0.06 * px * u, chars = [...word];
  const ws = chars.map(c => ctx.measureText(c).width + (c === ' ' ? 0.16 * px * u : 0)), total = ws.reduce((a, b) => a + b + kern, -kern);
  const depth = px * 0.11 * u, off = [0.55, 1];
  let cx0 = -total / 2;
  const T = [-0.04, 0.05, -0.02, 0.06, -0.05, 0.03, -0.03];
  // soft shadow under the whole word
  ctx.save(); ctx.shadowColor = 'rgba(80,0,0,0.5)'; ctx.shadowBlur = px * 0.3 * u; ctx.shadowOffsetY = px * 0.12 * u;
  ctx.fillStyle = '#6E0A02'; let xs = cx0; chars.forEach((c, i) => { ctx.fillText(c, xs + depth * off[0], depth * off[1]); xs += ws[i] + kern; }); ctx.restore();
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (c === ' ') { cx0 += ws[i] + kern; continue; }
    ctx.save(); ctx.translate(cx0 + ws[i] / 2, 0); ctx.rotate(T[i % T.length]); ctx.translate(-ws[i] / 2, 0);
    for (let k = depth; k > 0; k -= u) { ctx.fillStyle = k > depth * 0.85 ? '#5A0800' : '#8E1A05'; ctx.fillText(c, k * off[0], k * off[1]); }
    ctx.lineWidth = px * 0.05 * u; ctx.strokeStyle = '#8E1A05'; ctx.strokeText(c, 0, 0);
    const g = ctx.createLinearGradient(0, -px * 0.75 * u, 0, 0);
    g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.55, '#FFF5E0'); g.addColorStop(1, '#FFD9A6');
    ctx.fillStyle = g; ctx.fillText(c, 0, 0);
    ctx.restore();
    cx0 += ws[i] + kern;
  }
  ctx.restore();
}

// The message on tilted sticker blocks, in tall condensed type (the CHECK my FONTS look).
function blocks() {
  block('HE\'S COMING', 800, 840, 84, GOLD, INK, -0.05);
  block('ELECTRONICS', 815, 1000, 84, INK, GOLD, 0.035);
  ctx.save(); ctx.translate(585 * u, 922 * u); ctx.rotate(-0.06);
  ctx.font = `900 ${34 * u}px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.lineWidth = 9 * u; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.strokeText('to help you learn', 0, 0);
  ctx.fillStyle = '#ffffff'; ctx.fillText('to help you learn', 0, 0);
  ctx.restore();
}
function block(t, x, y, px, bg, fg, rot) {
  ctx.save(); ctx.translate(x * u, y * u); ctx.rotate(rot);
  ctx.font = `400 ${px * u}px ${TALL}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(t).width + 44 * u, hh = px * 1.12 * u;
  ctx.fillStyle = 'rgba(70,0,0,0.4)'; ctx.fillRect(-w / 2 + 12 * u, -hh / 2 + 12 * u, w, hh);
  ctx.fillStyle = bg; ctx.fillRect(-w / 2, -hh / 2, w, hh);
  ctx.fillStyle = fg; ctx.fillText(t, 0, 5 * u);
  ctx.restore();
}

/* A spinning-badge stamp: LAUNCHING SOON round the rim, a bolt in the middle. */
function stamp(x, y, r) {
  ctx.save(); ctx.translate(x * u, y * u); ctx.rotate(-0.25);
  ctx.fillStyle = 'rgba(70,0,0,0.4)'; ctx.beginPath(); ctx.arc(8 * u, 10 * u, r * u, 0, TAU); ctx.fill();
  ctx.fillStyle = CYAN; ctx.beginPath(); ctx.arc(0, 0, r * u, 0, TAU); ctx.fill();
  ctx.lineWidth = 5 * u; ctx.strokeStyle = INK; ctx.stroke();
  ctx.setLineDash([6 * u, 6 * u]); ctx.lineWidth = 2.5 * u; ctx.beginPath(); ctx.arc(0, 0, (r - 46) * u, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
  const t = 'LAUNCHING SOON • LAUNCHING SOON • ', px = 27 * u;
  ctx.font = `900 ${px}px ${FONT}`; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const rr = (r - 24) * u, cw = [...t].map(c => ctx.measureText(c).width), k = TAU / cw.reduce((a, b) => a + b, 0);
  let ang = 0;
  [...t].forEach((c, i) => { ctx.save(); ctx.rotate(ang + cw[i] * k / 2); ctx.translate(0, -rr); ctx.fillText(c, 0, 0); ctx.restore(); ang += cw[i] * k; });
  ctx.restore();
  bolt(ctx, x * u, y * u, 92 * u, 0.15);
}

/* Max's icon and the StemGrid name on a white pill. */
function logo(x, y) {
  const px = 50 * u, ph = 86 * u, iw = ph - 16 * u;
  ctx.font = `900 ${px}px ${FONT}`; ctx.letterSpacing = `${-0.035 * px}px`;
  const sw = ctx.measureText('Stem').width, tw = sw + ctx.measureText('Grid').width, pw = iw + tw + 62 * u, x0 = x * u - pw / 2, y0 = y * u - ph / 2;
  ctx.save(); ctx.translate(x * u, y * u); ctx.rotate(-0.02); ctx.translate(-x * u, -y * u);
  ctx.fillStyle = 'rgba(70,0,0,0.4)'; round(x0 + 8 * u, y0 + 9 * u, pw, ph, ph / 2); ctx.fill();
  ctx.fillStyle = '#fff'; round(x0, y0, pw, ph, ph / 2); ctx.fill();
  ctx.lineWidth = 4 * u; ctx.strokeStyle = INK; ctx.stroke();
  if (icon) { ctx.save(); round(x0 + 8 * u, y0 + 8 * u, iw, iw, iw / 2); ctx.clip(); ctx.drawImage(icon, x0 + 8 * u, y0 + 8 * u, iw, iw); ctx.restore(); }
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillStyle = INK; ctx.fillText('Stem', x0 + iw + 24 * u, y * u + 3 * u);
  ctx.fillStyle = ORANGE; ctx.fillText('Grid', x0 + iw + 24 * u + sw, y * u + 3 * u);
  ctx.restore(); ctx.letterSpacing = '0px';
}

/* Small editorial corner text. */
function corner() {
  ctx.font = `900 ${26 * u}px ${FONT}`; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#FFE9C8';
  ctx.textAlign = 'left'; ctx.fillText('stemgrid.in', 440 * u, 1312 * u);
}

/* A camera-catches-the-shine star flare. */
function flare(x, y, r) {
  ctx.save(); ctx.translate(x, y); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.4);
  g.addColorStop(0, 'rgba(255,255,240,0.6)'); g.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 0.4, 0, TAU); ctx.fill();
  for (const [rot, len, wd] of [[0, r, r * 0.03], [Math.PI / 2, r * 0.6, r * 0.03]]) {
    ctx.save(); ctx.rotate(rot - 0.1);
    const lg = ctx.createLinearGradient(-len, 0, len, 0);
    lg.addColorStop(0, 'rgba(255,250,230,0)'); lg.addColorStop(0.5, 'rgba(255,255,250,0.9)'); lg.addColorStop(1, 'rgba(255,250,230,0)');
    ctx.fillStyle = lg; ctx.beginPath(); ctx.ellipse(0, 0, len, wd, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}

function round(x, y, w, h2, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h2, r); }
