// The fifth Product Hunt image (landscape, 1270 × 760): feels like playing, actually learning. The headline across the
// top; under it three equal panels, one per reward system, as they are in the app:
//   streaks       a 3D flame (the streak screen's own flame and colours) with the count, the week below, a streak freeze
//   surprise box  the level-up mystery box (red, gold trims, gold "?") bursting open, Sparks flying out, Max popping
//                 out of it in his party hat
//   marketplace   Nikolas (the store's own picture) on a display stand, at his real price (1,500 Sparks), Epic, New
// Game-show teal behind, with a gold sunburst and confetti. No device mockups.
// Built by build-logo.mjs into hunt5.html; screenshot with make-poster.sh:
//   PAGE=hunt5 SIZE=1270x760 OUT=~/Documents/Socials/ProductHunt NAME=… ./make-poster.sh
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EMOTIONS, rest } from './emotions.js';
import { studio, sparkle, TAU } from './art.js';
import { flameGeometry } from './streak-stage.js';
import { canvas, trim, glCopy } from './hunt-kit.js';

const q = new URLSearchParams(location.search);
const n = (k, d) => +(q.get(k) ?? d);
const W = n('w', 2540), H = n('h', 1520), u = W / 1270, S = v => v * u;
const BROWN = '#24150C', YELLOW = '#FFE14D', ORANGE = '#FF8303', RED = '#E3121B', GOLD = '#FFC21A', EPIC = '#a855f7', EPIC_DK = '#7e22ce';
const HOT = ['#ff3d0a', '#ffb000', '#ff8a00', '#ffd93d'];          // the streak flame: outside tip, outside base, middle, heart
const DISPLAY = '"Bricolage Grotesque", system-ui, sans-serif', BODY = '"Plus Jakarta Sans", system-ui, sans-serif';

const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const MARKET = '../../apps/stemgrid/public/market';
const [logoImg, nikolas, freeze] = await Promise.all([load('../../logos/max-sun-512.png'), load(`${MARKET}/characters/nikolas-cheer.webp`), load(`${MARKET}/power-ups/streak-freeze.webp`)]);
await Promise.all([`800 100px ${DISPLAY}`, `800 100px ${BODY}`, `700 100px ${BODY}`, `600 100px ${BODY}`].map(f => document.fonts.load(f)));

let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ------------------------------------------------------------------ 3D: the streak flame */
function renderFlame(px) {
  const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  gl.setPixelRatio(1); gl.setSize(px, px, false); gl.setClearColor(0, 0);
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(gl);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.32;
  const key = new THREE.DirectionalLight('#ffe9d8', 1.1); key.position.set(-2, 5, 5);
  scene.add(new THREE.HemisphereLight('#fff0e0', '#5a1d00', 0.55), key);
  const skin = (tip, base) => {
    const m = new THREE.MeshPhysicalMaterial({ roughness: 0.4, clearcoat: 0.35, clearcoatRoughness: 0.3, specularIntensity: 0.4, toneMapped: false });
    m.onBeforeCompile = s => {
      s.uniforms.uA = { value: new THREE.Color(tip) }; s.uniforms.uB = { value: new THREE.Color(base) };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvH = position.y;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH; uniform vec3 uA, uB;')
        .replace('#include <color_fragment>', 'vec3 fl = mix(uB, uA, smoothstep(-0.95, 0.75, vH)); diffuseColor.rgb = fl * 0.42;')
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += fl * (0.46 + 0.2 * abs(normal.z));');
    };
    return m;
  };
  const geo = flameGeometry(), mats = [skin(HOT[0], HOT[1]), skin(HOT[2], HOT[2]), skin(HOT[3], HOT[3])];
  [[1, 0], [0.7, 0.2], [0.42, 0.37]].forEach(([k, z], i) => { const m = new THREE.Mesh(geo, mats[i]); m.scale.set(k * (i % 2 ? -1 : 1), k, k); m.position.set(0, -(1 - k) * 0.9, z); scene.add(m); });
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50); camera.position.set(0, 0.2, 4.6); camera.lookAt(0, 0, 0);
  gl.render(scene, camera);
  return trim(glCopy(gl));
}

