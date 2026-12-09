// The fourth Product Hunt image (landscape, 1270 × 760): learn on any screen. The hook on the left; a 3D laptop on the
// right whose screen is a browser window (tab, stemgrid.in in the address bar) showing the real desktop /learn (from
// /dev/learn at 1280 × 800, 2×, with the Simulator links hidden: we don't sell it yet); Max sitting on the top edge
// of the laptop's lid, legs dangling, waving. StemGrid red world with glowing outlines of a laptop, a tablet and a phone.
// Built by build-logo.mjs into hunt4.html; screenshot with make-poster.sh:
//   PAGE=hunt4 SIZE=1270x760 OUT=~/Documents/Socials/ProductHunt NAME=… ./make-poster.sh '&screen=<file url of a 2560 × 1600 desktop screenshot>'
// Tuning: &lyaw= &lpitch= (laptop turn), &lx= &ly= &lh= (laptop box), &mx= &my= &mh= (Max's box)
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EMOTIONS, rest } from './emotions.js';
import { studio, sparkle, sticker, TAU } from './art.js';
import { canvas, trim, glCopy } from './hunt-kit.js';
import { createMascot } from './mascot.js';

const q = new URLSearchParams(location.search);
const n = (k, d) => +(q.get(k) ?? d);
const W = n('w', 2540), H = n('h', 1520), u = W / 1270, S = v => v * u;
const BROWN = '#24150C', YELLOW = '#FFE14D', ORANGE = '#FF8303', RED = '#E3121B', CREAM = '#FFE9D6';
const DISPLAY = '"Bricolage Grotesque", system-ui, sans-serif', BODY = '"Plus Jakarta Sans", system-ui, sans-serif';

const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const [shot, logoImg] = await Promise.all([load(q.get('screen') || 'screen.png'), load('../../logos/max-sun-512.png')]);
await Promise.all([`800 100px ${DISPLAY}`, `800 100px ${BODY}`, `700 100px ${BODY}`, `600 100px ${BODY}`].map(f => document.fonts.load(f)));

/* ------------------------------------------------------------------ the laptop's screen: a browser window round the app */
function screenTexture() {
  const SW = 2560, BAR = 104, SH = 1600 + BAR, c = canvas(SW, SH), x = c.getContext('2d');
  x.fillStyle = '#ECEEF2'; x.fillRect(0, 0, SW, BAR);
  // traffic lights
  [['#FF5F57', 44], ['#FEBC2E', 84], ['#28C840', 124]].forEach(([col, cx]) => { x.fillStyle = col; x.beginPath(); x.arc(cx, BAR / 2, 13, 0, TAU); x.fill(); });
  // the tab
  x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(180, 16, 420, BAR - 16 + 20, 18); x.fill();
  if (logoImg) { x.save(); x.beginPath(); x.arc(220, BAR / 2 + 6, 18, 0, TAU); x.clip(); x.drawImage(logoImg, 202, BAR / 2 - 12, 36, 36); x.restore(); }
  x.fillStyle = '#2A2F3A'; x.font = `700 28px ${BODY}`; x.textBaseline = 'middle'; x.fillText('StemGrid · Learn', 252, BAR / 2 + 7);
  x.strokeStyle = '#8A91A0'; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(560, BAR / 2 - 2); x.lineTo(574, BAR / 2 + 12); x.moveTo(574, BAR / 2 - 2); x.lineTo(560, BAR / 2 + 12); x.stroke();
  // the address bar
  x.fillStyle = '#ffffff'; x.strokeStyle = '#D9DCE3'; x.lineWidth = 2; x.beginPath(); x.roundRect(760, 20, 1040, BAR - 40, (BAR - 40) / 2); x.fill(); x.stroke();
  x.strokeStyle = '#5B6372'; x.lineWidth = 3.5; x.beginPath(); x.roundRect(796, BAR / 2 - 4, 22, 18, 4); x.stroke(); x.beginPath(); x.arc(807, BAR / 2 - 5, 7, Math.PI, 0); x.stroke();
  x.fillStyle = '#1B2130'; x.font = `600 30px ${BODY}`; x.fillText('stemgrid.in', 836, BAR / 2 + 1);
  const dw = x.measureText('stemgrid.in').width; x.fillStyle = '#8A91A0'; x.fillText('/learn', 836 + dw, BAR / 2 + 1);
  x.fillStyle = '#D9DCE3'; x.fillRect(0, BAR - 2, SW, 2);
  if (shot) x.drawImage(shot, 0, BAR, SW, 1600);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return { t, aspect: SW / SH };
}

