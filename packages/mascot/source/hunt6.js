// The sixth (closing) Product Hunt image (landscape, 1270 × 760): the brand tagline and Max, both centred, on the
// brand's own look (the LinkedIn cover and the posters): the orange sunburst, the plate's holes, bolts and sparkles.
//   logo pill, top centre
//   "Learn Electronics" / "in the most Fun and Easiest way!" (Fun, Easiest in gold), centred
//   Max, big, in the middle below it, cheering with both arms up, on the burst of light
// Built by build-logo.mjs into hunt6.html; screenshot with make-poster.sh:
//   PAGE=hunt6 SIZE=1270x760 OUT=~/Documents/Socials/ProductHunt NAME=… ./make-poster.sh
// Tuning: &mh= &my= (Max's height, where his feet are), &hpx= (headline size), &hy= (its first baseline)
import { EMOTIONS, rest } from './emotions.js';
import { studio, sparkle, sticker, bolt, TAU } from './art.js';
import { canvas, trim, glCopy } from './hunt-kit.js';

const q = new URLSearchParams(location.search);
const n = (k, d) => +(q.get(k) ?? d);
const W = n('w', 2540), H = n('h', 1520), u = W / 1270, S = v => v * u;
const BRAND = '#FF8303', BROWN = '#24150C', YELLOW = '#FFE14D';
const DISPLAY = '"Bricolage Grotesque", system-ui, sans-serif';
const CX = 635;

const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const logoImg = await load('../../logos/max-sun-512.png');
await document.fonts.load(`800 100px ${DISPLAY}`);

/* ------------------------------------------------------------------ Max: cheering, both arms up and out */
EMOTIONS.push({ id: 'hunt6', face: { eyes: 'arc', mouth: 'laugh' }, fx: [],
  pose: () => ({ ...rest(), sq: 0.02, t: [0, 0, 0], h: [-0.08, 0, n('tilt', 0.06)],
    lh: [-0.92, 0.72, 0.36], rh: [0.92, 0.72, 0.36], le: [-1, -0.9, 0.1], re: [1, -0.9, 0.1],
    lf: [-0.3, 0, 0.04], rf: [0.3, 0, 0.04], lfr: [0, -0.25, 0], rfr: [0, 0.25, 0] }) });

function renderMax(px) {
  const { gl, scene, camera, mascot } = studio(px, px, 'hunt6');
  for (let i = 0; i < 100; i++) mascot.update(1 / 60, camera);
  camera.fov = 24; camera.aspect = 1; camera.updateProjectionMatrix();
  camera.position.set(0, 0.7, 10.5); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(true);
  mascot.update(1 / 60, camera);
  gl.compile(scene, camera); gl.render(scene, camera);
  return trim(glCopy(gl));
}

