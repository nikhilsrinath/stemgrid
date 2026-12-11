// The site's share picture (1200 × 630): what Google, WhatsApp, LinkedIn and X show for a stemgrid.in link.
// The brand's own look (the LinkedIn cover, the Product Hunt images): the orange sunburst, the plate's holes, bolts, sparkles.
//   Max on the left, big, in his shades, one hand on his hip, pointing at the headline
//   on the right: the logo pill, "Learn Electronics" / "in the most Fun and Easiest way!", then stemgrid.in
// Built by build-logo.mjs into share.html; render it with:
//   PAGE=share SIZE=1200x630 OUT=../../apps/stemgrid/public NAME=og ./make-poster.sh   (then convert to og.jpg)
// Tuning: &mh= &mx= &my= (Max's height, centre, feet), &hpx= (headline size), &tx= (text column centre)
import { EMOTIONS, rest } from './emotions.js';
import { studio, sparkle, sticker, bolt, TAU } from './art.js';
import { canvas, trim, glCopy } from './hunt-kit.js';

const q = new URLSearchParams(location.search);
const n = (k, d) => +(q.get(k) ?? d);
const W = n('w', 2400), H = n('h', 1260), u = W / 1200, S = v => v * u;
const BRAND = '#FF8303', BROWN = '#24150C', YELLOW = '#FFE14D';
const DISPLAY = '"Bricolage Grotesque", system-ui, sans-serif';
const MX = n('mx', 320), TX = n('tx', 815);

const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const logoImg = await load('../../logos/max-sun-512.png');
await document.fonts.load(`800 100px ${DISPLAY}`);

/* ------------------------------------------------------------------ Max: shades on, hand on hip, pointing at the words */
EMOTIONS.push({ id: 'share', face: { eyes: 'none', mouth: 'smile' }, props: ['glasses'], fx: [],
  pose: () => ({ ...rest(), ry: n('mry', 0.2), rz: n('lean', -0.03), sq: 0.01, t: [-0.04, 0.08, -0.03], h: [-0.05, n('hy', 0.12), n('tilt', -0.08)],
    rh: [n('rhx', 0.8), n('rhy', 0.62), n('rhz', 0.6)], re: [0.6, -1, 0], point: 1,
    lh: [n('lhx', -0.6), n('lhy', -0.1), n('lhz', 0.16)], le: [-1, 0.4, -0.3],
    lf: [-0.27, 0.12, 0.06], rf: [0.3, 0.12, 0.1], lfr: [0, -0.3, 0], rfr: [-0.1, 0.35, 0] }) });

function renderMax(px) {
  const { gl, scene, camera, mascot } = studio(px, px, 'share');
  for (let i = 0; i < 100; i++) mascot.update(1 / 60, camera);
  camera.fov = 24; camera.aspect = 1; camera.updateProjectionMatrix();
  camera.position.set(0, 0.5, 10); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(true);
  mascot.update(1 / 60, camera);
  gl.compile(scene, camera); gl.render(scene, camera);
  return trim(glCopy(gl));
}

/* ------------------------------------------------------------------ the picture */
const out = canvas(W, H), ctx = out.getContext('2d');
background();

const m = renderMax(Math.round(S(1100)));
const feet = S(n('my', 582)), MH = S(n('mh', 480));
const mc = canvas(Math.round(m.width * MH / m.height), Math.round(MH));
mc.getContext('2d').drawImage(m, 0, 0, mc.width, mc.height);
// a warm pool of light at his feet
const g = ctx.createRadialGradient(S(MX), feet, 0, S(MX), feet, S(210));
g.addColorStop(0, 'rgba(255,240,180,0.85)'); g.addColorStop(1, 'rgba(255,240,180,0)');
ctx.save(); ctx.translate(0, feet); ctx.scale(1, 0.18); ctx.translate(0, -feet); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * 3); ctx.restore();
sticker(ctx, mc, S(6), S(24), S(MX) - mc.width / 2, feet - mc.height);

logo(TX, 96);
const below = tagline(n('hy', 268));
site(TX, Math.max(below + 44, n('sy', 520)));

document.body.appendChild(out);
document.title = 'ready';