function keyboardTexture() {
  const c = canvas(1600, 1000), x = c.getContext('2d');
  x.fillStyle = '#C9CDD4'; x.fillRect(0, 0, 1600, 1000);
  // keyboard well
  x.fillStyle = '#B5BAC2'; x.beginPath(); x.roundRect(110, 60, 1380, 520, 20); x.fill();
  const rows = [14, 14, 13, 12, 11], kh = 82, gap = 14;
  rows.forEach((k, r) => {
    const kw = (1340 - gap * (k - 1)) / k;
    for (let i = 0; i < k; i++) {
      x.fillStyle = '#1E2229'; x.beginPath(); x.roundRect(130 + i * (kw + gap), 80 + r * (kh + gap) * 1.02, kw, kh, 12); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.06)'; x.beginPath(); x.roundRect(134 + i * (kw + gap), 82 + r * (kh + gap) * 1.02, kw - 8, kh * 0.4, 10); x.fill();
    }
  });
  // the trackpad
  x.fillStyle = '#BEC3CA'; x.strokeStyle = '#AEB3BB'; x.lineWidth = 4; x.beginPath(); x.roundRect(520, 640, 560, 330, 26); x.fill(); x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}

/* the drawn area of a transparent canvas: [x0, y0, x1, y1] */
function bbox(c) {
  const d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data;
  let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return [x0, y0, x1, y1];
}
const crop = (c, [x0, y0, x1, y1]) => { const o = canvas(x1 - x0 + 1, y1 - y0 + 1); o.getContext('2d').drawImage(c, -x0, -y0); return o; };

