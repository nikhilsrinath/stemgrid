// "Want to build a Robot?" / "No worries, Max is here!": the two-panel problem → answer poster (1080 × 1350).
//   A light page, the website's logo on top, two slanted brand-orange panels.
//   Top panel: the question on the left, Max worried (hands on his head) on the right.
//   Bottom panel: Max cool in his shades, pointing at you, on the left; the answer on the right.
//   Each Max is cut off by his own panel's lower edge but his head rises out over its top edge: the 3D pop-out.
// Built by build-logo.mjs into worry.html; render it with:
//   node build-logo.mjs && PAGE=worry NAME=no-worries-max-is-here ./make-poster.sh
// Tuning: &ah= &ax= &ay= (top Max: height, centre, top), &bh= &bx= &by= (bottom Max), &tpx= (text size)
import { EMOTIONS, rest } from './emotions.js';
import { studio, sparkle, bolt, TAU } from './art.js';
import { canvas, trim, glCopy } from './hunt-kit.js';

const q = new URLSearchParams(location.search);
const n = (k, d) => +(q.get(k) ?? d);
const W = n('w', 2160), H = n('h', 2700), u = W / 1080, S = v => v * u;
const BRAND = '#FF8303', BROWN = '#24150C', YELLOW = '#FFE14D';
const DISPLAY = '"Bricolage Grotesque", system-ui, sans-serif';

const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const HEAD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 56" width="640" height="560"><g stroke="#2B1405" stroke-width="3" stroke-linecap="round"><path d="M20 13 18 6M44 13l2-7"/></g><circle cx="17.5" cy="5" r="3.6" fill="#2B1405"/><circle cx="46.5" cy="5" r="3.6" fill="#2B1405"/><rect x="1" y="23" width="10" height="18" rx="5" fill="#2B1405"/><rect x="53" y="23" width="10" height="18" rx="5" fill="#2B1405"/><rect x="5" y="11" width="54" height="43" rx="19" fill="#FF8303"/><rect x="12" y="19" width="40" height="27" rx="11.5" fill="#1A0D05"/><path d="M19.5 32.5a5 5 0 0 1 9 0M35.5 32.5a5 5 0 0 1 9 0" fill="none" stroke="#FFE68F" stroke-width="3.2" stroke-linecap="round"/><path d="M28 37h8c0 5-8 5-8 0z" fill="#FFB84A"/></svg>`;
const headImg = await load('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(HEAD));
await Promise.all([document.fonts.load(`800 100px ${DISPLAY}`), document.fonts.load(`500 100px ${DISPLAY}`)]);

/* ------------------------------------------------------------------ the two Maxes */
EMOTIONS.push({ id: 'worried', face: { eyes: 'closed', mouth: 'frown' }, fx: [],
  pose: () => ({ ...rest(), t: [0.08, 0, 0], h: [n('whx', 0.16), -0.05, n('whz', 0.06)],
    lh: [n('whhx', -0.5), n('whhy', 0.1), n('whhz', 0.22)], rh: [-n('whhx', -0.5), n('whhy', 0.1), n('whhz', 0.22)], lhs: 'h', rhs: 'h',
    le: [-1, -0.6, 0.3], re: [1, -0.6, 0.3] }) });
EMOTIONS.push({ id: 'coolpoint', face: { eyes: 'none', mouth: 'smile' }, props: ['glasses'], fx: [],
  pose: () => ({ ...rest(), ry: n('cry', 0.12), rz: -0.03, t: [-0.04, 0.1, -0.02], h: [-0.04, 0.08, -0.08],
    rh: [n('crx', 0.42), n('cryy', 0.62), n('crz', 0.9)], re: [0.8, -0.6, 0.1], point: 1,
    lh: [-0.6, -0.08, 0.16], le: [-1, 0.4, -0.3] }) });

function renderMax(emotion, px) {
  const { gl, scene, camera, mascot } = studio(px, px, emotion);
  for (let i = 0; i < 100; i++) mascot.update(1 / 60, camera);
  camera.fov = 24; camera.aspect = 1; camera.updateProjectionMatrix();
  camera.position.set(0, 0.5, 10); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(true);
  mascot.update(1 / 60, camera);
  gl.compile(scene, camera); gl.render(scene, camera);
  return trim(glCopy(gl));
}
const scaled = (m, h) => { const c = canvas(Math.round(m.width * h / m.height), Math.round(h)); c.getContext('2d').drawImage(m, 0, 0, c.width, c.height); return c; };

/* ------------------------------------------------------------------ geometry: two panels with parallel slanted inner edges */
const L = 46, RT = 1080 - 46, RAD = 46;
const A = { top: 210, bl: 640, br: 790 };            // top panel: top edge, bottom edge's left and right ends
const B = { tl: 718, tr: 868, bottom: 1300 };        // bottom panel: top edge's left and right ends, bottom
const yOn = (yl, yr, x) => yl + (yr - yl) * (x - L) / (RT - L);

function roundPoly(c, pts, r, keep) {                // a polygon with rounded corners (keep: add to the current path)
  if (!keep) c.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[(i + pts.length - 1) % pts.length], p1 = pts[i], p2 = pts[(i + 1) % pts.length];
    const m0 = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
    if (!i) c.moveTo(...m0);
    c.arcTo(p1[0], p1[1], p2[0], p2[1], r);
  }
  c.closePath();
}
const panelA = (c, keep) => roundPoly(c, [[S(L), S(A.top)], [S(RT), S(A.top)], [S(RT), S(A.br)], [S(L), S(A.bl)]], S(RAD), keep);
const panelB = (c, keep) => roundPoly(c, [[S(L), S(B.tl)], [S(RT), S(B.tr)], [S(RT), S(B.bottom)], [S(L), S(B.bottom)]], S(RAD), keep);