/* ------------------------------------------------------------------ 3D: the mystery box, bursting, Max popping out */
EMOTIONS.push({ id: 'hunt5', face: { eyes: 'arc', mouth: 'laugh' }, props: ['hat'], fx: [],
  pose: () => ({ ...rest(), sq: 0.03, t: [-0.05, 0, 0.04], h: [-0.08, 0, n('tilt', -0.1)],
    lh: [-0.8, 0.7, 0.42], rh: [0.8, 0.7, 0.42], le: [-1, -1.2, 0], re: [1, -1.2, 0] }) });

function qTexture() {
  const c = canvas(512, 512), x = c.getContext('2d');
  x.fillStyle = '#D90F18'; x.fillRect(0, 0, 512, 512);
  x.font = `800 380px ${DISPLAY}`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineWidth = 26; x.strokeStyle = '#8E0A10'; x.strokeText('?', 262, 290);
  const g = x.createLinearGradient(0, 100, 0, 440); g.addColorStop(0, '#FFE98A'); g.addColorStop(1, '#F5A700');
  x.fillStyle = g; x.fillText('?', 256, 282);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function coinTexture() {
  const c = canvas(256, 256), x = c.getContext('2d');
  const g = x.createRadialGradient(100, 90, 10, 128, 128, 128); g.addColorStop(0, '#FFF1A8'); g.addColorStop(0.6, '#FFC21A'); g.addColorStop(1, '#D98A00');
  x.fillStyle = g; x.beginPath(); x.arc(128, 128, 128, 0, TAU); x.fill();
  x.strokeStyle = '#B86E00'; x.lineWidth = 10; x.beginPath(); x.arc(128, 128, 104, 0, TAU); x.stroke();
  x.fillStyle = '#8A4B00'; x.beginPath(); [[12, -70], [-44, 8], [-4, 8], [-14, 70], [44, -10], [4, -10]].forEach(([a, b], i) => (i ? x.lineTo(128 + a, 128 + b) : x.moveTo(128 + a, 128 + b))); x.closePath(); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function renderBox(px) {
  const { gl, scene, camera, mascot } = studio(px, px, 'hunt5');
  for (let i = 0; i < 100; i++) mascot.update(1 / 60, camera);
  const red = new THREE.MeshPhysicalMaterial({ color: '#E3121B', roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.15 });
  const gold = new THREE.MeshPhysicalMaterial({ color: '#FFC21A', metalness: 0.9, roughness: 0.28, emissive: '#ff9d00', emissiveIntensity: 0.12 });
  const inside = new THREE.MeshBasicMaterial({ color: '#FFD86A', toneMapped: false });
  const B = 2.3, BH = 1.7, T = 0.12, top = -0.35;                // the box: width/depth, height, wall, where its rim is
  const box = new THREE.Group(); box.position.y = top - BH / 2; scene.add(box);
  const wall = (w, h, d, x, y, z, m = red) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, 0.04), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; box.add(o); return o; };
  wall(B, BH, T, 0, 0, B / 2 - T / 2); wall(B, BH, T, 0, 0, -B / 2 + T / 2); wall(T, BH, B, -B / 2 + T / 2, 0, 0); wall(T, BH, B, B / 2 - T / 2, 0, 0); wall(B, T, B, 0, -BH / 2 + T / 2, 0, inside);
  // gold trims: the corners and a band round the rim
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) wall(0.16, BH + 0.02, 0.16, x * (B / 2 - 0.05), 0, z * (B / 2 - 0.05), gold);
  for (const z of [-1, 1]) wall(B + 0.04, 0.14, 0.16, 0, BH / 2 - 0.07, z * (B / 2 - 0.05), gold);
  for (const x of [-1, 1]) wall(0.16, 0.14, B + 0.04, x * (B / 2 - 0.05), BH / 2 - 0.07, 0, gold);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(B * 0.62, BH * 0.72), new THREE.MeshPhysicalMaterial({ map: qTexture(), roughness: 0.35, clearcoat: 0.6 }));
  face.position.set(0, -0.05, B / 2 + 0.002); box.add(face);
  // the lid, blown off up and to the left
  const lid = new THREE.Group(); lid.position.set(-2.0, top + 1.75, -0.6); lid.rotation.set(0.35, 0.3, 0.7); scene.add(lid);
  const lidTop = new THREE.Mesh(new RoundedBoxGeometry(B + 0.2, 0.3, B + 0.2, 4, 0.06), red); lid.add(lidTop);
  const lidBand = new THREE.Mesh(new RoundedBoxGeometry(B + 0.26, 0.12, B + 0.26, 4, 0.04), gold); lidBand.position.y = -0.1; lid.add(lidBand);
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.08, 12, 32), gold); bow.position.y = 0.3; bow.rotation.x = Math.PI / 2 - 0.4; lid.add(bow);
  // the light from inside
  const pl = new THREE.PointLight('#ffcc55', 18, 6, 1.6); pl.position.set(0, top - 0.2, 0); scene.add(pl);
  // Max popping out: his middle at the rim
  mascot.object.position.y = top - 0.95;
  // Sparks coins flying out
  const coinGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.07, 40), coinMat = [new THREE.MeshPhysicalMaterial({ color: '#E8A200', metalness: 0.9, roughness: 0.3 }), new THREE.MeshPhysicalMaterial({ map: coinTexture(), metalness: 0.5, roughness: 0.3, emissive: '#ff9d00', emissiveIntensity: 0.15 })];
  for (const [x, y, z, rx, rz] of [[1.75, 1.25, 0.4, 1.2, -0.6], [2.25, 0.25, 0.2, 1.4, 0.4], [1.4, 2.45, -0.3, 1.5, -0.2], [-1.0, 2.85, 0.2, 0.9, 0.7], [2.5, 1.95, -0.5, 1.3, 0.1], [-2.55, 1.4, 0.3, 1.1, -0.4]]) {
    const c = new THREE.Mesh(coinGeo, [coinMat[0], coinMat[1], coinMat[1]]); c.position.set(x, y + top, z); c.rotation.set(rx, 0, rz); c.castShadow = true; scene.add(c);
  }
  camera.fov = 31; camera.aspect = 1; camera.updateProjectionMatrix();
  camera.position.set(0, 2.6, 11.5); camera.lookAt(0, 0.15, 0); camera.updateMatrixWorld(true);
  mascot.update(1 / 60, camera);
  gl.compile(scene, camera); gl.render(scene, camera);
  return trim(glCopy(gl));
}

