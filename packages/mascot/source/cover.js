// The social cover: Max waving from the right, on the icon's orange sunburst over the StemGrid plate's holes,
// and the tagline beside him in the landing page's type (Bricolage Grotesque, heavy, white on dark-brown ink).
// Built by build-logo.mjs into cover.html; make-cover.sh screenshots it.
//   cover.html?w=2256&h=382   LinkedIn company page (1128 × 191, at 2×; the default)
//   cover.html?w=3168&h=792   LinkedIn personal profile (1584 × 396, at 2×)
// LinkedIn covers the bottom left with the page's logo or the profile photo, and phones crop the sides,
// so the words sit in the middle, Max on the right, and only decoration goes bottom left.
// To try another look: &emo=<any emotion or move> (default 'hi', a still wave), &rot= (his turn), &hx= &hy= (the waving hand), &t= (frames run first).
import * as THREE from 'three';
import { EMOTIONS, MOVES, rest } from './emotions.js';
import { studio, silhouette, bolt, sparkle, sticker, TAU } from './art.js';

const q = new URLSearchParams(location.search);
const W = +(q.get('w') ?? 2256), H = +(q.get('h') ?? 382);
const LINES = [[['Learn Electronics', 0]], [['in the most ', 0], ['Fun', 1], [' and ', 0], ['Easiest', 1], [' way', 0]]];
const BRAND = '#FF8303', INK = '#24150C', GOLD = '#FFE14D', FONT = '"Bricolage Grotesque", system-ui, sans-serif';
const wide = W / H > 4.5;                    // the company cover is a thin strip; the profile banner is taller

/* ---------------------------------------------------------------- where things go */
const maxX = W * (wide ? 0.815 : 0.835);      // the middle of Max
const maxTop = H * (wide ? 0.06 : 0.17);      // his raised hand / antennae
const text = wide ? { x0: W * 0.215, x1: W * 0.675, cy: H * 0.5 } : { x0: W * 0.25, x1: W * 0.67, cy: H * 0.47 };

/* ---------------------------------------------------------------- Max, waving towards the words */
// his poses, without their floating effects (they'd pick up the sticker outline and float about)
const EMO = q.get('emo') ?? 'hi';
// 'hi': a still wave, his right hand up beside his head (open, fingers up) and the head tipped towards it
const HX = +(q.get('hx') ?? 1.4), HY = +(q.get('hy') ?? 1.1);
EMOTIONS.push({ id: 'hi', face: { eyes: 'round', mouth: 'smile' }, fx: [],
  pose: () => ({ ...rest(), rz: 0.03, t: [0, 0, 0.08], h: [0, -0.05, 0.1], rh: [HX, HY, 0.42], re: [1, -1.2, 0], lh: [-0.6, 0.1, 0.12] }) });
if (EMO !== 'hi') EMOTIONS.push({ ...(EMOTIONS.find(e => e.id === EMO) ?? MOVES.find(e => e.id === EMO)), id: 'cover', fx: [], props: [] });
const { gl, scene, camera, mascot } = studio(16, 16, EMO === 'hi' ? 'hi' : 'cover');
mascot.object.rotation.y = +(q.get('rot') ?? -0.25);
for (let i = 0; i < +(q.get('t') ?? 100); i++) mascot.update(1 / 60, camera);   // into the wave, hand up
const parts = silhouette(mascot.object);
// frame him from his top down to his middle: that part fills the cover's height, the rest runs off the bottom
const ys = parts.map(p => p.y), yTop = Math.max(...ys), yLow = Math.min(...ys), waist = yLow + (yTop - yLow) * (wide ? 0.42 : 0.36);
const upper = parts.filter(p => p.y >= waist);
const box = new THREE.Box3().setFromPoints(upper), look = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), tilt = 0.06;
let dist = Math.max(size.x, size.y) / 2 / tanH / 0.8;
camera.position.set(look.x, look.y + dist * tilt, look.z + dist); camera.lookAt(look); camera.updateMatrixWorld(true);
mascot.update(1 / 60, camera); mascot.object.updateMatrixWorld(true);
// where his top, waist and sides land in the square render (NDC), so it can be scaled and placed on the cover
let nx0 = Infinity, nx1 = -Infinity, nTop = -Infinity;
for (const p of upper) { const n = p.clone().project(camera); nx0 = Math.min(nx0, n.x); nx1 = Math.max(nx1, n.x); nTop = Math.max(nTop, n.y); }
const nWaist = new THREE.Vector3(look.x, waist, look.z).project(camera).y;
const F = Math.round((H - maxTop) / ((nTop - nWaist) / 2));          // the render's side, in cover pixels
gl.setSize(F, F, false); camera.aspect = 1; camera.updateProjectionMatrix();
gl.compile(scene, camera); gl.render(scene, camera);
const mx = maxX - ((nx0 + nx1) / 2 + 1) / 2 * F, my = maxTop - (1 - nTop) / 2 * F;

/* ---------------------------------------------------------------- the cover */
const out = document.createElement('canvas'); out.width = W; out.height = H;
const ctx = out.getContext('2d');
const gy = maxTop + H * 0.32;                                       // the glow sits behind his head

