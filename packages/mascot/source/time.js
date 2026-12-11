// "The Time has Come": Max standing on a moon in deep, orange-tinted space (1080 × 1350).
//   Max small and centred on the moon's crest, lit from behind and above so he reads as a warm, dark silhouette;
//   a huge ringed planet looming overhead; "THE TIME / HAS COME" lying on the moon in 3D, in perspective;
//   the website's logo at the top, "Launching soon · stemgrid.in" at the bottom.
// Built by build-logo.mjs into time.html; render it with:
//   node build-logo.mjs && PAGE=time NAME=the-time-has-come ./make-poster.sh
// Tuning: &mh= &my= (Max's height, his feet), &dark= (shade over Max 0..1), &moon= (moon crest y), &ty= &th= (text top, depth)
import * as THREE from 'three';
import { EMOTIONS, rest } from './emotions.js';
import { studio, TAU } from './art.js';
import { canvas, trim, glCopy } from './hunt-kit.js';

const q = new URLSearchParams(location.search);
const n = (k, d) => +(q.get(k) ?? d);
const W = n('w', 2160), H = n('h', 2700), u = W / 1080, S = v => v * u;
const DISPLAY = '"Bricolage Grotesque", system-ui, sans-serif';
const CREST = n('moon', 880);                       // where the moon's top meets the sky, at the centre