/* ------------------------------------------------------------------ the picture */
const out = canvas(W, H), ctx = out.getContext('2d');
page();
panel(panelA, n('ax', 808), 440);
panel(panelB, n('bx', 300), 1000);
text();

// top Max: worried, right of the question; cut by panel A's lower edge, head free above its top
{
  const m = scaled(renderMax('worried', Math.round(S(1300))), S(n('ah', 620)));
  const x = S(n('ax', 808)) - m.width / 2, y = S(n('ay', 118));
  ctx.save();
  roundPoly(ctx, [[S(L), 0], [S(RT), 0], [S(RT), S(A.br)], [S(L), S(A.bl)]], S(RAD)); ctx.clip();   // the panel, open upwards
  shadowed(m, x, y); ctx.restore();
}
// bottom Max: cool, pointing; cut by panel B's lower edge, head rising over its slanted top (over the gap and panel A)
{
  const m = scaled(renderMax('coolpoint', Math.round(S(1300))), S(n('bh', 660)));
  const x = S(n('bx', 300)) - m.width / 2, y = S(n('by', 590));
  ctx.save();
  roundPoly(ctx, [[S(L), 0], [S(RT), 0], [S(RT), S(B.bottom)], [S(L), S(B.bottom)]], S(RAD)); ctx.clip();
  shadowed(m, x, y); ctx.restore();
}
sparks();
logo(540, 92);

document.body.appendChild(out);
document.title = 'ready';

function shadowed(m, x, y) {
  ctx.save(); ctx.shadowColor = 'rgba(90,25,0,0.35)'; ctx.shadowBlur = S(30); ctx.shadowOffsetY = S(14);
  ctx.drawImage(m, x, y); ctx.restore();
}

/* ------------------------------------------------------------------ a warm white page */
function page() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#fffaf3'); g.addColorStop(1, '#fff1e2');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