/* ------------------------------------------------------------------ the brand's sunburst, centred behind Max */
function background() {
  const gx = S(MX), gy = S(330);
  let g = ctx.createRadialGradient(gx, gy, 0, gx, gy, W * 0.8);
  g.addColorStop(0, '#ffd45a'); g.addColorStop(0.14, '#ffa21f'); g.addColorStop(0.45, BRAND); g.addColorStop(1, '#e8571a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // the plate's holes, fading in near Max
  const step = S(30), r = step * 0.12;
  for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) {
    const fade = Math.min(1, Math.hypot(x - gx, y - gy) / (W * 0.45)) * 0.8 + 0.2;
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
  // shade at the bottom and the edges
  g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0.6, 'rgba(150,40,0,0)'); g.addColorStop(1, 'rgba(150,40,0,0.26)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(150,40,0,0.16)'); g.addColorStop(0.2, 'rgba(150,40,0,0)'); g.addColorStop(0.8, 'rgba(150,40,0,0)'); g.addColorStop(1, 'rgba(150,40,0,0.2)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // electricity and sparkles round Max and in the text's margins
  bolt(ctx, S(95), S(170), S(66), 0.3); bolt(ctx, S(1130), S(545), S(64), -0.3); bolt(ctx, S(540), S(110), S(52), -0.4);
  for (const [x, y, r] of [[80, 470, 16], [560, 470, 14], [1150, 70, 15], [470, 300, 11], [40, 300, 10], [1165, 330, 11], [215, 70, 12]]) sparkle(ctx, S(x), S(y), S(r));
}

/* ------------------------------------------------------------------ the logo, a white pill */
function logo(cx, y) {
  const ph = S(62), iw = ph - S(12), fpx = S(30);
  ctx.save(); ctx.font = `800 ${fpx}px ${DISPLAY}`; try { ctx.fontStretch = 'semi-condensed'; } catch {}
  ctx.letterSpacing = `${-0.02 * fpx}px`;
  const sw = ctx.measureText('Stem').width, tw = sw + ctx.measureText('Grid').width, pw = iw + tw + S(40), x0 = S(cx) - pw / 2, y0 = S(y) - ph / 2;
  ctx.fillStyle = 'rgba(150,40,0,0.35)'; ctx.beginPath(); ctx.roundRect(x0 + S(4), y0 + S(5), pw, ph, ph / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x0, y0, pw, ph, ph / 2); ctx.fill();
  if (logoImg) { ctx.save(); ctx.beginPath(); ctx.arc(x0 + S(6) + iw / 2, S(y), iw / 2, 0, TAU); ctx.clip(); ctx.drawImage(logoImg, x0 + S(6), S(y) - iw / 2, iw, iw); ctx.restore(); }
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillStyle = BROWN; ctx.fillText('Stem', x0 + iw + S(16), S(y) + S(1));
  ctx.fillStyle = BRAND; ctx.fillText('Grid', x0 + iw + S(16) + sw, S(y) + S(1));
  ctx.restore();
}

/* ------------------------------------------------------------------ the tagline, centred on the text column; returns where it ends */
function tagline(top) {
  const LINES = [
    { k: 1, words: [['Learn', 0]] },
    { k: 1, words: [['Electronics', 0]] },
    { k: 0.5, gap: 0.82, words: [['in the most ', 0], ['Fun', 1], [' and', 0]] },
    { k: 0.5, gap: 0.56, words: [['Easiest', 1], [' way!', 0]] },
  ];
  ctx.save(); ctx.fontKerning = 'normal'; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const PX = S(n('hpx', 112));
  let base = S(top), last = base;
  LINES.forEach(({ k, gap, words }, i) => {
    if (i) base += PX * (gap ?? 0.86);
    const px = PX * k, lw = px * 0.16, drop = px * 0.075;
    ctx.font = `800 ${px}px ${DISPLAY}`;
    const total = words.reduce((s, [t]) => s + ctx.measureText(t).width, 0);
    let x = S(TX) - total / 2;
    const placed = words.map(([t, hi]) => { const at = x; x += ctx.measureText(t).width; return { t, hi, at }; });
    for (const { t, at } of placed) { ctx.fillStyle = BROWN; ctx.strokeStyle = BROWN; ctx.lineWidth = lw; ctx.strokeText(t, at, base + drop); ctx.fillText(t, at, base + drop); }
    for (const { t, at } of placed) { ctx.strokeStyle = BROWN; ctx.lineWidth = lw; ctx.strokeText(t, at, base); }
    for (const { t, hi, at } of placed) { ctx.fillStyle = hi ? YELLOW : '#ffffff'; ctx.fillText(t, at, base); }
    last = base;
  });
  ctx.restore();
  return last / u;
}

/* ------------------------------------------------------------------ the address, in a dark pill */
function site(cx, y) {
  const fpx = S(28), ph = S(54);
  ctx.save(); ctx.font = `800 ${fpx}px ${DISPLAY}`; try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const tw = ctx.measureText('stemgrid.in').width, pw = tw + S(52), x0 = S(cx) - pw / 2, y0 = S(y) - ph / 2;
  ctx.fillStyle = 'rgba(150,40,0,0.3)'; ctx.beginPath(); ctx.roundRect(x0 + S(3), y0 + S(4), pw, ph, ph / 2); ctx.fill();
  ctx.fillStyle = BROWN; ctx.beginPath(); ctx.roundRect(x0, y0, pw, ph, ph / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText('stemgrid.in', S(cx), S(y) + S(1));
  ctx.restore();
}
