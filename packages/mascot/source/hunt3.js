// The third Product Hunt image (landscape, 1270 × 760): start in a minute. The hook on the left; a 3D phone showing the
// real onboarding build at the moment it works ("It works! You built your first circuit!", the LED lit, from
// /start?at=build with "Show me" pressed until it's done); Max top right, laughing and waving, flying in on his phone
// board with its jets lit. Night space: a red and gold nebula, stars, the other universes' planets far off.
// Built by build-logo.mjs into hunt3.html; screenshot with make-poster.sh:
//   PAGE=hunt3 SIZE=1270x760 OUT=~/Documents/Socials/ProductHunt NAME=… ./make-poster.sh '&screen=<file url of a 1170 × 2391 phone screenshot>'
// Tuning: &pry= &prx= &prz= (phone turn), &bank= &pitch= &yaw= (Max and his board), &mx= &my= &mh= (their box)
import * as THREE from 'three';
import { EMOTIONS, MOVES, rest } from './emotions.js';
import { studio, sparkle, bolt, sticker, TAU } from './art.js';
import { flameGeometry } from './streak-stage.js';
import { phone as phoneBoard } from './phone.js';
import { canvas, trim, glCopy, renderPhone } from './hunt-kit.js';

const q = new URLSearchParams(location.search);
const n = (k, d) => +(q.get(k) ?? d);
const W = n('w', 2540), H = n('h', 1520), u = W / 1270, S = v => v * u;
const BROWN = '#24150C', YELLOW = '#FFE14D', ORANGE = '#FF8303', RED = '#E3121B', RED_DK = '#9E0A10', LILAC = '#D9D4F5';
const DISPLAY = '"Bricolage Grotesque", system-ui, sans-serif', BODY = '"Plus Jakarta Sans", system-ui, sans-serif';

const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const [shot, logoImg] = await Promise.all([load(q.get('screen') || 'screen.png'), load('../../logos/max-sun-512.png')]);
await Promise.all([`800 100px ${DISPLAY}`, `800 100px ${BODY}`, `700 100px ${BODY}`, `600 100px ${BODY}`].map(f => document.fonts.load(f)));

let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ------------------------------------------------------------------ Max: laughing, waving, surfing his board */
const surf = MOVES.find(m => m.id === 'surf').pose(0);
EMOTIONS.push({ id: 'hunt3', face: { eyes: 'chev', mouth: 'laugh' }, fx: [],
  pose: () => ({ ...surf, ry: 0, h: [-0.06, 0, n('tilt', 0.1)], t: [0.02, 0, 0.05],
    rh: [0.96, 0.92, 0.36], re: [1, -1.3, 0], lh: [-0.86, 0.34, 0.18], le: [-1, -0.6, 0] }) });

function renderMax(px) {
  const { gl, scene, camera, mascot } = studio(px, px, 'hunt3');
  for (let i = 0; i < 100; i++) mascot.update(1 / 60, camera);
  // Max and his board ride together: the board under his feet, its nose to the left (where he's flying)
  const rig = new THREE.Group(); scene.add(rig);
  scene.remove(mascot.object); rig.add(mascot.object);
  const board = phoneBoard(0, '#2a211d'); board.position.y = -1.15 - 0.085; board.rotation.y = Math.PI; rig.add(board);
  const fire = flameGeometry(40, 6);
  const fm = ['#ff4a10', '#ff9d00', '#ffe26a'].map(c => new THREE.MeshPhysicalMaterial({ color: new THREE.Color(c).multiplyScalar(0.45), emissive: c, emissiveIntensity: 0.7, roughness: 0.4, toneMapped: false }));
  for (const z of [-0.3, 0.3]) {
    const nz = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.2, 24), new THREE.MeshPhysicalMaterial({ color: '#5a4a42', metalness: 0.4, roughness: 0.4 }));
    nz.rotation.z = -Math.PI / 2; nz.position.set(-1.27, 0, z); board.add(nz);
    const j = new THREE.Group(); j.rotation.z = Math.PI / 2;
    [1, 0.68, 0.4].forEach((s, i) => { const m = new THREE.Mesh(fire, fm[i]); m.scale.setScalar(s); m.position.set(0, -(1 - s) * 0.9, i * 0.2); j.add(m); });
    const f = 0.46; j.scale.set(0.22, f, 0.22); j.position.set(-1.36 - f * 0.9, 0, z); board.add(j);
  }
  rig.rotation.set(n('pitch', 0.32), n('yaw', -0.55), n('bank', -0.14));
  camera.fov = 24; camera.aspect = 1; camera.updateProjectionMatrix();
  camera.position.set(0, 0.6, 12.5); camera.lookAt(0, -0.35, 0); camera.updateMatrixWorld(true);
  mascot.update(1 / 60, camera);
  gl.compile(scene, camera); gl.render(scene, camera);
  return trim(glCopy(gl));
}
const scaled = (src, h) => { const c = canvas(Math.round(src.width * h / src.height), Math.round(h)); c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); return c; };

