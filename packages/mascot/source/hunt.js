// The Product Hunt hero image (landscape, 1270 × 760): the hook on the left, a 3D phone showing the real /learn home
// (Battery Planet, from /dev/learn) in the middle, and Max on his own little Battery Planet on the right, pointing
// at the phone and looking straight at you. Day sky in Battery Planet's colours, StemGrid red for the hook.
// Built by build-logo.mjs into hunt.html; screenshot with make-poster.sh:
//   PAGE=hunt SIZE=1270x760 OUT=~/Documents/Socials/ProductHunt NAME=… ./make-poster.sh '&screen=<file url of a 1170 × 2391 phone screenshot>'
// Tuning: &pry= &prx= &prz= (phone turn), &mry= (Max's turn), &hy= (head turn), &look= (eyes sideways)
import * as THREE from 'three';
import { EMOTIONS, rest } from './emotions.js';
import { studio, sparkle, bolt, TAU } from './art.js';
import { paintPlanet } from './warp-stage.js';
import { canvas, trim, glCopy, renderPhone } from './hunt-kit.js';

const q = new URLSearchParams(location.search);
const n = (k, d) => +(q.get(k) ?? d);
const W = n('w', 2540), H = n('h', 1520), u = W / 1270;                      // layout in 1270 × 760 units
const RED = '#E3121B', RED_DK = '#9E0A10', INK = '#12203A', SLATE = '#4A5A75';
const GOLD = '#f7c948', GOLD_DK = '#c9921a', AMBER = '#ff9f1c';
const DISPLAY = '"Bricolage Grotesque", system-ui, sans-serif', BROWN = '#24150C', YELLOW = '#FFE14D', ORANGE = '#FF8303', BODY = '"Plus Jakarta Sans", system-ui, sans-serif';

const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const [shot, logoImg] = await Promise.all([load(q.get('screen') || 'screen.png'), load('../../logos/max-sun-512.png')]);
await Promise.all([`800 100px ${DISPLAY}`, `800 100px ${BODY}`, `700 100px ${BODY}`, `600 100px ${BODY}`].map(f => document.fonts.load(f)));


/* ------------------------------------------------------------------ Max on his little Battery Planet */
EMOTIONS.push({ id: 'hunt', face: { eyes: 'round', mouth: 'open', look: [n('look', 0), 0] }, fx: [],
  pose: () => ({ ...rest(), ry: n('mry', -0.38), sq: 0.01, t: [0, n('ty', -0.12), 0.05], h: [-0.05, n('hy', 0.3), 0.08],
    rh: [0.86, 0.5, 0.42], re: [0.8, -1, 0], point: 1, lh: [-0.62, 0.16, 0.12] }) });

function renderMax(px) {
  const { gl, scene, camera, mascot } = studio(px, px, 'hunt');
  for (let i = 0; i < 100; i++) mascot.update(1 / 60, camera);
  const PR = 0.82, feet = -1.15;
  const pc = canvas(1024, 512); paintPlanet(pc, GOLD, AMBER, GOLD_DK);
  const pt = new THREE.CanvasTexture(pc); pt.colorSpace = THREE.SRGBColorSpace;
  const planet = new THREE.Mesh(new THREE.SphereGeometry(PR, 96, 64), new THREE.MeshPhysicalMaterial({ map: pt, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3, emissive: '#ffb020', emissiveIntensity: 0.04 }));
  planet.position.set(0, feet - PR + 0.06, 0); planet.rotation.set(0.25, 0.6, 0.1); planet.receiveShadow = true; scene.add(planet);
  const rings = new THREE.Group(); rings.position.copy(planet.position); rings.rotation.set(Math.PI / 2 - 0.26, 0.1, -0.14); scene.add(rings);
  [1.06, 1.15, 1.23, 1.3].forEach((r, i) => {
    const m = new THREE.MeshPhysicalMaterial({ color: i % 2 ? '#ffd968' : GOLD, roughness: 0.3, metalness: 0.15, emissive: '#ffb020', emissiveIntensity: 0.25, transparent: true, opacity: 0.95 - i * 0.12 });
    rings.add(new THREE.Mesh(new THREE.TorusGeometry(r, 0.035 - i * 0.004, 12, 220), m));
  });
  mascot.object.traverse(o => { if (o.isMesh) o.castShadow = true; });
  camera.fov = 24; camera.aspect = 1; camera.updateProjectionMatrix();
  const look = new THREE.Vector3(0, -0.6, 0);
  camera.position.set(0, 0.35, 11.5); camera.lookAt(look); camera.updateMatrixWorld(true);
  mascot.update(1 / 60, camera);
  scene.traverse(o => { if (o.isDirectionalLight) o.position.x *= -1; });   // he's drawn mirrored: keep the light on the left
  gl.compile(scene, camera); gl.render(scene, camera);
  const m = trim(glCopy(gl)), f = canvas(m.width, m.height), fx = f.getContext('2d');
  fx.translate(m.width, 0); fx.scale(-1, 1); fx.drawImage(m, 0, 0);       // mirrored, so his pointing hand is towards the phone
  return f;
}

