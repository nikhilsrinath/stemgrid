// "Max is coming to save the world": the dark, cinematic teaser poster (1080 × 1350).
//   Max huge and cropped on the left, in his shades, lit from behind so his face sits in shadow;
//   a deep brand-orange backdrop with diagonal streaks and flying sparks; the headline bottom right.
// Built by build-logo.mjs into coming.html; render it with:
//   node build-logo.mjs && PAGE=coming NAME=max-is-coming ./make-poster.sh
// Tuning: &mh= &mx= &my= (Max's height, centre, top), &dark= (shadow over his face, 0..1), &hpx= (headline size)
import * as THREE from 'three';
import { EMOTIONS, rest } from './emotions.js';
import { studio, sparkle, bolt, TAU } from './art.js';
import { canvas, trim, glCopy } from './hunt-kit.js';

const q = new URLSearchParams(location.search);
const n = (k, d) => +(q.get(k) ?? d);
const W = n('w', 2160), H = n('h', 2700), u = W / 1080, S = v => v * u;
const BRAND = '#FF8303', BROWN = '#24150C', YELLOW = '#FFE14D';
const DISPLAY = '"Bricolage Grotesque", system-ui, sans-serif';

const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
// the website's logo (apps/stemgrid/src/ui/BrandLogo.tsx): Max's head, flat, beside the "stemgrid" wordmark
const HEAD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 56" width="640" height="560"><g stroke="#2B1405" stroke-width="3" stroke-linecap="round"><path d="M20 13 18 6M44 13l2-7"/></g><circle cx="17.5" cy="5" r="3.6" fill="#2B1405"/><circle cx="46.5" cy="5" r="3.6" fill="#2B1405"/><rect x="1" y="23" width="10" height="18" rx="5" fill="#2B1405"/><rect x="53" y="23" width="10" height="18" rx="5" fill="#2B1405"/><rect x="5" y="11" width="54" height="43" rx="19" fill="#FF8303"/><rect x="12" y="19" width="40" height="27" rx="11.5" fill="#1A0D05"/><path d="M19.5 32.5a5 5 0 0 1 9 0M35.5 32.5a5 5 0 0 1 9 0" fill="none" stroke="#FFE68F" stroke-width="3.2" stroke-linecap="round"/><path d="M28 37h8c0 5-8 5-8 0z" fill="#FFB84A"/></svg>`;
const headImg = await load('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(HEAD));
await document.fonts.load(`800 100px ${DISPLAY}`);

/* ------------------------------------------------------------------ Max: shades on, arms crossed, chin down, determined */
EMOTIONS.push({ id: 'coming', face: { eyes: 'none', mouth: 'flat' }, props: ['glasses'], fx: [],
  pose: () => ({ ...rest(), ry: n('mry', 0.3), rz: 0.02, t: [0.04, 0.05, 0.01], h: [n('hx', 0.12), n('hry', 0.06), 0.04],
    lh: [0.2, 0.3, 0.46], rh: [-0.22, 0.36, 0.56], le: [-1, -1.1, 0.6], re: [1, -1.1, 0.7],
    lf: [-0.28, 0.12, 0.09], rf: [0.28, 0.12, 0.09], rfr: [-0.12, 0.3, 0] }) });

function renderMax(px) {
  const { gl, scene, camera, mascot } = studio(px, px, 'coming');
  // relight: almost no front light, a hot orange rim from behind-right, a cool kick from behind-left
  scene.environmentIntensity = n('env', 0.1);
  scene.traverse(o => {
    if (o.isHemisphereLight) o.intensity = n('hemi', 0.14);
    if (o.isDirectionalLight) o.intensity = 0;
  });
  const rim = new THREE.DirectionalLight('#ff9a3c', n('rim', 11)); rim.position.set(4, 2.2, -2.5);
  const top = new THREE.DirectionalLight('#ffd08a', n('top', 0.7)); top.position.set(1.5, 5, 0.5);
  const kick = new THREE.DirectionalLight('#ff5a1f', n('kick', 3)); kick.position.set(-4, 1, -3);
  const fill = new THREE.DirectionalLight('#ffb070', n('fill', 0.35)); fill.position.set(2, 0.5, 5);
  scene.add(rim, top, kick, fill);
  for (let i = 0; i < 100; i++) mascot.update(1 / 60, camera);
  camera.fov = 24; camera.aspect = 1; camera.updateProjectionMatrix();
  camera.position.set(0, 0.2, 10); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(true);
  mascot.update(1 / 60, camera);
  gl.compile(scene, camera); gl.render(scene, camera);
  return trim(glCopy(gl));
}

/* ------------------------------------------------------------------ the picture */
const out = canvas(W, H), ctx = out.getContext('2d');
background();

// Max, far bigger than the frame: his head and shoulders fill the left, his feet run off the bottom
const m = renderMax(Math.round(S(1500)));
const MH = S(n('mh', 1400)), mw = m.width * MH / m.height;
const mx = S(n('mx', 360)) - mw / 2, my = S(n('my', 20));
const mc = canvas(Math.round(mw), Math.round(MH)), mctx = mc.getContext('2d');
mctx.drawImage(m, 0, 0, mc.width, mc.height);
// shadow over his face and front, leaving the rim on his right edge lit
mctx.globalCompositeOperation = 'source-atop';
const D = n('dark', 0.92);
let g = mctx.createLinearGradient(S(n('d0', 200)) - mx, 0, S(n('d1', 880)) - mx, S(120));   // in poster x: full shadow left of d0, none past d1
g.addColorStop(0, `rgba(12,4,2,${D})`); g.addColorStop(0.45, `rgba(12,4,2,${D * 0.8})`); g.addColorStop(0.78, `rgba(12,4,2,${D * 0.3})`); g.addColorStop(1, 'rgba(12,4,2,0)');
mctx.fillStyle = g; mctx.fillRect(0, 0, mc.width, mc.height);
g = mctx.createLinearGradient(0, 0, 0, mc.height);
g.addColorStop(0, 'rgba(10,3,1,0.35)'); g.addColorStop(0.25, 'rgba(10,3,1,0)'); g.addColorStop(0.55, 'rgba(10,3,1,0.1)'); g.addColorStop(0.85, `rgba(10,3,1,${n('bshade', 0.2)})`);
mctx.fillStyle = g; mctx.fillRect(0, 0, mc.width, mc.height);
// only the head: the body fades out below the chin (neck = fraction of Max's height)
mctx.globalCompositeOperation = 'destination-out';
const NK = n('neck', 0.8), BODY = n('body', 1);   // fade starts at NK; BODY = how much of the lower body is left
g = mctx.createLinearGradient(0, mc.height * NK, 0, mc.height);
g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, `rgba(0,0,0,${1 - BODY})`); g.addColorStop(1, `rgba(0,0,0,${Math.min(1, 1.2 - BODY)})`);
mctx.fillStyle = g; mctx.fillRect(0, mc.height * NK, mc.width, mc.height);
mctx.globalCompositeOperation = 'source-over';
ctx.save(); ctx.shadowColor = 'rgba(255,120,30,0.35)'; ctx.shadowBlur = S(60); ctx.drawImage(mc, mx, my); ctx.restore();