/* ------------------------------------------------------------------ the 3D laptop, and Max sitting on its lid */
function renderLaptop(px) {
  const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  gl.setPixelRatio(1); gl.setSize(px, px, false); gl.toneMapping = THREE.NeutralToneMapping; gl.setClearColor(0, 0);
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(gl);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture; scene.environmentIntensity = 0.9;
  const key = new THREE.DirectionalLight('#ffffff', 2.2); key.position.set(-3, 5, 5);
  const warm = new THREE.DirectionalLight('#ffc2a0', 1.2); warm.position.set(4, 2, -2);
  scene.add(new THREE.HemisphereLight('#ffffff', '#c8b0a8', 0.8), key, warm);

  const { t: screenTex, aspect } = screenTexture();
  const DW = 3.0, DH = DW / aspect, BZ = 0.07, LW = DW + BZ * 2, LH = DH + BZ * 2 + 0.06, T = 0.05;
  const alu = new THREE.MeshPhysicalMaterial({ color: '#C3C7CE', metalness: 0.85, roughness: 0.32, clearcoat: 0.3 });
  const laptop = new THREE.Group(); scene.add(laptop);
  // the base, its keyboard on top
  const BD = 2.15, base = new THREE.Mesh(new RoundedBoxGeometry(LW, 0.09, BD, 6, 0.04), alu); base.position.set(0, -0.045, BD / 2); laptop.add(base);
  const kb = new THREE.Mesh(new THREE.PlaneGeometry(LW - 0.1, BD - 0.1), new THREE.MeshStandardMaterial({ map: keyboardTexture(), roughness: 0.6, metalness: 0.2 }));
  kb.rotation.x = -Math.PI / 2; kb.position.set(0, 0.0015, BD / 2); laptop.add(kb);
  // the lid, hinged at the back edge of the base, opened a little past upright
  const lid = new THREE.Group(); lid.rotation.x = -n('open', 0.2); laptop.add(lid);
  const shell = new THREE.Mesh(new RoundedBoxGeometry(LW, LH, T, 6, 0.024), alu); shell.position.set(0, LH / 2, -T / 2); lid.add(shell);
  const bezel = new THREE.Mesh(new RoundedBoxGeometry(LW - 0.01, LH - 0.01, 0.004, 4, 0.002), new THREE.MeshPhysicalMaterial({ color: '#08090b', roughness: 0.08, clearcoat: 1 }));
  bezel.position.set(0, LH / 2, 0.002); lid.add(bezel);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(DW, DH), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }));
  scr.position.set(0, BZ + 0.06 + DH / 2, 0.0045); lid.add(scr);
  // a faint sheen across the glass
  const sc = canvas(512, 512), sx = sc.getContext('2d'), sg = sx.createLinearGradient(0, 0, 512, 512);
  sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.25, 'rgba(255,255,255,0.12)'); sg.addColorStop(0.4, 'rgba(255,255,255,0)'); sx.fillStyle = sg; sx.fillRect(0, 0, 512, 512);
  const sheen = new THREE.Mesh(new THREE.PlaneGeometry(LW - 0.02, LH - 0.02), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  sheen.position.set(0, LH / 2, 0.006); lid.add(sheen);

  laptop.rotation.set(0, n('lyaw', -0.3), 0);
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  const look = new THREE.Vector3(0, LH * 0.72, BD * 0.3);
  camera.position.set(0, LH * 0.72 + n('camy', 0.9), BD * 0.3 + 9.6); camera.lookAt(look); camera.updateMatrixWorld(true);

  // Max, sitting on the lid's top edge towards the right, turned back to face the camera
  const mascot = createMascot(); mascot.theme('orange', true); mascot.set('hunt4', true);
  const seat = new THREE.Group(); seat.position.set(LW * n('sx', 0.24), LH + n('seat', -0.02), -T / 2 + n('sz', 0.02)); lid.add(seat);
  seat.rotation.set(-lid.rotation.x, -laptop.rotation.y + n('mry2', -0.05), 0);
  mascot.object.scale.setScalar(n('ms', 0.62)); seat.add(mascot.object);
  for (let i = 0; i < 100; i++) mascot.update(1 / 60, camera);
  mascot.object.traverse(o => { if (o.isMesh) o.castShadow = true; });

  mascot.object.visible = false; gl.render(scene, camera); const L = glCopy(gl);
  mascot.object.visible = true; laptop.children.forEach(c => { if (c !== lid) c.visible = false; }); lid.children.forEach(c => { if (c !== seat) c.visible = false; });
  gl.render(scene, camera); const M = glCopy(gl);
  const a = bbox(L), b = bbox(M), box = [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
  return { laptop: crop(L, box), max: crop(M, box) };
}

/* ------------------------------------------------------------------ Max: sitting on the edge, legs dangling, waving */
EMOTIONS.push({ id: 'hunt4', face: { eyes: 'arc', mouth: 'open' }, fx: [],
  pose: () => ({ ...rest(), ry: 0, tp: [0, n('sink', -0.32), -0.06], t: [0.06, 0, 0.02], h: [-0.02, n('hy', -0.12), n('tilt', 0.1)],
    rh: [0.86, 0.86, 0.4], re: [1, -1.3, 0], lh: [-0.68, -0.1, 0.18], le: [-1, 0, -0.2],
    lf: [-0.26, n('fy', -0.2), n('fz', 0.5)], rf: [0.28, n('fy', -0.2) - 0.12, n('fz', 0.5) - 0.04], lfr: [-0.35, -0.15, 0], rfr: [0.1, 0.2, 0],
    lk: [-0.2, 0.5, 1], rk: [0.2, 0.5, 1] }) });

/* ------------------------------------------------------------------ the poster */
const out = canvas(W, H), ctx = out.getContext('2d');

const LAYER = q.get('layer'); if (LAYER === 'hook') ctx.clearRect(0, 0, W, H); else world();
if (LAYER === 'world') { document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
if (LAYER === 'hook') { hook(); document.body.appendChild(out); document.title = 'ready'; await new Promise(() => {}); }
const { laptop: lap, max: maxLayer } = renderLaptop(Math.round(S(1300)));
const LHh = S(n('lh', 715)), k = LHh / lap.height, LWw = lap.width * k, LX = S(n('lx', 880)) - LWw / 2, LY = S(n('ly', 386)) - LHh / 2;
ctx.save(); ctx.shadowColor = 'rgba(60,0,5,0.55)'; ctx.shadowBlur = S(60); ctx.shadowOffsetY = S(34);
ctx.drawImage(lap, LX, LY, LWw, LHh); ctx.restore();
ctx.drawImage(lap, LX, LY, LWw, LHh);
// Max from the same camera, drawn on top with the brand's white sticker outline
const ml = canvas(Math.round(LWw), Math.round(LHh)); ml.getContext('2d').drawImage(maxLayer, 0, 0, ml.width, ml.height);
sticker(ctx, ml, S(5), S(20), LX, LY);
bubble('See you on any screen!', n('bx', 720), n('by', 50));

hook();
document.body.appendChild(out);
document.title = 'ready';

/* ------------------------------------------------------------------ background: StemGrid red, every screen in outline */
function world() {
  const gx = S(880), gy = S(380);
  let g = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.hypot(W, H) * 0.62);
  g.addColorStop(0, '#FF4A4F'); g.addColorStop(0.3, '#E3121B'); g.addColorStop(0.7, '#A80B12'); g.addColorStop(1, '#5E0509');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // a soft spotlight behind the laptop
  g = ctx.createRadialGradient(gx, gy, 0, gx, gy, S(480)); g.addColorStop(0, 'rgba(255,220,190,0.35)'); g.addColorStop(1, 'rgba(255,220,190,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // cream dot grid, stronger at the edges
  for (let y = S(20); y < H; y += S(28)) for (let x = S(20); x < W; x += S(28)) {
    const d = Math.min(1, Math.hypot(x - gx, y - gy) / S(760));
    ctx.fillStyle = `rgba(255,225,200,${0.05 + 0.16 * d})`; ctx.beginPath(); ctx.arc(x, y, S(1.8), 0, TAU); ctx.fill();
  }
  // glowing outlines: a tablet, a phone and a laptop, floating like blueprints
  outline('tablet', 590, 120, 0.9, -0.18);
  outline('phone', 1210, 590, 1.0, 0.22);
  outline('phone', 560, 640, 0.7, -0.3);
  outline('laptop', 1180, 250, 0.55, 0.12);
  for (const [x, y, r] of [[640, 40, 11], [1250, 160, 10], [520, 300, 8], [1010, 730, 11], [40, 720, 9], [700, 470, 7]]) sparkle(ctx, S(x), S(y), S(r));
}

function outline(kind, x, y, s, rot) {
  ctx.save(); ctx.translate(S(x), S(y)); ctx.rotate(rot); const k = S(s);
  ctx.strokeStyle = 'rgba(255,230,205,0.5)'; ctx.lineWidth = S(2.5); ctx.shadowColor = 'rgba(255,220,190,0.8)'; ctx.shadowBlur = S(10); ctx.lineJoin = 'round';
  if (kind === 'phone') { ctx.beginPath(); ctx.roundRect(-30 * k, -60 * k, 60 * k, 120 * k, 12 * k); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-10 * k, -53 * k, 20 * k, 5 * k, 3 * k); ctx.stroke(); }
  if (kind === 'tablet') { ctx.beginPath(); ctx.roundRect(-62 * k, -82 * k, 124 * k, 164 * k, 12 * k); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -74 * k, 2.5 * k, 0, TAU); ctx.stroke(); }
  if (kind === 'laptop') { ctx.beginPath(); ctx.roundRect(-80 * k, -55 * k, 160 * k, 100 * k, 8 * k); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-100 * k, 50 * k); ctx.lineTo(100 * k, 50 * k); ctx.lineTo(90 * k, 60 * k); ctx.lineTo(-90 * k, 60 * k); ctx.closePath(); ctx.stroke(); }
  ctx.restore();
}

