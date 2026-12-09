// The second Product Hunt image (landscape, 1270 × 760): how a lesson feels. Max on the left in his shades, arms
// crossed, cool; a 3D phone in the middle showing a real lesson step answered right (the app's own "Awesome!" verdict,
// from /dev/lesson/battery-safety?at=4), a "+1 XP" badge popping off it; the hook on the right. Hot orange "energy"
// world (the LinkedIn cover's look): rays from behind the phone, halftone, glowing circuit traces, bolts.
// Built by build-logo.mjs into hunt2.html; screenshot with make-poster.sh:
//   PAGE=hunt2 SIZE=1270x760 OUT=~/Documents/Socials/ProductHunt NAME=… ./make-poster.sh '&screen=<file url of a 1170 × 2391 phone screenshot>'
// Tuning: &pry= &prx= &prz= (phone turn), &mry= (Max's turn), &hy= (head turn), &mx= &my= &mh= (Max's box)
import * as THREE from 'three';
import { EMOTIONS, rest } from './emotions.js';
import { studio, sparkle, bolt, sticker, TAU } from './art.js';
import { canvas, trim, glCopy, renderPhone } from './hunt-kit.js';

const q = new URLSearchParams(location.search);
const n = (k, d) => +(q.get(k) ?? d);
const W = n('w', 2540), H = n('h', 1520), u = W / 1270, S = v => v * u;
const BROWN = '#24150C', YELLOW = '#FFE14D', ORANGE = '#FF8303', CREAM = '#FFF1DC', GREEN = '#22B04B', GREEN_DK = '#157A32';
const DISPLAY = '"Bricolage Grotesque", system-ui, sans-serif', BODY = '"Plus Jakarta Sans", system-ui, sans-serif';

const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const [shot, logoImg] = await Promise.all([load(q.get('screen') || 'screen.png'), load('../../logos/max-sun-512.png')]);
await Promise.all([`800 100px ${DISPLAY}`, `800 100px ${BODY}`, `700 100px ${BODY}`, `600 100px ${BODY}`].map(f => document.fonts.load(f)));

/* ------------------------------------------------------------------ Max: winking, one finger up, leaning in */
EMOTIONS.push({ id: 'hunt2', face: { eyes: 'none', mouth: 'smile' }, props: ['glasses'], fx: [],
  pose: () => ({ ...rest(), ry: n('mry', -0.28), rz: n('lean', 0.03), sq: 0.01, t: [-0.06, n('ty', -0.12), 0.03], h: [-0.04, n('hy', 0.26), n('tilt', 0.1)],
    lh: [0.2, 0.3, 0.46], rh: [-0.22, 0.36, 0.56], le: [-1, -1.1, 0.6], re: [1, -1.1, 0.7],
    lf: [-0.28, 0.12, 0.09], rf: [0.3, 0.12, 0.09], rfr: [-0.2, 0.3, 0] }) });

function renderMax(px) {
  const { gl, scene, camera, mascot } = studio(px, px, 'hunt2');
  for (let i = 0; i < 100; i++) mascot.update(1 / 60, camera);
  camera.fov = 24; camera.aspect = 1; camera.updateProjectionMatrix();
  camera.position.set(0, 0.3, 9.5); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(true);
  mascot.update(1 / 60, camera);
  gl.compile(scene, camera); gl.render(scene, camera);
  return trim(glCopy(gl));
}
const scaled = (src, h) => { const c = canvas(Math.round(src.width * h / src.height), Math.round(h)); c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); return c; };

/* ------------------------------------------------------------------ the poster */
const out = canvas(W, H), ctx = out.getContext('2d');
const TX = 742;                                               // the text column's left edge