/* ------------------------------------------------------------------ the poster */
const out = canvas(W, H), ctx = out.getContext('2d');
const S = v => v * u;

const LAYER = q.get('layer'); if (LAYER === 'hook') ctx.clearRect(0, 0, W, H); else sky();
if (LAYER === 'world') { document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
if (LAYER === 'hook') { hook(); document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
const phone = renderPhone({ shot, px: Math.round(S(900)), rot: [n('prx', 0.04), n('pry', 0.36), n('prz', -0.045)], font: BODY });
const maxC = renderMax(Math.round(S(1000)));

// phone: centred at x 735, 650 tall, with a soft shadow on the sky
const PH = S(668), PW = PH * phone.width / phone.height, PX = S(762) - PW / 2, PY = S(380) - PH / 2;
ctx.save(); ctx.shadowColor = 'rgba(28,62,120,0.36)'; ctx.shadowBlur = S(60); ctx.shadowOffsetX = S(-18); ctx.shadowOffsetY = S(34);
ctx.drawImage(phone, PX, PY, PW, PH); ctx.restore();
ctx.drawImage(phone, PX, PY, PW, PH);

// Max on his planet, bottom right, in front of the phone's edge
const MH = S(n('mh', 520)), MW = MH * maxC.width / maxC.height, MX = S(n('mx', 1088)) - MW / 2, MY = S(n('my', 738)) - MH;
ctx.save(); ctx.shadowColor = 'rgba(150,90,10,0.35)'; ctx.shadowBlur = S(40); ctx.shadowOffsetY = S(20);
ctx.drawImage(maxC, MX, MY, MW, MH); ctx.restore();
ctx.drawImage(maxC, MX, MY, MW, MH);

bubble('Hi, I’m Max!', n('bx', 1150), n('by', 120));
hook();
document.body.appendChild(out);
document.title = 'ready';

/* ------------------------------------------------------------------ background: Battery Planet's day sky */
function sky() {
  let g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#9ED6FF'); g.addColorStop(0.45, '#D6EEFF'); g.addColorStop(0.8, '#FFF4DD'); g.addColorStop(1, '#FFE9BF');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // the sun: a warm glow behind the phone, with soft rays
  const sx = S(800), sy = S(300);
  g = ctx.createRadialGradient(sx, sy, 0, sx, sy, S(560));
  g.addColorStop(0, 'rgba(255,236,160,0.95)'); g.addColorStop(0.3, 'rgba(255,214,110,0.45)'); g.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(sx, sy); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 28; i++) {
    const a = i / 28 * TAU + 0.05, w = (i % 2 ? 0.012 : 0.026) * TAU;
    const rg = ctx.createRadialGradient(0, 0, S(80), 0, 0, S(820));
    rg.addColorStop(0, 'rgba(255,250,225,0.32)'); rg.addColorStop(1, 'rgba(255,250,225,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, S(900), a - w, a + w); ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // the grid: StemGrid's dots, faint, fading towards the middle
  for (let y = S(22); y < H; y += S(30)) for (let x = S(22); x < W; x += S(30)) {
    const d = Math.min(1, Math.hypot(x - sx, y - sy) / S(700));
    ctx.fillStyle = `rgba(255,255,255,${0.15 + 0.4 * d})`; ctx.beginPath(); ctx.arc(x, y, S(1.9), 0, TAU); ctx.fill();
  }

  // clouds: a bank along the bottom, a few drifting up top
  cloud(130, 760, 1.5); cloud(420, 790, 1.2); cloud(980, 790, 1.6); cloud(1230, 760, 1.2); cloud(640, 800, 1.1);
  cloud(1120, 175, 0.55, 0.85); cloud(560, 70, 0.42, 0.75); cloud(70, 330, 0.36, 0.6);

  // a little electricity in the air
  bolt(ctx, S(1000), S(110), S(54), 0.3);
  for (const [x, y, r] of [[1040, 60, 12], [520, 210, 9], [985, 360, 10], [1235, 330, 11], [600, 520, 8], [40, 690, 9]]) sparkle(ctx, S(x), S(y), S(r));
  // tiny floating parts: an AA battery and an LED
  battery(560, 205, 0.42);
}

function cloud(x, y, s, a = 1) {
  x = S(x); y = S(y); s *= u;
  const puffs = [[-120, 0, 70], [-55, -38, 85], [30, -55, 100], [115, -20, 78], [170, 8, 55], [0, 10, 80], [-170, 15, 50]];
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(160,200,235,0.45)';
  for (const [px, py, r] of puffs) { ctx.beginPath(); ctx.arc(x + px * s, y + (py + 14) * s, r * s, 0, TAU); ctx.fill(); }
  for (const [px, py, r] of puffs) {
    const g = ctx.createRadialGradient(x + (px - r * 0.3) * s, y + (py - r * 0.4) * s, 0, x + px * s, y + py * s, r * s);
    g.addColorStop(0, '#ffffff'); g.addColorStop(0.7, '#fbfdff'); g.addColorStop(1, '#e6f2fc');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + px * s, y + py * s, r * s, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

function battery(x, y, rot) {
  ctx.save(); ctx.translate(S(x), S(y)); ctx.rotate(rot); const w = S(34), h = S(72);
  ctx.shadowColor = 'rgba(30,60,110,0.25)'; ctx.shadowBlur = S(14); ctx.shadowOffsetY = S(6);
  let g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#1d2433'); g.addColorStop(0.45, '#3a4458'); g.addColorStop(1, '#141a26');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, S(8)); ctx.fill(); ctx.shadowColor = 'transparent';
  g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, GOLD_DK); g.addColorStop(0.45, '#ffe08a'); g.addColorStop(1, GOLD_DK);
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h * 0.42, [S(8), S(8), 0, 0]); ctx.fill();
  ctx.fillStyle = '#c7ccd6'; ctx.beginPath(); ctx.roundRect(-S(7), -h / 2 - S(6), S(14), S(8), S(2)); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = `800 ${S(15)}px ${BODY}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('+', 0, -h * 0.28);
  ctx.restore();
}
function led(x, y, rot) {
  ctx.save(); ctx.translate(S(x), S(y)); ctx.rotate(rot);
  const g0 = ctx.createRadialGradient(0, -S(14), 0, 0, -S(14), S(46)); g0.addColorStop(0, 'rgba(255,60,60,0.55)'); g0.addColorStop(1, 'rgba(255,60,60,0)');
  ctx.fillStyle = g0; ctx.beginPath(); ctx.arc(0, -S(14), S(46), 0, TAU); ctx.fill();
  ctx.strokeStyle = '#9aa3b2'; ctx.lineWidth = S(3); ctx.beginPath(); ctx.moveTo(-S(6), S(8)); ctx.lineTo(-S(6), S(40)); ctx.moveTo(S(6), S(8)); ctx.lineTo(S(6), S(32)); ctx.stroke();
  const g = ctx.createLinearGradient(-S(13), 0, S(13), 0); g.addColorStop(0, '#d10f19'); g.addColorStop(0.4, '#ff6b6b'); g.addColorStop(1, '#b30b14');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-S(13), S(8)); ctx.lineTo(-S(13), -S(14)); ctx.arc(0, -S(14), S(13), Math.PI, 0); ctx.lineTo(S(13), S(8)); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c40d16'; ctx.fillRect(-S(15), S(5), S(30), S(6));
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(-S(5), -S(17), S(3), S(7), 0, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ------------------------------------------------------------------ Max's speech bubble */
function bubble(text, x, y) {
  ctx.save(); ctx.font = `800 ${S(25)}px ${BODY}`;
  const w = ctx.measureText(text).width + S(44), h = S(56), x0 = S(x) - w / 2, y0 = S(y) - h / 2;
  ctx.shadowColor = 'rgba(28,62,120,0.25)'; ctx.shadowBlur = S(20); ctx.shadowOffsetY = S(8);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, h / 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(S(x) - S(30), y0 + h - S(2)); ctx.lineTo(S(x) - S(44), y0 + h + S(22)); ctx.lineTo(S(x) - S(6), y0 + h - S(2)); ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, S(x), S(y) + S(1));
  ctx.restore();
}

/* ------------------------------------------------------------------ the hook */
function hook() {
  const L = 64;
  logo(L, 86);

  // the headline, in the brand's cover style: Bricolage Grotesque ExtraBold, white with a thick brown outline and a
  // hard drop, the word that matters in yellow
  const LINES = [[['Learn', 0]], [['Electronics', 0]], [['like a ', 0], ['game.', 1]]];
  ctx.save(); ctx.fontKerning = 'normal'; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const widthAt = (line, px) => { ctx.font = `800 ${px}px ${DISPLAY}`; return line.reduce((w, [t]) => w + ctx.measureText(t).width, 0); };
  const px = Math.min(S(92), S(500) / (Math.max(...LINES.map(l => widthAt(l, 100))) / 100));
  const lw = px * 0.16, drop = px * 0.075, step = px * 0.9;
  let base = S(196) + px * 0.72;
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
  const below = base - step + drop + lw / 2;               // the bottom of the last line's shadow, in canvas px

  // the line under it
  ctx.font = `600 ${S(20)}px ${BODY}`; ctx.fillStyle = SLATE; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  ['Bite-size lessons with Max, your robot coach.', 'Real circuits, daily streaks, Sparks to earn.'].forEach((t, i) => ctx.fillText(t, S(L), below + S(44 + i * 30)));

  // three features as chips
  const cy = below / u + 140;
  let cx = L;
  cx = chip(cx, cy, flame, 'Daily streaks') + 12;
  cx = chip(cx, cy, spark, 'Sparks & levels') + 12;
  chip(cx, cy, planetIcon, '30 universes');

  // the call to action
  const by = Math.min(cy + 50, 672);
  const bw = cta('Start learning', L, by);
  ctx.font = `700 ${S(19)}px ${BODY}`; ctx.fillStyle = INK; ctx.textBaseline = 'middle';
  ctx.fillText('stemgrid.in', S(L) + bw + S(22), S(by + 27));
}

/* The logo from /logos (Max on the sun) with the StemGrid name, on a white pill (as on the launching-soon poster). */
function logo(x, y) {
  if (q.has('nologo')) return;
  const ph = S(62), iw = ph - S(12), fpx = S(30);
  ctx.save(); ctx.font = `800 ${fpx}px ${DISPLAY}`; try { ctx.fontStretch = 'semi-condensed'; } catch {}
  ctx.letterSpacing = `${-0.02 * fpx}px`;
  const sw = ctx.measureText('Stem').width, tw = sw + ctx.measureText('Grid').width, pw = iw + tw + S(40), x0 = S(x), y0 = S(y) - ph / 2;
  ctx.shadowColor = 'rgba(28,62,120,0.2)'; ctx.shadowBlur = S(16); ctx.shadowOffsetY = S(5);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x0, y0, pw, ph, ph / 2); ctx.fill();
  ctx.shadowColor = 'transparent';
  if (logoImg) { ctx.save(); ctx.beginPath(); ctx.arc(x0 + S(6) + iw / 2, S(y), iw / 2, 0, TAU); ctx.clip(); ctx.drawImage(logoImg, x0 + S(6), S(y) - iw / 2, iw, iw); ctx.restore(); }
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillStyle = BROWN; ctx.fillText('Stem', x0 + iw + S(18), S(y) + S(1));
  ctx.fillStyle = ORANGE; ctx.fillText('Grid', x0 + iw + S(18) + sw, S(y) + S(1));
  ctx.restore();
}

function chip(x, y, icon, t) {
  ctx.save(); ctx.font = `700 ${S(16)}px ${BODY}`;
  const w = ctx.measureText(t).width + S(62), h = S(44);
  ctx.shadowColor = 'rgba(28,62,120,0.16)'; ctx.shadowBlur = S(14); ctx.shadowOffsetY = S(5);
  ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.roundRect(S(x), S(y) - h / 2, w, h, h / 2); ctx.fill();
  ctx.shadowColor = 'transparent';
  icon(S(x) + S(24), S(y));
  ctx.fillStyle = INK; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(t, S(x) + S(44), S(y) + S(1));
  ctx.restore();
  return x + w / u;
}
function flame(x, y) {
  ctx.save(); ctx.translate(x, y); const s = S(1);
  const g = ctx.createLinearGradient(0, -14 * s, 0, 12 * s); g.addColorStop(0, '#FFB020'); g.addColorStop(1, '#F05A0A');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -14 * s); ctx.bezierCurveTo(10 * s, -4 * s, 11 * s, 4 * s, 9 * s, 8 * s); ctx.bezierCurveTo(6 * s, 13 * s, -6 * s, 13 * s, -9 * s, 8 * s); ctx.bezierCurveTo(-11 * s, 3 * s, -7 * s, -3 * s, -4 * s, -6 * s); ctx.bezierCurveTo(-3 * s, -2 * s, -1 * s, 0, 0, 0); ctx.bezierCurveTo(2 * s, -4 * s, 1 * s, -9 * s, 0, -14 * s); ctx.fill();
  ctx.fillStyle = '#FFE27A'; ctx.beginPath(); ctx.ellipse(0, 6 * s, 4 * s, 5 * s, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
function spark(x, y) {
  ctx.save(); ctx.translate(x, y); const s = S(1);
  ctx.fillStyle = GOLD; ctx.strokeStyle = GOLD_DK; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.arc(0, 0, 12 * s, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7a4a00'; ctx.beginPath(); [[2, -8], [-5, 1], [0, 1], [-2, 8], [5, -1], [0, -1]].forEach(([a, b], i) => (i ? ctx.lineTo(a * s, b * s) : ctx.moveTo(a * s, b * s))); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function planetIcon(x, y) {
  ctx.save(); ctx.translate(x, y); const s = S(1);
  const g = ctx.createRadialGradient(-3 * s, -4 * s, 0, 0, 0, 11 * s); g.addColorStop(0, '#ffe08a'); g.addColorStop(1, AMBER);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 9 * s, 0, TAU); ctx.fill();
  ctx.strokeStyle = GOLD_DK; ctx.lineWidth = 2.4 * s; ctx.beginPath(); ctx.ellipse(0, 0, 15 * s, 5 * s, -0.35, 0.15 * Math.PI, 1.0 * Math.PI, true); ctx.stroke();
  ctx.restore();
}

function cta(t, x, y) {
  ctx.save(); ctx.font = `800 ${S(19)}px ${BODY}`; ctx.letterSpacing = `${S(0.3)}px`;
  const w = ctx.measureText(t).width + S(84), h = S(54);
  ctx.fillStyle = RED_DK; ctx.beginPath(); ctx.roundRect(S(x), S(y) + S(5), w, h, S(16)); ctx.fill();
  const g = ctx.createLinearGradient(0, S(y), 0, S(y) + h); g.addColorStop(0, '#F0262E'); g.addColorStop(1, RED);
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(S(x), S(y), w, h, S(16)); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(t, S(x) + S(26), S(y) + h / 2 + S(1));
  // arrow
  const ax = S(x) + w - S(38), ay = S(y) + h / 2;
  ctx.strokeStyle = '#fff'; ctx.lineWidth = S(3.2); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(ax - S(8), ay); ctx.lineTo(ax + S(9), ay); ctx.moveTo(ax + S(2), ay - S(7)); ctx.lineTo(ax + S(9), ay); ctx.lineTo(ax + S(2), ay + S(7)); ctx.stroke();
  ctx.restore();
  return w;
}