/* ------------------------------------------------------------------ Max's speech bubble (tail to the right, towards him) */
function bubble(text, x, y) {
  ctx.save(); ctx.font = `800 ${S(22)}px ${BODY}`;
  const w = ctx.measureText(text).width + S(44), h = S(54), x0 = S(x) - w / 2, y0 = S(y) - h / 2;
  ctx.fillStyle = BROWN; ctx.beginPath(); ctx.roundRect(x0 + S(5), y0 + S(6), w, h, h / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, h / 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x0 + w - S(70), y0 + h - S(2)); ctx.lineTo(x0 + w - S(40), y0 + h + S(22)); ctx.lineTo(x0 + w - S(36), y0 + h - S(2)); ctx.fill();
  ctx.fillStyle = BROWN; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, S(x), S(y) + S(1));
  ctx.restore();
}

/* ------------------------------------------------------------------ the hook, left */
function hook() {
  const L = 64;
  logo(L, 86);

  const LINES = [[['Learn on', 0]], [['any screen.', 1]]];
  ctx.save(); ctx.fontKerning = 'normal'; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const widthAt = (line, px) => { ctx.font = `800 ${px}px ${DISPLAY}`; return line.reduce((w, [t]) => w + ctx.measureText(t).width, 0); };
  const px = Math.min(S(96), S(440) / (Math.max(...LINES.map(l => widthAt(l, 100))) / 100));
  const lw = px * 0.16, drop = px * 0.075, step = px * 0.94;
  let base = S(178) + px * 0.72;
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

  ctx.font = `600 ${S(20)}px ${BODY}`; ctx.fillStyle = CREAM; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  ctx.save(); ctx.shadowColor = 'rgba(60,0,5,0.4)'; ctx.shadowBlur = S(8); ctx.shadowOffsetY = S(2);
  ['Laptop, tablet or phone. Open stemgrid.in', 'and pick up right where you left off.'].forEach((t, i) => ctx.fillText(t, S(L), below + S(46 + i * 30)));
  ctx.restore();

  let cx = L, cy = below / u + 140;
  for (const [icon, t] of [[globeIcon, 'Works in any browser'], [boltIcon, 'Nothing to install'], [syncIcon, 'Progress syncs everywhere']]) {
    ctx.font = `700 ${S(16)}px ${BODY}`;
    const w = (ctx.measureText(t).width + S(62)) / u;
    if (cx + w > 560) { cx = L; cy += 56; }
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
  ctx.fillStyle = 'rgba(60,0,5,0.35)'; ctx.beginPath(); ctx.roundRect(x0 + S(5), y0 + S(6), pw, ph, ph / 2); ctx.fill();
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
  ctx.fillStyle = 'rgba(60,0,5,0.3)'; ctx.beginPath(); ctx.roundRect(S(x) + S(3), S(y) - h / 2 + S(4), w, h, h / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(S(x), S(y) - h / 2, w, h, h / 2); ctx.fill();
  icon(S(x) + S(24), S(y));
  ctx.fillStyle = BROWN; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(t, S(x) + S(44), S(y) + S(1));
  ctx.restore();
  return x + w / u;
}
function globeIcon(x, y) {
  ctx.save(); ctx.translate(x, y); const s = S(1);
  ctx.fillStyle = '#2B8CFF'; ctx.beginPath(); ctx.arc(0, 0, 12 * s, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6 * s;
  ctx.beginPath(); ctx.ellipse(0, 0, 5 * s, 10 * s, 0, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-10 * s, 0); ctx.lineTo(10 * s, 0); ctx.moveTo(-8 * s, -5 * s); ctx.lineTo(8 * s, -5 * s); ctx.moveTo(-8 * s, 5 * s); ctx.lineTo(8 * s, 5 * s); ctx.stroke();
  ctx.restore();
}
function boltIcon(x, y) {
  ctx.save(); ctx.translate(x, y); const s = S(1);
  ctx.fillStyle = ORANGE; ctx.beginPath(); ctx.arc(0, 0, 12 * s, 0, TAU); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); [[2, -8], [-5, 1], [0, 1], [-2, 8], [5, -1], [0, -1]].forEach(([a, b], i) => (i ? ctx.lineTo(a * s, b * s) : ctx.moveTo(a * s, b * s))); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function syncIcon(x, y) {
  ctx.save(); ctx.translate(x, y); const s = S(1);
  ctx.fillStyle = '#22B04B'; ctx.beginPath(); ctx.arc(0, 0, 12 * s, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = 2.2 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, 6.5 * s, -2.6, -0.3); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 6.5 * s, 0.55, 2.85); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(7.5 * s, -5 * s); ctx.lineTo(6.6 * s, 0.6 * s); ctx.lineTo(2.2 * s, -2.6 * s); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-7.5 * s, 5 * s); ctx.lineTo(-6.6 * s, -0.6 * s); ctx.lineTo(-2.2 * s, 2.6 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function cta(t, x, y) {
  ctx.save(); ctx.font = `800 ${S(19)}px ${BODY}`; ctx.letterSpacing = `${S(0.3)}px`;
  const w = ctx.measureText(t).width + S(84), h = S(54);
  ctx.fillStyle = BROWN; ctx.beginPath(); ctx.roundRect(S(x) + S(4), S(y) + S(6), w, h, S(16)); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(S(x), S(y), w, h, S(16)); ctx.fill();
  ctx.fillStyle = RED; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(t, S(x) + S(26), S(y) + h / 2 + S(1));
  const ax = S(x) + w - S(38), ay = S(y) + h / 2;
  ctx.strokeStyle = RED; ctx.lineWidth = S(3.2); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(ax - S(8), ay); ctx.lineTo(ax + S(9), ay); ctx.moveTo(ax + S(2), ay - S(7)); ctx.lineTo(ax + S(9), ay); ctx.lineTo(ax + S(2), ay + S(7)); ctx.stroke();
  ctx.restore();
  return w;
}