/* ------------------------------------------------------------------ the poster */
const out = canvas(W, H), ctx = out.getContext('2d');
const LAYER = q.get('layer'); if (LAYER === 'hook') ctx.clearRect(0, 0, W, H); else background();
if (LAYER === 'world') { document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
if (LAYER === 'hook') { tagline(); document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
logo(CX, 50);
const below = tagline();

const m = renderMax(Math.round(S(1100)));
const feet = S(n('my', 742)), MH = Math.min(S(n('mh', 470)), feet - S(below + 10));
const mc = canvas(Math.round(m.width * MH / m.height), Math.round(MH));
mc.getContext('2d').drawImage(m, 0, 0, mc.width, mc.height);
// a warm pool of light at his feet
let g = ctx.createRadialGradient(S(CX), feet, 0, S(CX), feet, S(200));
g.addColorStop(0, 'rgba(255,240,180,0.8)'); g.addColorStop(1, 'rgba(255,240,180,0)');
ctx.save(); ctx.translate(0, feet); ctx.scale(1, 0.18); ctx.translate(0, -feet); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * 3); ctx.restore();
sticker(ctx, mc, S(6), S(26), S(CX) - mc.width / 2, feet - mc.height);

document.body.appendChild(out);
document.title = 'ready';

/* ------------------------------------------------------------------ the brand's sunburst, centred on Max */
function background() {
  const gx = S(CX), gy = S(500);
  let g = ctx.createRadialGradient(gx, gy, 0, gx, gy, W * 0.72);
  g.addColorStop(0, '#ffd45a'); g.addColorStop(0.14, '#ffa21f'); g.addColorStop(0.45, BRAND); g.addColorStop(1, '#e8571a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // the plate's holes, fading towards the centre
  const step = S(30), r = step * 0.12;
  for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) {
    const fade = Math.min(1, Math.abs(x - gx) / (W * 0.5)) * 0.8 + 0.2;
    ctx.fillStyle = `rgba(255,221,184,${0.34 * fade})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
  // rays from behind Max
  ctx.save(); ctx.translate(gx, gy); ctx.rotate(-0.08);
  for (let i = 0; i < 20; i++) {
    const a = i / 20 * TAU, w = (i % 2 ? 0.05 : 0.09) * TAU / 2;
    const rg = ctx.createRadialGradient(0, 0, S(60), 0, 0, W * 0.6);
    rg.addColorStop(0, 'rgba(255,246,200,0.55)'); rg.addColorStop(0.4, 'rgba(255,236,170,0.16)'); rg.addColorStop(1, 'rgba(255,230,160,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, W, a - w, a + w); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // shade at the bottom and the sides, so the middle glows
  g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0.6, 'rgba(150,40,0,0)'); g.addColorStop(1, 'rgba(150,40,0,0.24)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(150,40,0,0.2)'); g.addColorStop(0.25, 'rgba(150,40,0,0)'); g.addColorStop(0.75, 'rgba(150,40,0,0)'); g.addColorStop(1, 'rgba(150,40,0,0.2)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // electricity and sparkles, balanced either side of Max
  bolt(ctx, S(400), S(400), S(80), -0.35); bolt(ctx, S(870), S(390), S(86), 0.38);
  bolt(ctx, S(110), S(600), S(70), 0.3); bolt(ctx, S(1160), S(610), S(72), -0.3);
  for (const [x, y, r] of [[300, 520, 18], [975, 520, 17], [150, 120, 14], [1120, 130, 15], [470, 690, 12], [800, 690, 12], [60, 360, 11], [1215, 370, 11]]) sparkle(ctx, S(x), S(y), S(r));
}

/* ------------------------------------------------------------------ the logo, a white pill, top centre */
function logo(cx, y) {
  const ph = S(56), iw = ph - S(12), fpx = S(27);
  ctx.save(); ctx.font = `800 ${fpx}px ${DISPLAY}`; try { ctx.fontStretch = 'semi-condensed'; } catch {}
  ctx.letterSpacing = `${-0.02 * fpx}px`;
  const sw = ctx.measureText('Stem').width, tw = sw + ctx.measureText('Grid').width, pw = iw + tw + S(38), x0 = S(cx) - pw / 2, y0 = S(y) - ph / 2;
  ctx.fillStyle = 'rgba(150,40,0,0.35)'; ctx.beginPath(); ctx.roundRect(x0 + S(4), y0 + S(5), pw, ph, ph / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x0, y0, pw, ph, ph / 2); ctx.fill();
  if (logoImg) { ctx.save(); ctx.beginPath(); ctx.arc(x0 + S(6) + iw / 2, S(y), iw / 2, 0, TAU); ctx.clip(); ctx.drawImage(logoImg, x0 + S(6), S(y) - iw / 2, iw, iw); ctx.restore(); }
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillStyle = BROWN; ctx.fillText('Stem', x0 + iw + S(16), S(y) + S(1));
  ctx.fillStyle = BRAND; ctx.fillText('Grid', x0 + iw + S(16) + sw, S(y) + S(1));
  ctx.restore();
}

/* ------------------------------------------------------------------ the tagline, centred; returns where it ends */
function tagline() {
  const LINES = [{ k: 1, words: [['Learn Electronics', 0]] }, { k: 0.6, words: [['in the most ', 0], ['Fun', 1], [' and ', 0], ['Easiest', 1], [' way!', 0]] }];
  ctx.save(); ctx.fontKerning = 'normal'; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const PX = S(n('hpx', 96));
  let base = S(n('hy', 172));
  for (const { k, words } of LINES) {
    const px = PX * k, lw = px * 0.16, drop = px * 0.075;
    ctx.font = `800 ${px}px ${DISPLAY}`;
    const total = words.reduce((s, [t]) => s + ctx.measureText(t).width, 0);
    let x = S(CX) - total / 2;
    const placed = words.map(([t, hi]) => { const at = x; x += ctx.measureText(t).width; return { t, hi, at }; });
    for (const { t, at } of placed) { ctx.fillStyle = BROWN; ctx.strokeStyle = BROWN; ctx.lineWidth = lw; ctx.strokeText(t, at, base + drop); ctx.fillText(t, at, base + drop); }
    for (const { t, at } of placed) { ctx.strokeStyle = BROWN; ctx.lineWidth = lw; ctx.strokeText(t, at, base); }
    for (const { t, hi, at } of placed) { ctx.fillStyle = hi ? YELLOW : '#ffffff'; ctx.fillText(t, at, base); }
    base += PX * 0.74;
  }
  ctx.restore();
  return (base - PX * 0.74) / u + 20;
}
