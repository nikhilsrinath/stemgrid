// For parents: "Turn screen time into skill time." A calm, light poster (1080 × 1350).
//   The landing's parents photo (a girl on her tablet, Max's hand on her shoulder, thumbs up) inside a big orange sun:
//   the circle cuts them off at the bottom, their heads rise out of the top. Three small floating cards carry the
//   landing's promises to parents (Parents.tsx). The website's logo on top, the address at the foot.
// Built by build-logo.mjs into parents.html; render it with:
//   node build-logo.mjs && PAGE=parents NAME=parents-skill-time ./make-poster.sh
// Tuning: &pw= &px= &py= (photo width, centre, bottom), &cy= &cr= (the sun's centre y and radius)
import { sparkle, TAU } from './art.js';
import { canvas } from './hunt-kit.js';

const q = new URLSearchParams(location.search);
const n = (k, d) => +(q.get(k) ?? d);
const W = n('w', 2160), H = n('h', 2700), u = W / 1080, S = v => v * u;
const BRAND = '#FF8303', BROWN = '#24150C';
const DISPLAY = '"Bricolage Grotesque", system-ui, sans-serif';
const BODY = '"Plus Jakarta Sans", system-ui, sans-serif';

const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const HEAD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 56" width="640" height="560"><g stroke="#2B1405" stroke-width="3" stroke-linecap="round"><path d="M20 13 18 6M44 13l2-7"/></g><circle cx="17.5" cy="5" r="3.6" fill="#2B1405"/><circle cx="46.5" cy="5" r="3.6" fill="#2B1405"/><rect x="1" y="23" width="10" height="18" rx="5" fill="#2B1405"/><rect x="53" y="23" width="10" height="18" rx="5" fill="#2B1405"/><rect x="5" y="11" width="54" height="43" rx="19" fill="#FF8303"/><rect x="12" y="19" width="40" height="27" rx="11.5" fill="#1A0D05"/><path d="M19.5 32.5a5 5 0 0 1 9 0M35.5 32.5a5 5 0 0 1 9 0" fill="none" stroke="#FFE68F" stroke-width="3.2" stroke-linecap="round"/><path d="M28 37h8c0 5-8 5-8 0z" fill="#FFB84A"/></svg>`;
const [headImg, photo] = await Promise.all([
  load('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(HEAD)),
  load('../../apps/stemgrid/public/landing/parents-max.webp'),
]);
await Promise.all([document.fonts.load(`800 100px ${DISPLAY}`), document.fonts.load(`700 40px ${BODY}`), document.fonts.load(`600 40px ${BODY}`)]);

const CX = 540, CY = n('cy', 815), CR = n('cr', 390);   // the sun

/* ------------------------------------------------------------------ the picture */
const out = canvas(W, H), ctx = out.getContext('2d');
page();
logo(540, 92);
headline();
sun();
people();
cards();
footer();
document.body.appendChild(out);
document.title = 'ready';

/* ------------------------------------------------------------------ a warm cream page, the plate's holes very faint */
function page() {
  ctx.fillStyle = '#fff8ef'; ctx.fillRect(0, 0, W, H);
  const step = S(30), r = step * 0.1;
  for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) {
    const d = Math.hypot(x - S(CX), y - S(CY)) / S(700);
    ctx.fillStyle = `rgba(255,131,3,${Math.max(0, 0.13 - d * 0.07)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
}

/* ------------------------------------------------------------------ the headline and its line */
function headline() {
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const px = S(n('hpx', 92));
  ctx.font = `800 ${px}px ${DISPLAY}`; ctx.letterSpacing = `${-0.03 * px}px`;
  ctx.fillStyle = BROWN; ctx.fillText('Turn screen time', S(540), S(250));
  // "into skill time." with "skill time" in orange and a hand-drawn underline under it
  const a = 'into ', b = 'skill time.';
  const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width, x0 = S(540) - (wa + wb) / 2;
  ctx.textAlign = 'left';
  ctx.fillText(a, x0, S(250) + px * 0.98);
  ctx.fillStyle = BRAND; ctx.fillText(b, x0 + wa, S(250) + px * 0.98);
  ctx.strokeStyle = '#FFC44D'; ctx.lineWidth = S(9); ctx.lineCap = 'round';
  const uy = S(250) + px * 1.14, ux = x0 + wa + S(6), uw = wb - S(34);
  ctx.beginPath(); ctx.moveTo(ux, uy); ctx.quadraticCurveTo(ux + uw * 0.5, uy + S(10), ux + uw, uy - S(4)); ctx.stroke();
  // the line under it
  ctx.textAlign = 'center'; ctx.letterSpacing = '0px';
  ctx.font = `600 ${S(27)}px ${BODY}`; ctx.fillStyle = 'rgba(36,21,12,0.72)';
  ctx.fillText('Bite-size electronics lessons with Max, made for curious minds.', S(540), S(405));
  ctx.restore();
}

/* ------------------------------------------------------------------ the sun: an orange disc with soft rays */
function sun() {
  const cx = S(CX), cy = S(CY), r = S(CR);
  ctx.save();
  ctx.shadowColor = 'rgba(230,110,0,0.25)'; ctx.shadowBlur = S(70); ctx.shadowOffsetY = S(24);
  let g = ctx.createRadialGradient(cx, cy - r * 0.35, r * 0.05, cx, cy, r);
  g.addColorStop(0, '#fff1d6'); g.addColorStop(0.55, '#ffd9a3'); g.addColorStop(1, '#ffb86a');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip();
  ctx.translate(cx, cy - r * 0.3);
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * TAU, w = 0.06 * TAU / 2;
    ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 2, a - w, a + w); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // a thin ring just outside, like an orbit
  ctx.save(); ctx.strokeStyle = 'rgba(255,131,3,0.5)'; ctx.lineWidth = S(3); ctx.setLineDash([S(2), S(12)]); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, r + S(34), 0, TAU); ctx.stroke(); ctx.restore();
  sparkle(ctx, S(150), S(560), S(16)); sparkle(ctx, S(955), S(520), S(13)); sparkle(ctx, S(980), S(1060), S(11));
}

/* ------------------------------------------------------------------ the photo: cut by the sun's lower arc, free above its centre */
function people() {
  if (!photo) return;
  const pw = S(n('pw', 790)), ph = pw * photo.height / photo.width;
  const x = S(n('px', 548)) - pw / 2, y = S(n('py', CY + CR + 10)) - ph;
  // clean the photo's edge: drop the faint coloured fringe (low-alpha pixels) the cut-out left
  const c = canvas(Math.round(pw), Math.round(ph)), cc = c.getContext('2d', { willReadFrequently: true });
  cc.drawImage(photo, 0, 0, c.width, c.height);
  const id = cc.getImageData(0, 0, c.width, c.height), d = id.data;
  for (let i = 3; i < d.length; i += 4) { const a = d[i]; d[i] = a < 90 ? 0 : Math.min(255, (a - 90) * 255 / 120); }
  cc.putImageData(id, 0, 0);
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, W, S(CY)); ctx.arc(S(CX), S(CY), S(CR), 0, TAU); ctx.clip('nonzero');
  ctx.shadowColor = 'rgba(120,40,0,0.25)'; ctx.shadowBlur = S(30); ctx.shadowOffsetY = S(10);
  ctx.drawImage(c, x, y);
  ctx.restore();
}

/* ------------------------------------------------------------------ three floating cards: the landing's promises */
function cards() {
  const ICON = {
    mail: c => { c.beginPath(); c.roundRect(3, 5, 18, 14, 3); c.stroke(); c.stroke(new Path2D('m4 7 8 6 8-6')); },
    shield: c => { c.stroke(new Path2D('M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z')); c.stroke(new Path2D('m8.8 12 2.2 2.2 4.4-4.4')); },
    clock: c => { c.beginPath(); c.arc(12, 12, 8.5, 0, TAU); c.stroke(); c.stroke(new Path2D('M12 7.5V12l3 2')); },
  };
  const card = (x, y, icon, title, sub, rot) => {
    ctx.save(); ctx.translate(S(x), S(y)); ctx.rotate(rot);
    ctx.font = `700 ${S(25)}px ${BODY}`; const tw = ctx.measureText(title).width;
    ctx.font = `600 ${S(19)}px ${BODY}`; const sw = ctx.measureText(sub).width;
    const h = S(84), w = S(84) + Math.max(tw, sw) + S(28);
    ctx.shadowColor = 'rgba(120,45,0,0.22)'; ctx.shadowBlur = S(30); ctx.shadowOffsetY = S(12);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(0, 0, w, h, S(22)); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#fff1df'; ctx.beginPath(); ctx.roundRect(S(14), S(14), S(56), S(56), S(16)); ctx.fill();
    ctx.save(); ctx.translate(S(14 + 28 - 15), S(14 + 28 - 15)); ctx.scale(S(30) / 24, S(30) / 24);
    ctx.strokeStyle = BRAND; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ICON[icon](ctx); ctx.restore();
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = BROWN; ctx.font = `700 ${S(25)}px ${BODY}`; ctx.fillText(title, S(84), S(38));
    ctx.fillStyle = 'rgba(36,21,12,0.6)'; ctx.font = `600 ${S(19)}px ${BODY}`; ctx.fillText(sub, S(84), S(64));
    ctx.restore();
  };
  card(n('c1x', 30), n('c1y', 560), 'mail', 'A report every week', 'Progress, streak, time spent', -0.035);
  card(n('c2x', 700), n('c2y', 905), 'shield', 'A safe place to learn', 'No chat with strangers', 0.03);
  card(n('c3x', 64), n('c3y', 1050), 'clock', 'A few minutes a day', 'Short lessons, a daily habit', -0.02);
}

/* ------------------------------------------------------------------ the foot: launching soon, the address */
function footer() {
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const y = S(n('fy', 1268));
  ctx.font = `800 ${S(26)}px ${DISPLAY}`; ctx.letterSpacing = `${0.16 * S(26)}px`;
  const t1 = 'LAUNCHING SOON', w1 = ctx.measureText(t1).width;
  ctx.letterSpacing = '0px'; ctx.font = `800 ${S(28)}px ${DISPLAY}`;
  const t2 = 'stemgrid.in', w2 = ctx.measureText(t2).width, pw = w2 + S(52), ph = S(56), gap = S(26);
  const total = w1 + gap + pw, x0 = S(540) - total / 2;
  ctx.textAlign = 'left'; ctx.font = `800 ${S(26)}px ${DISPLAY}`; ctx.letterSpacing = `${0.16 * S(26)}px`;
  ctx.fillStyle = BROWN; ctx.fillText(t1, x0, y + S(1));
  ctx.letterSpacing = '0px'; ctx.font = `800 ${S(28)}px ${DISPLAY}`;
  const px0 = x0 + w1 + gap;
  ctx.fillStyle = BRAND; ctx.beginPath(); ctx.roundRect(px0, y - ph / 2, pw, ph, ph / 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(t2, px0 + pw / 2, y + S(1));
  ctx.restore();
}

/* ------------------------------------------------------------------ the website's logo, orange word on the light page */
function logo(cx, y) {
  const hh = S(n('lh', 60)), hw = hh * 64 / 56, fpx = hh * 0.66, gap = hh * 0.2;
  ctx.save(); ctx.font = `800 ${fpx}px ${DISPLAY}`; ctx.letterSpacing = `${-0.035 * fpx}px`;
  const tw = ctx.measureText('stemgrid').width, x0 = S(cx) - (hw + gap + tw) / 2, cy = S(y);
  if (headImg) ctx.drawImage(headImg, x0, cy - hh / 2, hw, hh);
  ctx.fillStyle = BRAND; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillText('stemgrid', x0 + hw + gap, cy + hh * 0.06);
  ctx.restore();
}