background();
sticker(ctx, gl.domElement, H * (wide ? 0.026 : 0.018), H * 0.05, mx, my);
await document.fonts.load(`800 100px ${FONT}`);
tagline();
document.body.appendChild(out);
document.title = 'ready';

function background() {
  let g = ctx.createRadialGradient(maxX, gy, 0, maxX, gy, W * 0.75);
  g.addColorStop(0, '#ffd45a'); g.addColorStop(0.12, '#ffa21f'); g.addColorStop(0.4, BRAND); g.addColorStop(1, '#e8571a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // the plate's holes, fading in towards the left, like the landing page
  const step = H * (wide ? 0.105 : 0.07), r = step * 0.12;
  for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) {
    const fade = Math.max(0, 1 - x / (W * 0.95));
    if (fade <= 0) continue;
    ctx.fillStyle = `rgba(255,221,184,${0.34 * fade})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
  // rays from behind Max
  ctx.save(); ctx.translate(maxX, gy); ctx.rotate(-0.1);
  const R = W * 1.1, n = 18;
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU, w = (i % 2 ? 0.05 : 0.09) * TAU / 2;
    const rg = ctx.createRadialGradient(0, 0, H * 0.1, 0, 0, W * 0.7);
    rg.addColorStop(0, 'rgba(255,246,200,0.5)'); rg.addColorStop(0.4, 'rgba(255,236,170,0.16)'); rg.addColorStop(1, 'rgba(255,230,160,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, a - w, a + w); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // a little shade along the bottom and the far left, so the middle glows
  g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0.55, 'rgba(150,40,0,0)'); g.addColorStop(1, 'rgba(150,40,0,0.22)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createLinearGradient(0, 0, W * 0.25, 0); g.addColorStop(0, 'rgba(150,40,0,0.18)'); g.addColorStop(1, 'rgba(150,40,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // electricity round Max, and a few sparks on the left (where the logo may cover them)
  const u = H;
  if (wide) {
    bolt(ctx, W * 0.705, u * 0.26, u * 0.2, -0.35); bolt(ctx, W * 0.955, u * 0.3, u * 0.22, 0.38); bolt(ctx, W * 0.07, u * 0.3, u * 0.2, 0.3);
    sparkle(ctx, W * 0.7, u * 0.74, u * 0.05); sparkle(ctx, W * 0.93, u * 0.1, u * 0.045); sparkle(ctx, W * 0.975, u * 0.72, u * 0.035);
    sparkle(ctx, W * 0.14, u * 0.15, u * 0.04); sparkle(ctx, W * 0.035, u * 0.7, u * 0.03); sparkle(ctx, W * 0.17, u * 0.82, u * 0.025);
  } else {
    bolt(ctx, W * 0.715, u * 0.24, u * 0.12, -0.35); bolt(ctx, W * 0.94, u * 0.26, u * 0.14, 0.38); bolt(ctx, W * 0.08, u * 0.25, u * 0.12, 0.3);
    sparkle(ctx, W * 0.7, u * 0.7, u * 0.03); sparkle(ctx, W * 0.9, u * 0.08, u * 0.03); sparkle(ctx, W * 0.97, u * 0.66, u * 0.022);
    sparkle(ctx, W * 0.17, u * 0.12, u * 0.026); sparkle(ctx, W * 0.04, u * 0.6, u * 0.02);
  }
}

// two lines, the first bigger; white with a thick ink outline and a hard ink shadow, "Fun" and "Easiest" in gold
function tagline() {
  const scale = [1, 0.6], gap = 0.04, boxW = text.x1 - text.x0;
  ctx.fontKerning = 'normal'; ctx.textBaseline = 'alphabetic';
  try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const widthAt = (line, px) => { ctx.font = `800 ${px}px ${FONT}`; return line.reduce((s, [t]) => s + ctx.measureText(t).width, 0); };
  // the biggest size where both lines fit across the box and both lines fit the height
  let A = H;
  for (let i = 0; i < 2; i++) A = Math.min(A, boxW / (widthAt(LINES[i], 100) / 100) / scale[i]);
  A = Math.min(A, H * (wide ? 0.72 : 0.5) / (scale[0] + scale[1] + gap) / 0.92);
  const sizes = scale.map(s => A * s), heights = sizes.map(s => s * 0.92);
  const total = heights[0] + heights[1] + A * gap;
  let base = text.cy - total / 2;
  const cx = (text.x0 + text.x1) / 2;
  LINES.forEach((line, i) => {
    const px = sizes[i]; base += heights[i];
    let x = cx - widthAt(line, px) / 2;
    const words = line.map(([t, hi]) => { const w = ctx.measureText(t).width, at = x; x += w; return { t, hi, at }; });
    const lw = px * 0.16, drop = px * 0.075;
    ctx.lineJoin = 'round'; ctx.miterLimit = 2;
    for (const { t, at } of words) { ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.strokeText(t, at, base + drop); ctx.fillText(t, at, base + drop); }
    for (const { t, at } of words) { ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.strokeText(t, at, base); }
    for (const { t, hi, at } of words) { ctx.fillStyle = hi ? GOLD : '#ffffff'; ctx.fillText(t, at, base); }
    base += A * gap;
  });
}