const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
// the website's logo (apps/stemgrid/src/ui/BrandLogo.tsx): Max's head, flat, beside the "stemgrid" wordmark
const HEAD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 56" width="640" height="560"><g stroke="#2B1405" stroke-width="3" stroke-linecap="round"><path d="M20 13 18 6M44 13l2-7"/></g><circle cx="17.5" cy="5" r="3.6" fill="#2B1405"/><circle cx="46.5" cy="5" r="3.6" fill="#2B1405"/><rect x="1" y="23" width="10" height="18" rx="5" fill="#2B1405"/><rect x="53" y="23" width="10" height="18" rx="5" fill="#2B1405"/><rect x="5" y="11" width="54" height="43" rx="19" fill="#FF8303"/><rect x="12" y="19" width="40" height="27" rx="11.5" fill="#1A0D05"/><path d="M19.5 32.5a5 5 0 0 1 9 0M35.5 32.5a5 5 0 0 1 9 0" fill="none" stroke="#FFE68F" stroke-width="3.2" stroke-linecap="round"/><path d="M28 37h8c0 5-8 5-8 0z" fill="#FFB84A"/></svg>`;
const headImg = await load('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(HEAD));
await document.fonts.load(`800 100px ${DISPLAY}`);

let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ------------------------------------------------------------------ Max: standing tall, feet apart, fists by his sides */
EMOTIONS.push({ id: 'time', face: { eyes: 'arc', mouth: 'smile' }, fx: [],
  pose: () => ({ ...rest(), h: [n('hx', -0.04), 0, 0], lh: [n('hdx', -0.66), n('hdy', 0.12), 0.08], rh: [-n('hdx', -0.66), n('hdy', 0.12), 0.08],
    lf: [-0.3, 0.12, 0.05], rf: [0.3, 0.12, 0.05], lfr: [0, -0.25, 0], rfr: [0, 0.25, 0] }) });

function renderMax(px) {
  const { gl, scene, camera, mascot } = studio(px, px, 'time');
  scene.environmentIntensity = n('env', 0.12);
  scene.traverse(o => { if (o.isHemisphereLight) o.intensity = n('hemi', 0.18); if (o.isDirectionalLight) o.intensity = 0; });
  const top = new THREE.DirectionalLight('#ffc27a', n('top', 2.6)); top.position.set(0, 6, 1.2);           // the planet's glow from above
  const rimL = new THREE.DirectionalLight('#ff8a2a', n('rim', 5)); rimL.position.set(-4, 2, -3);
  const rimR = new THREE.DirectionalLight('#ff8a2a', n('rim', 5)); rimR.position.set(4, 2, -3);
  const fill = new THREE.DirectionalLight('#ff9e5a', n('fill', 0.5)); fill.position.set(0, 0.5, 6);
  scene.add(top, rimL, rimR, fill);
  for (let i = 0; i < 100; i++) mascot.update(1 / 60, camera);
  camera.fov = 22; camera.aspect = 1; camera.updateProjectionMatrix();
  camera.position.set(0, n('cy', 0), 10); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(true);   // a touch low: looking up at him
  mascot.update(1 / 60, camera);
  gl.compile(scene, camera); gl.render(scene, camera);
  return trim(glCopy(gl));
}

/* ------------------------------------------------------------------ the picture */
const out = canvas(W, H), ctx = out.getContext('2d');
sky();
planet();
const R = S(n('mr', 1500)), MCX = S(540), MCY = S(CREST) + R;       // the moon: a huge circle whose top is the crest
haloBehindMax();
moon();
words();
maxOnTop();
finish();
logo(540, 84);
footer();

document.body.appendChild(out);
document.title = 'ready';

/* ------------------------------------------------------------------ deep space, warm */
function sky() {
  let g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#120604'); g.addColorStop(0.45, '#1d0b05'); g.addColorStop(0.7, '#2a1007'); g.addColorStop(1, '#0c0402');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 420; i++) {
    const x = rnd() * W, y = rnd() * S(CREST + 40), r = S(0.5 + rnd() ** 4 * 2.6), a = 0.25 + rnd() * 0.7;
    ctx.fillStyle = rnd() < 0.25 ? `rgba(255,190,120,${a})` : `rgba(255,236,215,${a})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
  // a faint orange nebula band behind the crest
  g = ctx.createRadialGradient(S(540), S(CREST - 60), 0, S(540), S(CREST - 60), S(720));
  g.addColorStop(0, 'rgba(255,120,30,0.28)'); g.addColorStop(0.5, 'rgba(200,70,15,0.1)'); g.addColorStop(1, 'rgba(120,40,10,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

/* a huge ringed planet hanging above, only its underside in the frame */
function planet() {
  const cx = S(540), cy = S(n('py', -300)), pr = S(620);
  ctx.save();
  // rings behind (upper half is hidden above the frame anyway), drawn as wide flat ellipses
  const ring = (rx, ry, w, a) => { ctx.strokeStyle = `rgba(255,150,70,${a})`; ctx.lineWidth = S(w); ctx.beginPath(); ctx.ellipse(cx, cy + S(60), S(rx), S(ry), 0, 0, TAU); ctx.stroke(); };
  ring(980, 330, 2, 0.14); ring(900, 300, 6, 0.08); ring(820, 270, 1.5, 0.18);
  // the planet: dark, lit from below by the moon's world, its edge glowing
  let g = ctx.createRadialGradient(cx, cy + pr * 0.55, pr * 0.2, cx, cy, pr);
  g.addColorStop(0, '#8a3a16'); g.addColorStop(0.55, '#4a1d0b'); g.addColorStop(1, '#241006');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, pr, 0, TAU); ctx.fill();
  // bands
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, pr, 0, TAU); ctx.clip();
  for (let i = 0; i < 9; i++) {
    const y = cy + pr * (0.05 + i * 0.1);
    ctx.fillStyle = `rgba(${i % 2 ? '255,140,60' : '20,6,2'},${i % 2 ? 0.07 : 0.18})`;
    ctx.beginPath(); ctx.ellipse(cx, y, pr * 1.1, S(14 + (i % 3) * 8), 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
  // rim light along its lower edge
  ctx.strokeStyle = 'rgba(255,160,70,0.8)'; ctx.lineWidth = S(4); ctx.shadowColor = 'rgba(255,130,40,0.9)'; ctx.shadowBlur = S(30);
  ctx.beginPath(); ctx.arc(cx, cy, pr, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke(); ctx.shadowBlur = 0;
  // rings in front: the lower arcs, crossing the planet
  ctx.beginPath(); ctx.rect(0, cy + S(60), W, H); ctx.clip();
  ring(980, 330, 3, 0.4); ring(900, 300, 14, 0.16); ring(820, 270, 2.5, 0.45);
  // little lights in the rings, like the reference's portholes
  for (let i = 0; i < 9; i++) {
    const a = 0.2 * Math.PI + i * 0.075 * Math.PI, x = cx + S(900) * Math.cos(a), y = cy + S(60) + S(300) * Math.sin(a);
    const gg = ctx.createRadialGradient(x, y, 0, x, y, S(14)); gg.addColorStop(0, 'rgba(255,220,160,0.9)'); gg.addColorStop(1, 'rgba(255,160,80,0)');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, S(14), 0, TAU); ctx.fill();
  }
  ctx.restore();
}

function haloBehindMax() {
  const y = S(CREST - n('mh', 520) * 0.5);
  const g = ctx.createRadialGradient(S(540), y, 0, S(540), y, S(440));
  g.addColorStop(0, 'rgba(255,150,60,0.42)'); g.addColorStop(0.45, 'rgba(255,110,30,0.14)'); g.addColorStop(1, 'rgba(255,90,20,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

/* ------------------------------------------------------------------ the moon: dusty, cratered, lit along its crest */
function moon() {
  ctx.save();
  ctx.beginPath(); ctx.arc(MCX, MCY, R, 0, TAU); ctx.clip();
  let g = ctx.createLinearGradient(0, S(CREST), 0, H);
  g.addColorStop(0, '#6b4a38'); g.addColorStop(0.12, '#4a3024'); g.addColorStop(0.5, '#2a1a12'); g.addColorStop(1, '#120a06');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // dust: fine speckle
  for (let i = 0; i < 9000; i++) {
    const x = rnd() * W, y = S(CREST) + rnd() * (H - S(CREST));
    ctx.fillStyle = rnd() < 0.5 ? 'rgba(255,220,190,0.05)' : 'rgba(0,0,0,0.12)';
    ctx.fillRect(x, y, S(1 + rnd() * 2), S(1 + rnd() * 2));
  }
  // craters, squashed by the low angle: a dark bowl, a lit far rim
  for (let i = 0; i < 46; i++) {
    const y = S(CREST + 10) + rnd() ** 1.4 * (H - S(CREST)), depth = (y - S(CREST)) / (H - S(CREST));
    const rx = S(10 + rnd() * 50) * (0.5 + depth * 1.4), ry = rx * (0.16 + depth * 0.3), x = rnd() * W;
    ctx.fillStyle = 'rgba(10,4,2,0.35)'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,190,140,0.12)'; ctx.lineWidth = S(1.5); ctx.beginPath(); ctx.ellipse(x, y + ry * 0.15, rx, ry, 0, Math.PI * 1.05, Math.PI * 1.95, true); ctx.stroke();
  }
  // a pool of warm light where Max stands
  g = ctx.createRadialGradient(S(540), S(CREST + 20), 0, S(540), S(CREST + 20), S(520));
  g.addColorStop(0, 'rgba(255,170,90,0.35)'); g.addColorStop(1, 'rgba(255,140,60,0)');
  ctx.save(); ctx.translate(0, S(CREST + 20)); ctx.scale(1, 0.4); ctx.translate(0, -S(CREST + 20)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * 3); ctx.restore();
  // darken towards the sides (the moon curving away)
  g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, 'rgba(8,3,1,0.65)'); g.addColorStop(0.3, 'rgba(8,3,1,0)'); g.addColorStop(0.7, 'rgba(8,3,1,0)'); g.addColorStop(1, 'rgba(8,3,1,0.65)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.restore();
  // the lit edge of the crest
  ctx.save(); ctx.strokeStyle = 'rgba(255,170,100,0.55)'; ctx.lineWidth = S(2.5); ctx.shadowColor = 'rgba(255,140,50,0.8)'; ctx.shadowBlur = S(18);
  ctx.beginPath(); ctx.arc(MCX, MCY, R, Math.PI * 1.25, Math.PI * 1.75); ctx.stroke(); ctx.restore();
}

/* ------------------------------------------------------------------ the words, lying on the moon in perspective */
function words() {
  const TW = S(1500), THt = S(560), tc = canvas(TW, THt), t = tc.getContext('2d');
  t.textAlign = 'center'; t.textBaseline = 'alphabetic'; t.lineJoin = 'round';
  try { t.fontStretch = 'semi-condensed'; } catch {}
  const depth = S(n('th', 26));
  const line = (txt, px, y, hi) => {
    t.font = `800 ${S(px)}px ${DISPLAY}`; t.letterSpacing = `${0.025 * S(px)}px`;
    // the letters' front faces (their thickness), dark warm stone, stepped down
    for (let d = depth; d > 0; d -= S(1)) { const k = d / depth; t.fillStyle = `rgb(${Math.round(60 - 30 * k)},${Math.round(28 - 14 * k)},${Math.round(14 - 7 * k)})`; t.fillText(txt, TW / 2, S(y) + d); }
    // the top faces, lit from above: pale warm white fading to orange towards the viewer
    const g = t.createLinearGradient(0, S(y) - S(px) * 0.75, 0, S(y));
    if (hi) { g.addColorStop(0, '#fff0a8'); g.addColorStop(1, '#ffc93a'); } else { g.addColorStop(0, '#fff6ec'); g.addColorStop(1, '#ffd6b0'); }
    t.fillStyle = g; t.fillText(txt, TW / 2, S(y));
  };
  line('THE TIME', 200, 190, false);
  line('HAS COME', 290, 470, true);

  // 1) keystone: each row narrower the farther up it is, and rows squashed towards the top
  const top = S(n('ty', 905)), HD = S(n('tdh', 330)), K0 = n('k0', 0.58), P = 1.35;
  const kc = canvas(W, H), k = kc.getContext('2d');
  for (let r = 0; r < THt; r += 1) {
    const a = r / THt, b = (r + 1) / THt, sx = K0 + (1 - K0) * a;
    const y0 = top + HD * a ** P, y1 = top + HD * b ** P, w = TW * sx * n('tw', 0.62);
    k.drawImage(tc, 0, r, TW, 1, S(540) - w / 2, y0, w, Math.max(1, y1 - y0 + 0.6));
  }
  // 2) bend: the ends sink with the moon's curve
  const bend = S(n('bend', 70));
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = S(16); ctx.shadowOffsetY = S(8);
  const step = 2;
  for (let x = 0; x < W; x += step) { const d = (x - S(540)) / S(540); ctx.drawImage(kc, x, 0, step, H, x, bend * d * d, step, H); }
  ctx.restore();
}

/* ------------------------------------------------------------------ Max on the crest, a warm dark silhouette */
function maxOnTop() {
  const m = renderMax(Math.round(S(1200)));
  const MH = S(n('mh', 520)), mw = m.width * MH / m.height, feet = S(n('my', CREST + 14));
  const mc = canvas(Math.round(mw), Math.round(MH)), x = mc.getContext('2d');
  x.drawImage(m, 0, 0, mc.width, mc.height);
  // shade him down towards a silhouette, keeping the rim and the top light
  x.globalCompositeOperation = 'source-atop';
  const D = n('dark', 0.74);
  let g = x.createLinearGradient(0, 0, 0, mc.height);
  g.addColorStop(0, `rgba(20,7,2,${D * 0.55})`); g.addColorStop(0.45, `rgba(20,7,2,${D})`); g.addColorStop(1, `rgba(20,7,2,${Math.min(1, D * 1.25)})`);
  x.fillStyle = g; x.fillRect(0, 0, mc.width, mc.height);
  x.globalCompositeOperation = 'source-over';
  // contact shadow
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.filter = `blur(${S(8)}px)`;
  ctx.beginPath(); ctx.ellipse(S(540), feet - S(4), mw * 0.42, S(14), 0, 0, TAU); ctx.fill(); ctx.restore();
  ctx.save(); ctx.shadowColor = 'rgba(255,120,30,0.45)'; ctx.shadowBlur = S(40);
  ctx.drawImage(mc, S(540) - mw / 2, feet - MH); ctx.restore();
}

function finish() {
  // vignette and film grain
  let g = ctx.createRadialGradient(W / 2, H * 0.55, W * 0.3, W / 2, H * 0.55, W * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(6,2,0,0.7)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createLinearGradient(0, H * 0.82, 0, H); g.addColorStop(0, 'rgba(6,2,0,0)'); g.addColorStop(1, 'rgba(6,2,0,0.7)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 26000; i++) { ctx.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.05)'; ctx.fillRect(rnd() * W, rnd() * H, S(1), S(1)); }
}

/* ------------------------------------------------------------------ the website's logo, centred on x */
function logo(cx, y) {
  const hh = S(n('lh', 60)), hw = hh * 64 / 56, fpx = hh * 0.66, gap = hh * 0.2;
  ctx.save(); ctx.font = `800 ${fpx}px ${DISPLAY}`; ctx.letterSpacing = `${-0.035 * fpx}px`;
  const tw = ctx.measureText('stemgrid').width, x0 = S(cx) - (hw + gap + tw) / 2, cy = S(y);
  if (headImg) ctx.drawImage(headImg, x0, cy - hh / 2, hw, hh);
  ctx.fillStyle = '#ffffff'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillText('stemgrid', x0 + hw + gap, cy + hh * 0.06);
  ctx.restore();
}

/* ------------------------------------------------------------------ small caps at the foot, like a film poster's credits */
function footer() {
  ctx.save(); try { ctx.fontStretch = 'semi-condensed'; } catch {}
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  const rows = [['LAUNCHING SOON', 30, 'rgba(255,232,210,0.95)'], ['stemgrid.in', 28, '#FF8303']];
  let y = S(n('fy', 1262));
  for (const [txt, px, col] of rows) {
    const f = S(px); ctx.font = `800 ${f}px ${DISPLAY}`; ctx.letterSpacing = `${(txt === 'stemgrid.in' ? 0.02 : 0.16) * f}px`;
    ctx.fillStyle = col; ctx.fillText(txt, S(540) + (txt === 'stemgrid.in' ? 0 : 0.08 * f), y); y += f * 1.45;
  }
  ctx.restore();
}