// flying shards in front of him too, so he sits inside the scene
shards(18, 0.9, 7);
// a dark floor so the text reads
g = ctx.createLinearGradient(0, H * 0.55, 0, H);
g.addColorStop(0, 'rgba(8,2,0,0)'); g.addColorStop(0.6, 'rgba(8,2,0,0.55)'); g.addColorStop(1, 'rgba(8,2,0,0.9)');
ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

logo(n('lx', 880), n('ly', 74));   // top right, clear of the antennae
const below = headline(n('hy', 1000));
footer(below);

document.body.appendChild(out);
document.title = 'ready';

/* ------------------------------------------------------------------ deep orange, a glow behind Max, diagonal streaks */
function background() {
  let g = ctx.createRadialGradient(S(760), S(520), 0, S(760), S(520), W * 1.1);
  g.addColorStop(0, '#ff8a1c'); g.addColorStop(0.25, '#e8571a'); g.addColorStop(0.55, '#8a2408'); g.addColorStop(1, '#1c0702');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // the plate's holes, faint
  const step = S(30), r = step * 0.11;
  for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) {
    const d = Math.hypot(x - S(760), y - S(520)) / W;
    ctx.fillStyle = `rgba(255,200,150,${Math.max(0, 0.14 - d * 0.12)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
  // diagonal speed streaks, top right to bottom left
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  ctx.save(); ctx.translate(S(700), S(560)); ctx.rotate(-0.55);
  for (let i = 0; i < 140; i++) {
    const y = (rnd() - 0.5) * S(1300), x = (rnd() - 0.3) * S(1400), len = S(120 + rnd() * 520), th = S(1 + rnd() * 5);
    const a = 0.05 + rnd() * 0.22;
    const sg = ctx.createLinearGradient(x, 0, x + len, 0);
    sg.addColorStop(0, 'rgba(255,170,90,0)'); sg.addColorStop(0.5, `rgba(255,190,110,${a})`); sg.addColorStop(1, 'rgba(255,170,90,0)');
    ctx.fillStyle = sg; ctx.fillRect(x, y, len, th);
  }
  ctx.restore();
  shards(70, 0.55, 3);
  // vignette
  g = ctx.createRadialGradient(W / 2, H * 0.45, W * 0.35, W / 2, H * 0.45, W * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,2,0,0.6)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // electricity at the edges of the glow
  bolt(ctx, S(980), S(470), S(70), -0.35); bolt(ctx, S(640), S(250), S(46), 0.3);
  for (const [x, y, r] of [[900, 300, 14], [1010, 650, 11], [700, 700, 9]]) sparkle(ctx, S(x), S(y), S(r));
}

/* little dark flakes and hot sparks flying along the streaks */
function shards(count, alpha, seed0) {
  let seed = seed0; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < count; i++) {
    const x = S(420 + rnd() * 700), y = S(rnd() * 1100), s = S(4 + rnd() * 16), rot = rnd() * TAU, hot = rnd() < 0.3;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = alpha * (0.5 + rnd() * 0.5);
    ctx.fillStyle = hot ? '#ffd27a' : '#2a0c04';
    if (hot) { ctx.shadowColor = '#ffb040'; ctx.shadowBlur = s; }
    ctx.beginPath(); ctx.moveTo(-s, 0); ctx.lineTo(0, -s * 0.28); ctx.lineTo(s * 0.7, s * 0.1); ctx.lineTo(-s * 0.2, s * 0.3); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}

/* ------------------------------------------------------------------ the website's logo, centred on x:
   the head and "stemgrid" in Bricolage 800, -0.035em, word 0.66 × the head's height, gap 0.2 × (BrandLogo.tsx);
   the word in white, as the site sets it on dark surfaces, with a soft shadow so it holds on the orange */
function logo(right, y) {
  const hh = S(n('lh', 64)), hw = hh * 64 / 56, fpx = hh * 0.66, gap = hh * 0.2;
  ctx.save(); ctx.font = `800 ${fpx}px ${DISPLAY}`; ctx.letterSpacing = `${-0.035 * fpx}px`;
  const tw = ctx.measureText('stemgrid').width, x0 = S(right) - (hw + gap + tw) / 2, cy = S(y);
  ctx.shadowColor = 'rgba(40,8,0,0.45)'; ctx.shadowBlur = S(14); ctx.shadowOffsetY = S(3);
  if (headImg) ctx.drawImage(headImg, x0, cy - hh / 2, hw, hh);
  ctx.fillStyle = '#ffffff'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillText('stemgrid', x0 + hw + gap, cy + hh * 0.06);
  ctx.restore();
}

/* ------------------------------------------------------------------ the headline, right-aligned; returns where it ends */
function headline(top) {
  const R = S(1080 - 60);
  const LINES = [
    { k: 0.34, words: [['MAX', 1]], name: true },
    { k: 1, gap: 0.5, words: [['Max is coming', 0]] },
    { k: 0.6, gap: 0.86, words: [['to ', 0], ['save the world', 1]] },
  ];
  ctx.save(); ctx.fontKerning = 'normal'; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const PX = S(n('hpx', 120));
  let base = S(top), last = base;
  LINES.forEach(({ k, gap, words, name }, i) => {
    if (name) return;                                // (kept for a name tag; not drawn)
    if (i > 1) base += PX * (gap ?? 0.86);
    const px = PX * k, lw = px * 0.16, drop = px * 0.075;
    ctx.font = `800 ${px}px ${DISPLAY}`;
    const total = words.reduce((s, [t]) => s + ctx.measureText(t).width, 0);
    let x = q.get('al') === 'c' ? S(540) - total / 2 : R - total;
    const placed = words.map(([t, hi]) => { const at = x; x += ctx.measureText(t).width; return { t, hi, at }; });
    for (const { t, at } of placed) { ctx.fillStyle = BROWN; ctx.strokeStyle = BROWN; ctx.lineWidth = lw; ctx.strokeText(t, at, base + drop); ctx.fillText(t, at, base + drop); }
    for (const { t, at } of placed) { ctx.strokeStyle = BROWN; ctx.lineWidth = lw; ctx.strokeText(t, at, base); }
    for (const { t, hi, at } of placed) { ctx.fillStyle = hi ? YELLOW : '#ffffff'; ctx.fillText(t, at, base); }
    last = base;
  });
  ctx.restore();
  return last / u;
}

/* ------------------------------------------------------------------ "Launching soon" and the address */
function footer(y) {
  const R = S(1080 - 60);
  ctx.save(); try { ctx.fontStretch = 'semi-condensed'; } catch {}
  let fpx = S(34);
  ctx.font = `800 ${fpx}px ${DISPLAY}`; ctx.textAlign = q.get('al') === 'c' ? 'center' : 'right'; ctx.textBaseline = 'alphabetic';
  ctx.letterSpacing = `${0.14 * fpx}px`;
  ctx.fillStyle = 'rgba(255,225,200,0.92)';
  ctx.fillText('LAUNCHING SOON', q.get('al') === 'c' ? S(540) + 0.07 * fpx : R + 0.14 * fpx, S(y + n('fy', 72)));
  ctx.letterSpacing = '0px';
  fpx = S(28); ctx.font = `800 ${fpx}px ${DISPLAY}`;
  const tw = ctx.measureText('stemgrid.in').width, ph = S(54), pw = tw + S(52), x0 = q.get('al') === 'c' ? S(540) - pw / 2 : R - pw, y0 = S(y + n('fy', 72) + 30);
  ctx.fillStyle = BRAND; ctx.beginPath(); ctx.roundRect(x0, y0, pw, ph, ph / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('stemgrid.in', x0 + pw / 2, y0 + ph / 2 + S(1));
  ctx.restore();
}