/* ------------------------------------------------------------------ the poster */
const out = canvas(W, H), ctx = out.getContext('2d');
const PANELS = [{ x: 40, tint: '#FF7A1A' }, { x: 444, tint: '#FFC21A' }, { x: 848, tint: EPIC }], PW = 382, PT = 196, PB = 736;

const LAYER = q.get('layer'); if (LAYER && LAYER !== 'world') ctx.clearRect(0, 0, W, H); else world();
if (LAYER === 'world') { document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
if (LAYER === 'hook') { top(); document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
if (LAYER?.startsWith('panel')) { const i = +LAYER.slice(5); panel(PANELS[i]); [streakPanel, boxPanel, marketPanel][i](PANELS[i].x); document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
PANELS.forEach(panel);
streakPanel(PANELS[0].x);
boxPanel(PANELS[1].x);
marketPanel(PANELS[2].x);
top();
document.body.appendChild(out);
document.title = 'ready';

/* ------------------------------------------------------------------ background: game-show teal */
function world() {
  const gx = S(635), gy = S(470);
  let g = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.hypot(W, H) * 0.6);
  g.addColorStop(0, '#2AD4CF'); g.addColorStop(0.35, '#0FA3AE'); g.addColorStop(0.7, '#086A80'); g.addColorStop(1, '#043447');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // gold sunburst
  ctx.save(); ctx.translate(gx, gy);
  for (let i = 0; i < 32; i++) {
    const a = i / 32 * TAU, w = (i % 2 ? 0.012 : 0.024) * TAU;
    const rg = ctx.createRadialGradient(0, 0, S(60), 0, 0, S(900)); rg.addColorStop(0, 'rgba(255,226,120,0.28)'); rg.addColorStop(1, 'rgba(255,226,120,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, S(1100), a - w, a + w); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // dot grid
  for (let y = S(20); y < H; y += S(28)) for (let x = S(20); x < W; x += S(28)) { ctx.fillStyle = 'rgba(220,255,250,0.09)'; ctx.beginPath(); ctx.arc(x, y, S(1.7), 0, TAU); ctx.fill(); }
  // confetti
  const COLS = ['#FFE14D', '#FF5A5F', '#FF8303', '#ffffff', '#A855F7', '#5FE3FF'];
  for (let i = 0; i < 90; i++) {
    const x = rnd() * W, y = rnd() * H, s = S(5 + rnd() * 7);
    ctx.save(); ctx.translate(x, y); ctx.rotate(rnd() * TAU); ctx.globalAlpha = 0.55 + rnd() * 0.4; ctx.fillStyle = COLS[i % COLS.length];
    if (i % 3) ctx.fillRect(-s / 2, -s / 4, s, s / 2); else { ctx.beginPath(); ctx.arc(0, 0, s / 2.6, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
}

/* A panel: frosted, tinted with its feature's colour, a bright rim. */
function panel({ x, tint }) {
  const x0 = S(x), y0 = S(PT), w = S(PW), h = S(PB - PT), r = S(30);
  ctx.save();
  ctx.shadowColor = 'rgba(2,30,40,0.45)'; ctx.shadowBlur = S(30); ctx.shadowOffsetY = S(14);
  ctx.fillStyle = 'rgba(4,40,52,0.35)'; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.clip();
  let g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, tint + '66'); g.addColorStop(0.55, tint + '26'); g.addColorStop(1, 'rgba(3,40,55,0.55)');
  ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
  g = ctx.createRadialGradient(x0 + w / 2, y0 + h * 0.42, 0, x0 + w / 2, y0 + h * 0.42, w * 0.7); g.addColorStop(0, tint + '88'); g.addColorStop(1, tint + '00');
  ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = S(2.5); ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.stroke(); ctx.restore();
}

/* the panel's title (the cover style, smaller) and one line under it */
function caption(x, title, line) {
  const cx = S(x + PW / 2);
  ctx.save(); try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const px = S(36), lw = px * 0.16, drop = px * 0.075, base = S(PB - 50);
  ctx.font = `800 ${px}px ${DISPLAY}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  ctx.fillStyle = BROWN; ctx.strokeStyle = BROWN; ctx.lineWidth = lw; ctx.strokeText(title, cx, base + drop); ctx.fillText(title, cx, base + drop);
  ctx.strokeText(title, cx, base); ctx.fillStyle = '#fff'; ctx.fillText(title, cx, base);
  ctx.restore();
  ctx.save(); ctx.font = `700 ${S(16)}px ${BODY}`; ctx.fillStyle = '#E8FFFC'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.shadowColor = 'rgba(2,30,40,0.5)'; ctx.shadowBlur = S(6); ctx.fillText(line, cx, S(PB - 20)); ctx.restore();
}

/* ------------------------------------------------------------------ 1: streaks */
function streakPanel(x) {
  const cx = x + PW / 2;
  // warm pool of light under the flame
  let g = ctx.createRadialGradient(S(cx), S(420), 0, S(cx), S(420), S(170)); g.addColorStop(0, 'rgba(255,150,40,0.6)'); g.addColorStop(1, 'rgba(255,150,40,0)');
  ctx.fillStyle = g; ctx.fillRect(S(x), S(PT), S(PW), S(PB - PT));
  const f = renderFlame(Math.round(S(700))), fh = S(250), fw = fh * f.width / f.height;
  ctx.drawImage(f, S(cx) - fw / 2, S(250), fw, fh);
  // the count, in the flame's heart
  ctx.save(); try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const px = S(96); ctx.font = `800 ${px}px ${DISPLAY}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const by = S(462);
  ctx.fillStyle = '#8A2200'; ctx.strokeStyle = '#8A2200'; ctx.lineWidth = px * 0.14; ctx.strokeText('12', S(cx), by + px * 0.07); ctx.fillText('12', S(cx), by + px * 0.07);
  ctx.strokeText('12', S(cx), by); ctx.fillStyle = '#fff'; ctx.fillText('12', S(cx), by);
  ctx.restore();
  // the week: four days done, today included
  const days = 'MTWTFSS', step = 46, d0 = cx - step * 3;
  for (let i = 0; i < 7; i++) {
    const dx = S(d0 + i * step), dy = S(560), r = S(17), on = i < 4;
    ctx.font = `800 ${S(13)}px ${BODY}`; ctx.textAlign = 'center'; ctx.fillStyle = i === 3 ? '#FFE14D' : 'rgba(232,255,252,0.85)'; ctx.fillText(days[i], dx, S(528));
    if (on) {
      ctx.fillStyle = '#B8460A'; ctx.beginPath(); ctx.arc(dx, dy + S(3), r, 0, TAU); ctx.fill();
      ctx.fillStyle = '#FF8A00'; ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = S(3.4); ctx.lineCap = ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(dx - S(7), dy); ctx.lineTo(dx - S(2), dy + S(5)); ctx.lineTo(dx + S(8), dy - S(5)); ctx.stroke();
    } else { ctx.fillStyle = 'rgba(232,255,252,0.22)'; ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill(); }
  }
  // a streak freeze, tucked in the corner
  if (freeze) {
    const s = S(92); ctx.save(); ctx.translate(S(x + PW - 62), S(PT + 64)); ctx.rotate(0.14);
    ctx.beginPath(); ctx.arc(0, 0, s * 0.37, 0, TAU); ctx.clip(); ctx.drawImage(freeze, -s / 2, -s / 2, s, s); ctx.restore();
    tag('Streak freeze', x + PW - 62, PT + 116, '#38bdf8', 0.06, 12);
  }
  for (const [sx, sy, r] of [[x + 70, 300, 10], [x + 300, 420, 8], [x + 60, 470, 7]]) sparkle(ctx, S(sx), S(sy), S(r));
  caption(x, 'Daily streaks', 'Learn a little every day. Don’t break the chain!');
}

/* ------------------------------------------------------------------ 2: the surprise box */
function boxPanel(x) {
  const cx = x + PW / 2;
  // gold light bursting up out of the box
  ctx.save(); ctx.beginPath(); ctx.roundRect(S(x), S(PT), S(PW), S(PB - PT), S(30)); ctx.clip();
  ctx.translate(S(cx), S(470));
  for (let i = 0; i < 14; i++) {
    const a = -Math.PI / 2 + (i - 6.5) * 0.17, w = 0.05;
    const rg = ctx.createRadialGradient(0, 0, S(20), 0, 0, S(380)); rg.addColorStop(0, 'rgba(255,236,150,0.75)'); rg.addColorStop(1, 'rgba(255,236,150,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, S(420), a - w, a + w); ctx.closePath(); ctx.fill();
  }
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, S(200)); g.addColorStop(0, 'rgba(255,240,170,0.8)'); g.addColorStop(1, 'rgba(255,240,170,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, S(200), 0, TAU); ctx.fill();
  ctx.restore();
  if (LAYER) { tag('LEVEL UP!', cx, PT + 34, RED, -0.04, 14); caption(x, 'Surprise boxes', 'Level up and crack one open.'); return; }
  const b = renderBox(Math.round(S(1000)));
  const bw = S(n('bw', 372)), bh = bw * b.height / b.width;
  ctx.save(); ctx.shadowColor = 'rgba(60,20,0,0.45)'; ctx.shadowBlur = S(26); ctx.shadowOffsetY = S(14);
  ctx.drawImage(b, S(cx) - bw / 2, S(n('by', 650)) - bh, bw, bh); ctx.restore();
  for (const [sx, sy, r] of [[x + 60, 250, 11], [x + 330, 290, 10], [x + 40, 560, 8], [x + 345, 545, 9]]) sparkle(ctx, S(sx), S(sy), S(r));
  tag('LEVEL UP!', cx, PT + 34, RED, -0.04, 14);
  caption(x, 'Surprise boxes', 'Level up and crack one open.');
}

/* ------------------------------------------------------------------ 3: the marketplace */
function marketPanel(x) {
  const cx = x + PW / 2;
  // purple rays and the display stand, like the store's featured slot
  ctx.save(); ctx.beginPath(); ctx.roundRect(S(x), S(PT), S(PW), S(PB - PT), S(30)); ctx.clip(); ctx.translate(S(cx), S(400));
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * TAU, w = 0.07;
    const rg = ctx.createRadialGradient(0, 0, S(40), 0, 0, S(320)); rg.addColorStop(0, 'rgba(216,180,254,0.5)'); rg.addColorStop(1, 'rgba(216,180,254,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, S(340), a - w, a + w); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  const sy = S(598);
  ctx.save(); ctx.translate(S(cx), sy);
  let g = ctx.createLinearGradient(0, -S(10), 0, S(40)); g.addColorStop(0, EPIC); g.addColorStop(1, EPIC_DK);
  ctx.fillStyle = '#4c1d95'; ctx.beginPath(); ctx.ellipse(0, S(26), S(128), S(30), 0, 0, TAU); ctx.fill();
  ctx.fillStyle = g; ctx.fillRect(-S(128), 0, S(256), S(26));
  ctx.fillStyle = '#d8b4fe'; ctx.beginPath(); ctx.ellipse(0, 0, S(128), S(30), 0, 0, TAU); ctx.fill();
  g = ctx.createRadialGradient(0, 0, 0, 0, 0, S(120)); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, S(118), S(26), 0, 0, TAU); ctx.fill();
  ctx.restore();
  if (nikolas) { const nh = S(330); ctx.save(); ctx.shadowColor = 'rgba(40,0,80,0.45)'; ctx.shadowBlur = S(20); ctx.shadowOffsetY = S(8); ctx.drawImage(nikolas, S(cx) - nh / 2, sy - nh + S(14), nh, nh); ctx.restore(); }
  // the price, the rarity, NEW
  price(cx + 92, 545, '1,500');
  tag('EPIC', x + 64, PT + 40, EPIC, -0.06, 15);
  tag('NEW!', x + PW - 58, PT + 42, RED, 0.12, 15);
  for (const [sx, sy2, r] of [[x + 50, 330, 9], [x + 335, 300, 11], [x + 60, 520, 8]]) sparkle(ctx, S(sx), S(sy2), S(r));
  caption(x, 'Marketplace', 'Spend Sparks on new characters.');
}

function tag(t, x, y, bg, rot, px) {
  ctx.save(); ctx.translate(S(x), S(y)); ctx.rotate(rot);
  ctx.font = `800 ${S(px)}px ${BODY}`; ctx.letterSpacing = `${S(0.8)}px`;
  const w = ctx.measureText(t).width + S(26), h = S(px * 2.1);
  ctx.fillStyle = BROWN; ctx.beginPath(); ctx.roundRect(-w / 2 + S(3), -h / 2 + S(4), w, h, h / 2); ctx.fill();
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, S(1), S(1));
  ctx.restore();
}
function price(x, y, t) {
  ctx.save(); ctx.translate(S(x), S(y)); ctx.rotate(-0.06);
  ctx.font = `800 ${S(22)}px ${BODY}`;
  const w = ctx.measureText(t).width + S(64), h = S(46);
  ctx.fillStyle = BROWN; ctx.beginPath(); ctx.roundRect(-w / 2 + S(4), -h / 2 + S(5), w, h, h / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
  const ix = -w / 2 + S(24), s = S(1);
  ctx.fillStyle = GOLD; ctx.strokeStyle = '#C98A00'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.arc(ix, 0, 13 * s, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7a4a00'; ctx.beginPath(); [[2, -8], [-5, 1], [0, 1], [-2, 8], [5, -1], [0, -1]].forEach(([a, b], i) => (i ? ctx.lineTo(ix + a * s, b * s) : ctx.moveTo(ix + a * s, b * s))); ctx.closePath(); ctx.fill();
  ctx.fillStyle = BROWN; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(t, ix + S(20), S(1));
  ctx.restore();
}

/* ------------------------------------------------------------------ the top: logo, headline, call to action */
function top() {
  logo(40, 62);
  const LINES = [['Feels like playing.', '#ffffff'], ['Actually learning.', YELLOW]];
  ctx.save(); try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const px = S(n('hpx', 66)), lw = px * 0.16, drop = px * 0.075;
  ctx.font = `800 ${px}px ${DISPLAY}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  LINES.forEach(([t, col], i) => {
    const base = S(86 + i * 74), cx = S(635);
    ctx.fillStyle = BROWN; ctx.strokeStyle = BROWN; ctx.lineWidth = lw; ctx.strokeText(t, cx, base + drop); ctx.fillText(t, cx, base + drop);
    ctx.strokeText(t, cx, base); ctx.fillStyle = col; ctx.fillText(t, cx, base);
  });
  ctx.restore();
  // call to action, top right
  const bw = cta('Start learning', 1230, 40);
  ctx.save(); ctx.font = `800 ${S(17)}px ${BODY}`; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(2,30,40,0.5)'; ctx.shadowBlur = S(6); ctx.fillText('stemgrid.in', S(1230) - bw / 2, S(128)); ctx.restore();
}

function logo(x, y) {
  if (q.has('nologo')) return;
  const ph = S(62), iw = ph - S(12), fpx = S(30);
  ctx.save(); ctx.font = `800 ${fpx}px ${DISPLAY}`; try { ctx.fontStretch = 'semi-condensed'; } catch {}
  ctx.letterSpacing = `${-0.02 * fpx}px`;
  const sw = ctx.measureText('Stem').width, tw = sw + ctx.measureText('Grid').width, pw = iw + tw + S(40), x0 = S(x), y0 = S(y) - ph / 2;
  ctx.fillStyle = 'rgba(2,30,40,0.35)'; ctx.beginPath(); ctx.roundRect(x0 + S(5), y0 + S(6), pw, ph, ph / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x0, y0, pw, ph, ph / 2); ctx.fill();
  if (logoImg) { ctx.save(); ctx.beginPath(); ctx.arc(x0 + S(6) + iw / 2, S(y), iw / 2, 0, TAU); ctx.clip(); ctx.drawImage(logoImg, x0 + S(6), S(y) - iw / 2, iw, iw); ctx.restore(); }
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillStyle = BROWN; ctx.fillText('Stem', x0 + iw + S(18), S(y) + S(1));
  ctx.fillStyle = ORANGE; ctx.fillText('Grid', x0 + iw + S(18) + sw, S(y) + S(1));
  ctx.restore();
}

/* white button, right-aligned at x; returns its width */
function cta(t, xr, y) {
  ctx.save(); ctx.font = `800 ${S(18)}px ${BODY}`; ctx.letterSpacing = `${S(0.3)}px`;
  const w = ctx.measureText(t).width + S(80), h = S(52), x0 = S(xr) - w;
  ctx.fillStyle = BROWN; ctx.beginPath(); ctx.roundRect(x0 + S(4), S(y) + S(6), w, h, S(16)); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x0, S(y), w, h, S(16)); ctx.fill();
  ctx.fillStyle = '#0B7F8C'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(t, x0 + S(24), S(y) + h / 2 + S(1));
  const ax = x0 + w - S(36), ay = S(y) + h / 2;
  ctx.strokeStyle = '#0B7F8C'; ctx.lineWidth = S(3.2); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(ax - S(8), ay); ctx.lineTo(ax + S(9), ay); ctx.moveTo(ax + S(2), ay - S(7)); ctx.lineTo(ax + S(9), ay); ctx.lineTo(ax + S(2), ay + S(7)); ctx.stroke();
  ctx.restore();
  return w;
}