/* a deep brand-brown panel with an orange glow behind Max (gx, gy), the plate's holes, a soft drop shadow */
function panel(shape, gx, gy) {
  ctx.save(); ctx.shadowColor = 'rgba(120,45,0,0.35)'; ctx.shadowBlur = S(40); ctx.shadowOffsetY = S(16);
  shape(ctx); ctx.fillStyle = '#2a1408'; ctx.fill(); ctx.restore();
  ctx.save(); shape(ctx); ctx.clip();
  let g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#4a2210'); g.addColorStop(1, '#1e0e06');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createRadialGradient(S(gx), S(gy), 0, S(gx), S(gy), S(520));
  g.addColorStop(0, 'rgba(255,140,30,0.75)'); g.addColorStop(0.4, 'rgba(240,95,15,0.35)'); g.addColorStop(1, 'rgba(200,70,10,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const step = S(30), r = step * 0.11;
  ctx.fillStyle = 'rgba(255,190,140,0.13)';
  for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  ctx.restore();
  // a thin warm edge
  ctx.save(); shape(ctx); ctx.strokeStyle = 'rgba(255,150,60,0.45)'; ctx.lineWidth = S(2); ctx.stroke(); ctx.restore();
}

/* ------------------------------------------------------------------ the question and the answer: light + heavy, white, a yellow key word */
function text() {
  const PX = S(n('tpx', 74));
  const set = (lines, x, y0, align = 'left') => {
    ctx.save(); ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; try { ctx.fontStretch = 'semi-condensed'; } catch {}
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = S(10); ctx.shadowOffsetY = S(4);
    let y = S(y0);
    for (const parts of lines) {
      let w = 0;
      for (const [t, wt] of parts) { ctx.font = `${wt} ${PX}px ${DISPLAY}`; ctx.letterSpacing = `${-0.02 * PX}px`; w += ctx.measureText(t).width; }
      let x0 = align === 'left' ? S(x) : S(x) - w;
      ctx.textAlign = 'left';
      for (const [t, wt, hi] of parts) { ctx.font = `${wt} ${PX}px ${DISPLAY}`; ctx.letterSpacing = `${-0.02 * PX}px`; ctx.fillStyle = hi ? YELLOW : '#fff'; ctx.fillText(t, x0, y); x0 += ctx.measureText(t).width; }
      y += PX * 1.08;
    }
    ctx.restore();
  };
  set([[['Want to', 500]], [['build a', 800]], [['Robot?', 800, 1]]], 104, n('t1', 360));
  set([[['No worries,', 500]], [['Max', 800, 1], [' is', 800]], [['here!', 800]]], 610, n('t2', 1030));
}

/* ------------------------------------------------------------------ bolts and sparkles in the margins; two big soft ones for depth */
function sparks() {
  const soft = (fn, blur) => { const c = canvas(W, H), x = c.getContext('2d'); fn(x); ctx.save(); ctx.filter = `blur(${S(blur)}px)`; ctx.drawImage(c, 0, 0); ctx.restore(); };
  soft(x => bolt(x, S(990), S(90), S(120), 0.35), 4);
  soft(x => bolt(x, S(1000), S(1190), S(150), -0.3), 5);
  bolt(ctx, S(70), S(105), S(60), -0.3);
  bolt(ctx, S(48), S(690), S(70), 0.25);
  bolt(ctx, S(905), S(820), S(64), -0.2);
  for (const [x, y, r] of [[160, 60, 12], [880, 170, 14], [560, 300, 10], [1000, 560, 12], [470, 1250, 11], [90, 1330, 10]]) sparkle(ctx, S(x), S(y), S(r));
}

/* ------------------------------------------------------------------ the website's logo, orange word on the light page */
function logo(cx, y) {
  const hh = S(n('lh', 66)), hw = hh * 64 / 56, fpx = hh * 0.66, gap = hh * 0.2;
  ctx.save(); ctx.font = `800 ${fpx}px ${DISPLAY}`; ctx.letterSpacing = `${-0.035 * fpx}px`;
  const tw = ctx.measureText('stemgrid').width, x0 = S(cx) - (hw + gap + tw) / 2, cy = S(y);
  if (headImg) ctx.drawImage(headImg, x0, cy - hh / 2, hw, hh);
  ctx.fillStyle = BRAND; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillText('stemgrid', x0 + hw + gap, cy + hh * 0.06);
  ctx.restore();
}