/* ------------------------------------------------------------------ the poster */
const out = canvas(W, H), ctx = out.getContext('2d');

const LAYER = q.get('layer'); if (LAYER === 'hook') ctx.clearRect(0, 0, W, H); else space();
if (LAYER === 'world') { document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
if (LAYER === 'hook') { hook(); document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
const phone = renderPhone({ shot, px: Math.round(S(900)), rot: [n('prx', 0.04), n('pry', 0.34), n('prz', -0.04)], font: BODY });
const maxC = renderMax(Math.round(S(1100)));

// the LED's glow spills out of the phone onto space
const PH = S(668), PW = PH * phone.width / phone.height, PX = S(n('px', 735)) - PW / 2, PY = S(n('py', 392)) - PH / 2;
let g = ctx.createRadialGradient(PX + PW * 0.62, PY + PH * 0.5, 0, PX + PW * 0.62, PY + PH * 0.5, S(420));
g.addColorStop(0, 'rgba(255,70,90,0.55)'); g.addColorStop(0.45, 'rgba(255,60,80,0.18)'); g.addColorStop(1, 'rgba(255,60,80,0)');
ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
ctx.save(); ctx.shadowColor = 'rgba(0,0,10,0.7)'; ctx.shadowBlur = S(60); ctx.shadowOffsetX = S(-16); ctx.shadowOffsetY = S(30);
ctx.drawImage(phone, PX, PY, PW, PH); ctx.restore();
ctx.drawImage(phone, PX, PY, PW, PH);

// Max on his board, top right, flying in over the phone's corner: a speed trail behind him first
const MH = n('mh', 425), mc = scaled(maxC, S(MH)), mx = S(n('mx', 1034)) - mc.width / 2, my = S(n('my', 196));
trail(mx + mc.width * 0.86, my + mc.height * 0.86);
sticker(ctx, mc, S(6), S(30), mx, my);
bubble('Hop on, let’s build!', n('bx', 1018), n('by', 120));

hook();
document.body.appendChild(out);
document.title = 'ready';

/* ------------------------------------------------------------------ background: night space */
function space() {
  g = ctx.createLinearGradient(0, 0, W * 0.3, H);
  g.addColorStop(0, '#0C0A26'); g.addColorStop(0.55, '#170D35'); g.addColorStop(1, '#260B2C');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // the nebula: soft clouds of StemGrid red, gold and violet
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (const [x, y, r, c, a] of [[980, 260, 520, '227,18,27', 0.42], [760, 560, 420, '255,150,30', 0.26], [300, 120, 460, '120,60,240', 0.32],
    [1180, 700, 380, '255,60,110', 0.3], [520, 360, 300, '200,40,120', 0.18], [100, 640, 360, '80,50,200', 0.25]]) {
    const rg = ctx.createRadialGradient(S(x), S(y), 0, S(x), S(y), S(r));
    rg.addColorStop(0, `rgba(${c},${a})`); rg.addColorStop(0.5, `rgba(${c},${a * 0.4})`); rg.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  }
  // wisps
  for (let i = 0; i < 26; i++) {
    const x = S(500 + rnd() * 760), y = S(rnd() * 760), r = S(60 + rnd() * 140);
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, `rgba(255,${120 + rnd() * 100 | 0},${80 + rnd() * 80 | 0},0.06)`); rg.addColorStop(1, 'rgba(255,120,80,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // the grid, very faint
  for (let y = S(20); y < H; y += S(30)) for (let x = S(20); x < W; x += S(30)) { ctx.fillStyle = 'rgba(255,255,255,0.045)'; ctx.beginPath(); ctx.arc(x, y, S(1.5), 0, TAU); ctx.fill(); }

  // stars
  for (let i = 0; i < 420; i++) {
    const x = rnd() * W, y = rnd() * H, r = S(0.5 + Math.pow(rnd(), 3) * 2.2), a = 0.35 + rnd() * 0.65;
    ctx.fillStyle = `rgba(255,${235 + rnd() * 20 | 0},${220 + rnd() * 35 | 0},${a})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
  for (const [x, y, r] of [[590, 40, 11], [430, 590, 9], [1240, 430, 12], [40, 300, 10], [660, 710, 10], [930, 30, 8], [250, 720, 8]]) sparkle(ctx, S(x), S(y), S(r));

  // the other universes, far off
  planet(612, 150, 26, '#5FB4FF', '#2B6FD6', '#BFE3FF', true);      // Wire World blue
  planet(1190, 770, 165, '#FF5A5F', '#B3121B', '#FFB3B5', true);     // big and red, low right
  planet(52, 520, 18, '#B48CFF', '#6A3FD0', '#E3D6FF', false);
  planet(520, 700, 14, '#7CF0B0', '#1E9E63', '#D6FFE8', false);
  bolt(ctx, S(30), S(80), S(40), -0.3);
}

function planet(x, y, r, c, dk, hi, ring) {
  x = S(x); y = S(y); r = S(r);
  const halo = ctx.createRadialGradient(x, y, r * 0.8, x, y, r * 2.4); halo.addColorStop(0, c + '55'); halo.addColorStop(1, c + '00');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, TAU); ctx.fill();
  const back = () => { ctx.strokeStyle = hi; ctx.globalAlpha = 0.7; ctx.lineWidth = r * 0.09; ctx.beginPath(); ctx.ellipse(x, y, r * 1.75, r * 0.42, -0.3, Math.PI, TAU); ctx.stroke(); ctx.globalAlpha = 1; };
  if (ring) back();
  const g2 = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g2.addColorStop(0, hi); g2.addColorStop(0.45, c); g2.addColorStop(1, dk);
  ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#fff';
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(x, y + i * r * 0.36, r * 1.2, r * 0.07, -0.1, 0, TAU); ctx.fill(); }
  ctx.restore();
  if (ring) { ctx.strokeStyle = hi; ctx.globalAlpha = 0.9; ctx.lineWidth = r * 0.09; ctx.beginPath(); ctx.ellipse(x, y, r * 1.75, r * 0.42, -0.3, 0, Math.PI); ctx.stroke(); ctx.globalAlpha = 1; }
}

/* warm speed streaks and sparks streaming off the board's jets, back towards the top right */
function trail(x, y) {
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const oy = (i - 6) * S(9) + (rnd() - 0.5) * S(8), len = S(120 + rnd() * 160), x0 = x - S(20) + rnd() * S(20), y0 = y + oy;
    const lg = ctx.createLinearGradient(x0, y0, x0 + len, y0 - len * 0.32);
    lg.addColorStop(0, `rgba(255,${170 + rnd() * 60 | 0},90,0.75)`); lg.addColorStop(1, 'rgba(255,170,90,0)');
    ctx.strokeStyle = lg; ctx.lineWidth = S(2 + rnd() * 3); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + len, y0 - len * 0.32); ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < 7; i++) sparkle(ctx, x + S(30 + rnd() * 170), y - S(rnd() * 70) + S(10), S(4 + rnd() * 7));
}

/* ------------------------------------------------------------------ Max's speech bubble */
function bubble(text, x, y) {
  ctx.save(); ctx.font = `800 ${S(22)}px ${BODY}`;
  const w = ctx.measureText(text).width + S(44), h = S(54), x0 = S(x) - w / 2, y0 = S(y) - h / 2;
  ctx.fillStyle = BROWN; ctx.beginPath(); ctx.roundRect(x0 + S(5), y0 + S(6), w, h, h / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, h / 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(S(x) + S(20), y0 + h - S(2)); ctx.lineTo(S(x) + S(40), y0 + h + S(22)); ctx.lineTo(S(x) + S(46), y0 + h - S(2)); ctx.fill();
  ctx.fillStyle = BROWN; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, S(x), S(y) + S(1));
  ctx.restore();
}

/* ------------------------------------------------------------------ the hook, left */
function hook() {
  const L = 64;
  logo(L, 86);

  const LINES = [[['No kit.', 0]], [['No setup.', 0]], [['Just start.', 1]]];
  ctx.save(); ctx.fontKerning = 'normal'; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const widthAt = (line, px) => { ctx.font = `800 ${px}px ${DISPLAY}`; return line.reduce((w, [t]) => w + ctx.measureText(t).width, 0); };
  const px = Math.min(S(88), S(470) / (Math.max(...LINES.map(l => widthAt(l, 100))) / 100));
  const lw = px * 0.16, drop = px * 0.075, step = px * 0.92;
  let base = S(168) + px * 0.72;
  for (const line of LINES) {
    ctx.font = `800 ${px}px ${DISPLAY}`;
    let x = S(L) + lw / 2;
    const words = line.map(([t, hi]) => { const at = x; x += ctx.measureText(t).width; return { t, hi, at }; });
    ctx.lineJoin = 'round'; ctx.miterLimit = 2;
    for (const { t, at } of words) { ctx.fillStyle = BROWN; ctx.strokeStyle = BROWN; ctx.lineWidth = lw; ctx.strokeText(t, at, base + drop); ctx.fillText(t, at, base + drop); }
    for (const { t, at } of words) { ctx.strokeStyle = BROWN; ctx.lineWidth = lw; ctx.strokeText(t, at, base); }
    for (const { t, hi, at } of words) { ctx.fillStyle = hi ? YELLOW : '#ffffff'; ctx.fillText(t, at, base); }
    base += step;
  }
  ctx.restore();
  const below = base - step + drop + lw / 2;

  ctx.font = `600 ${S(20)}px ${BODY}`; ctx.fillStyle = LILAC; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  ['Light your first LED in the very first lesson.', 'Sign up only when you want to save it.'].forEach((t, i) => ctx.fillText(t, S(L), below + S(44 + i * 30)));

  let cx = L, cy = below / u + 136;
  for (const [icon, t] of [[playIcon, 'No sign-up to start'], [ledIcon, 'Your first real build'], [saveIcon, 'Save progress anytime']]) {
    ctx.font = `700 ${S(16)}px ${BODY}`;
    const w = (ctx.measureText(t).width + S(62)) / u;
    if (cx + w > 590) { cx = L; cy += 56; }
    cx = chip(cx, cy, icon, t) + 12;
  }

  const by = Math.min(cy + 50, 672);
  const bw = cta('Start learning', L, by);
  ctx.font = `800 ${S(19)}px ${BODY}`; ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle';
  ctx.fillText('stemgrid.in', S(L) + bw + S(24), S(by + 28));
}

function logo(x, y) {
  if (q.has('nologo')) return;
  const ph = S(62), iw = ph - S(12), fpx = S(30);
  ctx.save(); ctx.font = `800 ${fpx}px ${DISPLAY}`; try { ctx.fontStretch = 'semi-condensed'; } catch {}
  ctx.letterSpacing = `${-0.02 * fpx}px`;
  const sw = ctx.measureText('Stem').width, tw = sw + ctx.measureText('Grid').width, pw = iw + tw + S(40), x0 = S(x), y0 = S(y) - ph / 2;
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = S(18); ctx.shadowOffsetY = S(6);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x0, y0, pw, ph, ph / 2); ctx.fill(); ctx.shadowColor = 'transparent';
  if (logoImg) { ctx.save(); ctx.beginPath(); ctx.arc(x0 + S(6) + iw / 2, S(y), iw / 2, 0, TAU); ctx.clip(); ctx.drawImage(logoImg, x0 + S(6), S(y) - iw / 2, iw, iw); ctx.restore(); }
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillStyle = BROWN; ctx.fillText('Stem', x0 + iw + S(18), S(y) + S(1));
  ctx.fillStyle = ORANGE; ctx.fillText('Grid', x0 + iw + S(18) + sw, S(y) + S(1));
  ctx.restore();
}

function chip(x, y, icon, t) {
  ctx.save(); ctx.font = `700 ${S(16)}px ${BODY}`;
  const w = ctx.measureText(t).width + S(62), h = S(44);
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = S(14); ctx.shadowOffsetY = S(5);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(S(x), S(y) - h / 2, w, h, h / 2); ctx.fill(); ctx.shadowColor = 'transparent';
  icon(S(x) + S(24), S(y));
  ctx.fillStyle = BROWN; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(t, S(x) + S(44), S(y) + S(1));
  ctx.restore();
  return x + w / u;
}
function playIcon(x, y) {
  ctx.save(); ctx.translate(x, y); const s = S(1);
  ctx.fillStyle = ORANGE; ctx.beginPath(); ctx.arc(0, 0, 12 * s, 0, TAU); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-3.5 * s, -6 * s); ctx.lineTo(6.5 * s, 0); ctx.lineTo(-3.5 * s, 6 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function ledIcon(x, y) {
  ctx.save(); ctx.translate(x, y); const s = S(1);
  const gl0 = ctx.createRadialGradient(0, -3 * s, 0, 0, -3 * s, 14 * s); gl0.addColorStop(0, 'rgba(255,60,60,0.5)'); gl0.addColorStop(1, 'rgba(255,60,60,0)');
  ctx.fillStyle = gl0; ctx.beginPath(); ctx.arc(0, -3 * s, 14 * s, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#9aa3b2'; ctx.lineWidth = 1.6 * s; ctx.beginPath(); ctx.moveTo(-3 * s, 5 * s); ctx.lineTo(-3 * s, 13 * s); ctx.moveTo(3 * s, 5 * s); ctx.lineTo(3 * s, 11 * s); ctx.stroke();
  ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(-6 * s, 5 * s); ctx.lineTo(-6 * s, -4 * s); ctx.arc(0, -4 * s, 6 * s, Math.PI, 0); ctx.lineTo(6 * s, 5 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(-2 * s, -5 * s, 1.4 * s, 3 * s, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
function saveIcon(x, y) {
  ctx.save(); ctx.translate(x, y); const s = S(1);
  ctx.fillStyle = '#22B04B'; ctx.beginPath(); ctx.arc(0, 0, 12 * s, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3 * s; ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-5 * s, 0); ctx.lineTo(-1 * s, 4 * s); ctx.lineTo(6 * s, -4 * s); ctx.stroke();
  ctx.restore();
}

function cta(t, x, y) {
  ctx.save(); ctx.font = `800 ${S(19)}px ${BODY}`; ctx.letterSpacing = `${S(0.3)}px`;
  const w = ctx.measureText(t).width + S(84), h = S(54);
  ctx.fillStyle = RED_DK; ctx.beginPath(); ctx.roundRect(S(x), S(y) + S(5), w, h, S(16)); ctx.fill();
  const g3 = ctx.createLinearGradient(0, S(y), 0, S(y) + h); g3.addColorStop(0, '#F0262E'); g3.addColorStop(1, RED);
  ctx.fillStyle = g3; ctx.beginPath(); ctx.roundRect(S(x), S(y), w, h, S(16)); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(t, S(x) + S(26), S(y) + h / 2 + S(1));
  const ax = S(x) + w - S(38), ay = S(y) + h / 2;
  ctx.strokeStyle = '#fff'; ctx.lineWidth = S(3.2); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(ax - S(8), ay); ctx.lineTo(ax + S(9), ay); ctx.moveTo(ax + S(2), ay - S(7)); ctx.lineTo(ax + S(9), ay); ctx.lineTo(ax + S(2), ay + S(7)); ctx.stroke();
  ctx.restore();
  return w;
}