const LAYER = q.get('layer'); if (LAYER === 'hook' || LAYER === 'xp') ctx.clearRect(0, 0, W, H); else energy();
if (LAYER === 'world') { document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
if (LAYER === 'hook') { hook(); document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
if (LAYER === 'xp') { xpBadge(560, 330); document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
const phone = renderPhone({ shot, px: Math.round(S(900)), rot: [n('prx', 0.04), n('pry', -0.34), n('prz', 0.045)], font: BODY });
const maxC = renderMax(Math.round(S(1000)));

// the phone, centred at x 510
const PH = S(668), PW = PH * phone.width / phone.height, PX = S(n('px', 512)) - PW / 2, PY = S(384) - PH / 2;
ctx.save(); ctx.shadowColor = 'rgba(80,8,0,0.5)'; ctx.shadowBlur = S(60); ctx.shadowOffsetX = S(18); ctx.shadowOffsetY = S(34);
ctx.drawImage(phone, PX, PY, PW, PH); ctx.restore();
ctx.drawImage(phone, PX, PY, PW, PH);
xpBadge(n('xbx', 560), n('xby', 330));

// Max, left, in front of the phone's edge, with the brand's white sticker outline
const MH = n('mh', 415), mc = scaled(maxC, S(MH)), mx = S(n('mx', 212)) - mc.width / 2, my = S(n('my', 735)) - mc.height;
glowUnder(n('mx', 212), n('my', 735));
sticker(ctx, mc, S(7), S(28), mx, my);
bubble('Psst… I’ll show you first!', n('bx', 200), n('by', 236));

hook();
document.body.appendChild(out);
document.title = 'ready';

/* ------------------------------------------------------------------ background: hot orange, full of electricity */
function energy() {
  const gx = S(512), gy = S(360);
  let g = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.hypot(W, H) * 0.62);
  g.addColorStop(0, '#FFB238'); g.addColorStop(0.28, '#FF7A12'); g.addColorStop(0.62, '#E8400C'); g.addColorStop(1, '#A8160A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // light rays bursting out from behind the phone
  ctx.save(); ctx.translate(gx, gy);
  for (let i = 0; i < 36; i++) {
    const a = i / 36 * TAU + 0.04, w = (i % 3 ? 0.011 : 0.026) * TAU;
    const rg = ctx.createRadialGradient(0, 0, S(120), 0, 0, S(900));
    rg.addColorStop(0, 'rgba(255,232,170,0.3)'); rg.addColorStop(1, 'rgba(255,232,170,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, S(1100), a - w, a + w); ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // the grid: faint cream dots, stronger towards the edges
  for (let y = S(20); y < H; y += S(28)) for (let x = S(20); x < W; x += S(28)) {
    const d = Math.min(1, Math.hypot(x - gx, y - gy) / S(760));
    ctx.fillStyle = `rgba(255,226,180,${0.06 + 0.2 * d})`; ctx.beginPath(); ctx.arc(x, y, S(1.8), 0, TAU); ctx.fill();
  }

  // halftone in the corners
  halftone(1270, 0, 380, 'rgba(255,205,130,0.22)');
  halftone(0, 760, 360, 'rgba(110,0,0,0.22)');
  halftone(1270, 760, 420, 'rgba(110,0,0,0.2)');

  // circuit traces with solder pads, live: a soft glow with a bright core
  const traces = [
    [[0, 150], [70, 150], [120, 200], [120, 260]], [[0, 205], [40, 205], [75, 240]],
    [[1270, 40], [1180, 40], [1140, 80], [1060, 80]], [[1270, 96], [1215, 96], [1190, 121]],
    [[640, 760], [640, 720], [690, 670]], [[1270, 520], [1240, 520], [1210, 490], [1210, 450]],
    [[300, 0], [300, 40], [345, 85]],
  ];
  ctx.save(); ctx.lineCap = ctx.lineJoin = 'round';
  for (const t of traces) {
    const path = () => { ctx.beginPath(); t.forEach(([x, y], i) => (i ? ctx.lineTo(S(x), S(y)) : ctx.moveTo(S(x), S(y)))); };
    ctx.shadowColor = 'rgba(255,220,120,0.9)'; ctx.shadowBlur = S(10);
    ctx.strokeStyle = 'rgba(255,214,140,0.45)'; ctx.lineWidth = S(5); path(); ctx.stroke();
    ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,245,210,0.5)'; ctx.lineWidth = S(1.6); path(); ctx.stroke();
    const [ex, ey] = t[t.length - 1];
    ctx.fillStyle = 'rgba(255,224,160,0.7)'; ctx.beginPath(); ctx.arc(S(ex), S(ey), S(10), 0, TAU); ctx.fill();
    ctx.fillStyle = '#E8400F'; ctx.beginPath(); ctx.arc(S(ex), S(ey), S(4.5), 0, TAU); ctx.fill();
  }
  ctx.restore();

  // bolts and sparkles
  bolt(ctx, S(1200), S(330), S(64), 0.35);
  bolt(ctx, S(60), S(470), S(48), -0.3);
  bolt(ctx, S(700), S(80), S(42), 0.2);
  for (const [x, y, r] of [[1236, 220, 13], [690, 330, 10], [36, 360, 11], [1010, 730, 12], [420, 40, 10], [1160, 610, 9]]) sparkle(ctx, S(x), S(y), S(r));
}

function halftone(ox, oy, R, col) {
  const step = S(20); ctx.fillStyle = col;
  for (let y = S(oy - R); y < S(oy + R); y += step) for (let x = S(ox - R); x < S(ox + R); x += step) {
    const d = Math.hypot(x - S(ox), y - S(oy)) / S(R); if (d >= 1) continue;
    ctx.beginPath(); ctx.arc(x, y, step * 0.42 * (1 - d), 0, TAU); ctx.fill();
  }
}

function glowUnder(x, y) {
  ctx.save(); ctx.translate(S(x), S(y) - S(4)); ctx.scale(1, 0.22);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, S(150)); g.addColorStop(0, 'rgba(90,10,0,0.5)'); g.addColorStop(1, 'rgba(90,10,0,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, S(150), 0, TAU); ctx.fill(); ctx.restore();
}

/* ------------------------------------------------------------------ the "+1 XP" badge, popping off the phone */
function xpBadge(x, y) {
  ctx.save(); ctx.translate(S(x), S(y)); ctx.rotate(-0.08);
  ctx.font = `800 ${S(26)}px ${BODY}`;
  const label = '+1 XP', tw = ctx.measureText(label).width, r = S(26), w = tw + r * 2 + S(36), h = S(62);
  // hard brown drop + white sticker rim, like the headline
  ctx.fillStyle = BROWN; ctx.beginPath(); ctx.roundRect(-S(4), -h / 2 + S(7), w + S(8), h + S(8), h / 2 + S(4)); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-S(4), -h / 2 - S(4), w + S(8), h + S(8), h / 2 + S(4)); ctx.fill();
  const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#34C759'); g.addColorStop(1, GREEN);
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, -h / 2, w, h, h / 2); ctx.fill();
  // the tick in a white circle
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(S(8) + r, 0, r - S(2), 0, TAU); ctx.fill();
  ctx.strokeStyle = GREEN; ctx.lineWidth = S(5); ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(S(8) + r - S(11), S(1)); ctx.lineTo(S(8) + r - S(3), S(9)); ctx.lineTo(S(8) + r + S(11), -S(8)); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(label, S(8) + r * 2 + S(14), S(1));
  ctx.restore();
  sparkle(ctx, S(x + 150), S(y - 40), S(12)); sparkle(ctx, S(x + 8), S(y - 46), S(8));
}

/* ------------------------------------------------------------------ Max's speech bubble */
function bubble(text, x, y) {
  ctx.save(); ctx.font = `800 ${S(22)}px ${BODY}`;
  const w = ctx.measureText(text).width + S(44), h = S(54), x0 = S(x) - w / 2, y0 = S(y) - h / 2;
  ctx.fillStyle = BROWN; ctx.beginPath(); ctx.roundRect(x0 + S(5), y0 + S(6), w, h, h / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, h / 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(S(x) - S(24), y0 + h - S(2)); ctx.lineTo(S(x) - S(34), y0 + h + S(22)); ctx.lineTo(S(x) - S(2), y0 + h - S(2)); ctx.fill();
  ctx.fillStyle = BROWN; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, S(x), S(y) + S(1));
  ctx.restore();
}

/* ------------------------------------------------------------------ the hook, right */
function hook() {
  logo(TX, 86);

  const LINES = [[['Tiny lessons.', 0]], [['Big ', 0], ['aha!', 1]]];
  ctx.save(); ctx.fontKerning = 'normal'; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const widthAt = (line, px) => { ctx.font = `800 ${px}px ${DISPLAY}`; return line.reduce((w, [t]) => w + ctx.measureText(t).width, 0); };
  const px = Math.min(S(104), S(480) / (Math.max(...LINES.map(l => widthAt(l, 100))) / 100));
  const lw = px * 0.16, drop = px * 0.075, step = px * 0.96;
  let base = S(170) + px * 0.72;
  for (const line of LINES) {
    ctx.font = `800 ${px}px ${DISPLAY}`;
    let x = S(TX) + lw / 2;
    const words = line.map(([t, hi]) => { const at = x; x += ctx.measureText(t).width; return { t, hi, at }; });
    ctx.lineJoin = 'round'; ctx.miterLimit = 2;
    for (const { t, at } of words) { ctx.fillStyle = BROWN; ctx.strokeStyle = BROWN; ctx.lineWidth = lw; ctx.strokeText(t, at, base + drop); ctx.fillText(t, at, base + drop); }
    for (const { t, at } of words) { ctx.strokeStyle = BROWN; ctx.lineWidth = lw; ctx.strokeText(t, at, base); }
    for (const { t, hi, at } of words) { ctx.fillStyle = hi ? YELLOW : '#ffffff'; ctx.fillText(t, at, base); }
    base += step;
  }
  ctx.restore();
  const below = base - step + drop + lw / 2;

  ctx.font = `700 ${S(20)}px ${BODY}`; ctx.fillStyle = CREAM; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  ctx.save(); ctx.shadowColor = 'rgba(90,10,0,0.35)'; ctx.shadowBlur = S(8); ctx.shadowOffsetY = S(2);
  ['Max explains first. Then you tap, drag', 'and try it yourself, with real physics.'].forEach((t, i) => ctx.fillText(t, S(TX), below + S(46 + i * 30)));
  ctx.restore();

  // chips, wrapping onto a second row when they run out of room
  let cx = TX, cy = below / u + 140;
  for (const [icon, t] of [[maxIcon, 'Max teaches first'], [tapIcon, 'Tap, drag & sort'], [tickIcon, 'Instant feedback']]) {
    ctx.font = `700 ${S(16)}px ${BODY}`;
    const w = (ctx.measureText(t).width + S(62)) / u;
    if (cx + w > 1236) { cx = TX; cy += 56; }
    cx = chip(cx, cy, icon, t) + 12;
  }

  const by = Math.min(cy + 50, 672);
  const bw = cta('Start learning', TX, by);
  ctx.font = `800 ${S(19)}px ${BODY}`; ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle';
  ctx.fillText('stemgrid.in', S(TX) + bw + S(24), S(by + 28));
}

/* The logo from /logos (Max on the sun) with the StemGrid name, on a white pill. */
function logo(x, y) {
  if (q.has('nologo')) return;
  const ph = S(62), iw = ph - S(12), fpx = S(30);
  ctx.save(); ctx.font = `800 ${fpx}px ${DISPLAY}`; try { ctx.fontStretch = 'semi-condensed'; } catch {}
  ctx.letterSpacing = `${-0.02 * fpx}px`;
  const sw = ctx.measureText('Stem').width, tw = sw + ctx.measureText('Grid').width, pw = iw + tw + S(40), x0 = S(x), y0 = S(y) - ph / 2;
  ctx.fillStyle = 'rgba(90,10,0,0.35)'; ctx.beginPath(); ctx.roundRect(x0 + S(5), y0 + S(6), pw, ph, ph / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x0, y0, pw, ph, ph / 2); ctx.fill();
  if (logoImg) { ctx.save(); ctx.beginPath(); ctx.arc(x0 + S(6) + iw / 2, S(y), iw / 2, 0, TAU); ctx.clip(); ctx.drawImage(logoImg, x0 + S(6), S(y) - iw / 2, iw, iw); ctx.restore(); }
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillStyle = BROWN; ctx.fillText('Stem', x0 + iw + S(18), S(y) + S(1));
  ctx.fillStyle = ORANGE; ctx.fillText('Grid', x0 + iw + S(18) + sw, S(y) + S(1));
  ctx.restore();
}

function chip(x, y, icon, t) {
  ctx.save(); ctx.font = `700 ${S(16)}px ${BODY}`;
  const w = ctx.measureText(t).width + S(62), h = S(44);
  ctx.fillStyle = 'rgba(90,10,0,0.3)'; ctx.beginPath(); ctx.roundRect(S(x) + S(3), S(y) - h / 2 + S(4), w, h, h / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(S(x), S(y) - h / 2, w, h, h / 2); ctx.fill();
  icon(S(x) + S(24), S(y));
  ctx.fillStyle = BROWN; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(t, S(x) + S(44), S(y) + S(1));
  ctx.restore();
  return x + w / u;
}
function maxIcon(x, y) {
  if (!logoImg) return;
  const r = S(14); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); ctx.drawImage(logoImg, x - r, y - r, r * 2, r * 2); ctx.restore();
}
function tapIcon(x, y) {
  ctx.save(); ctx.translate(x, y); const s = S(1);
  ctx.strokeStyle = ORANGE; ctx.lineWidth = 2 * s; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(-2 * s, -6 * s, 9 * s, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.fillStyle = ORANGE; ctx.beginPath(); ctx.arc(-2 * s, -6 * s, 4 * s, 0, TAU); ctx.fill();
  // a finger coming in from the lower right
  ctx.fillStyle = '#FFD7B0'; ctx.strokeStyle = BROWN; ctx.lineWidth = 1.6 * s;
  ctx.beginPath(); ctx.roundRect(-5 * s, -6 * s, 7 * s, 18 * s, 3.5 * s); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(1 * s, 2 * s, 11 * s, 12 * s, 4 * s); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function tickIcon(x, y) {
  ctx.save(); ctx.translate(x, y); const s = S(1);
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(0, 0, 12 * s, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3 * s; ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-5 * s, 0); ctx.lineTo(-1 * s, 4 * s); ctx.lineTo(6 * s, -4 * s); ctx.stroke();
  ctx.restore();
}

/* The call to action: white on the orange, brown text, a hard brown drop (the cover's sticker look). */
function cta(t, x, y) {
  ctx.save(); ctx.font = `800 ${S(19)}px ${BODY}`; ctx.letterSpacing = `${S(0.3)}px`;
  const w = ctx.measureText(t).width + S(84), h = S(54);
  ctx.fillStyle = BROWN; ctx.beginPath(); ctx.roundRect(S(x) + S(4), S(y) + S(6), w, h, S(16)); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(S(x), S(y), w, h, S(16)); ctx.fill();
  ctx.fillStyle = '#E8400C'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(t, S(x) + S(26), S(y) + h / 2 + S(1));
  const ax = S(x) + w - S(38), ay = S(y) + h / 2;
  ctx.strokeStyle = '#E8400C'; ctx.lineWidth = S(3.2); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(ax - S(8), ay); ctx.lineTo(ax + S(9), ay); ctx.moveTo(ax + S(2), ay - S(7)); ctx.lineTo(ax + S(9), ay); ctx.lineTo(ax + S(2), ay + S(7)); ctx.stroke();
  ctx.restore();
  return w;
}
