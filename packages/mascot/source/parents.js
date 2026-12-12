// For parents: "Turn screen time into skill time." A calm, editorial poster (1080 × 1350).
//   The headline left-aligned at the top; the landing's parents photo (a girl on her tablet, Max's hand on her shoulder,
//   thumbs up) large and frameless, standing on the bottom edge in a soft orange glow with faint arcs behind.
//   The website's logo top left, "Launching soon" and the address top right.
// Built by build-logo.mjs into parents.html; render it with:
//   node build-logo.mjs && PAGE=parents NAME=parents-skill-time ./make-poster.sh
// Tuning: &pw= &px= (photo width, centre x), &hpx= (headline size)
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

const CX = n('px', 610), BOT = 1350;                // the photo's centre x; it stands on the poster's bottom edge

/* ------------------------------------------------------------------ the picture */
const out = canvas(W, H), ctx = out.getContext('2d');
page();
glow();
people();
logo(80, 92, 'left');
corner();
headline();
document.body.appendChild(out);
document.title = 'ready';

/* ------------------------------------------------------------------ a warm cream page, darkening a touch to peach at the foot */
function page() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#fffaf3'); g.addColorStop(0.55, '#fff3e4'); g.addColorStop(1, '#ffe6c9');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

/* behind the two of them: a soft orange glow and a few faint arcs rising from the floor, like ripples */
function glow() {
  const cx = S(CX), cy = S(1080);
  let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, S(620));
  g.addColorStop(0, 'rgba(255,145,35,0.75)'); g.addColorStop(0.45, 'rgba(255,160,60,0.3)'); g.addColorStop(1, 'rgba(255,170,80,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.lineWidth = S(1.6);
  [430, 540, 660, 790].forEach((r, i) => {
    ctx.strokeStyle = `rgba(255,131,3,${0.34 - i * 0.07})`;
    ctx.beginPath(); ctx.arc(cx, S(BOT + 60), S(r), Math.PI, TAU); ctx.stroke();
  });
  ctx.restore();
  sparkle(ctx, S(230), S(780), S(13)); sparkle(ctx, S(1010), S(600), S(11)); sparkle(ctx, S(160), S(1010), S(9));
}

/* ------------------------------------------------------------------ the photo, large, standing on the bottom edge */
function people() {
  if (!photo) return;
  const pw = S(n('pw', 900)), ph = pw * photo.height / photo.width;
  const c = canvas(Math.round(pw), Math.round(ph)), cc = c.getContext('2d', { willReadFrequently: true });
  cc.drawImage(photo, 0, 0, c.width, c.height);
  // clean the cut-out's edge: drop the faint coloured fringe (low-alpha pixels)
  const id = cc.getImageData(0, 0, c.width, c.height), d = id.data;
  for (let i = 3; i < d.length; i += 4) { const a = d[i]; d[i] = a < 90 ? 0 : Math.min(255, (a - 90) * 255 / 120); }
  cc.putImageData(id, 0, 0);
  ctx.save(); ctx.shadowColor = 'rgba(140,50,0,0.22)'; ctx.shadowBlur = S(50); ctx.shadowOffsetY = S(10);
  ctx.drawImage(c, S(CX) - pw / 2, S(BOT) - ph + S(4)); ctx.restore();
}

/* ------------------------------------------------------------------ the headline, left-aligned, and its line */
function headline() {
  const L = S(80);
  ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; try { ctx.fontStretch = 'semi-condensed'; } catch {}
  ctx.fillStyle = BRAND; ctx.font = `800 ${S(22)}px ${DISPLAY}`; ctx.letterSpacing = `${0.18 * S(22)}px`;
  ctx.fillText('FOR PARENTS', L, S(210));
  const px = S(n('hpx', 104));
  ctx.font = `800 ${px}px ${DISPLAY}`; ctx.letterSpacing = `${-0.035 * px}px`;
  const y1 = S(300), y2 = y1 + px * 0.96;
  ctx.fillStyle = BROWN; ctx.fillText('Turn screen time', L, y1);
  const a = 'into ', wa = ctx.measureText(a).width;
  ctx.fillText(a, L, y2);
  ctx.fillStyle = BRAND; ctx.fillText('skill time.', L + wa, y2);
  ctx.letterSpacing = '0px';
  ctx.font = `500 ${S(28)}px ${BODY}`; ctx.fillStyle = 'rgba(36,21,12,0.66)';
  ctx.fillText('Bite-size electronics lessons with Max.', L, y2 + S(68));
  ctx.fillText('A few minutes a day. A weekly report for you.', L, y2 + S(108));
  ctx.restore();
}

/* top right: launching soon and the address, quiet */
function corner() {
  ctx.save(); ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; try { ctx.fontStretch = 'semi-condensed'; } catch {}
  const R = S(1000), y = S(92);
  ctx.font = `800 ${S(26)}px ${DISPLAY}`;
  const t = 'stemgrid.in', w = ctx.measureText(t).width, pw = w + S(44), ph = S(50);
  ctx.strokeStyle = BROWN; ctx.lineWidth = S(2); ctx.beginPath(); ctx.roundRect(R - pw, y - ph / 2, pw, ph, ph / 2); ctx.stroke();
  ctx.fillStyle = BROWN; ctx.textAlign = 'center'; ctx.fillText(t, R - pw / 2, y + S(1));
  ctx.textAlign = 'right'; ctx.font = `800 ${S(20)}px ${DISPLAY}`; ctx.letterSpacing = `${0.18 * S(20)}px`;
  ctx.fillStyle = 'rgba(36,21,12,0.55)'; ctx.fillText('LAUNCHING SOON', R - pw - S(22) + 0.18 * S(20), y + S(1));
  ctx.restore();
}

/* ------------------------------------------------------------------ the website's logo, orange word on the light page */
function logo(cx, y, align = 'center') {
  const hh = S(n('lh', 60)), hw = hh * 64 / 56, fpx = hh * 0.66, gap = hh * 0.2;
  ctx.save(); ctx.font = `800 ${fpx}px ${DISPLAY}`; ctx.letterSpacing = `${-0.035 * fpx}px`;
  const tw = ctx.measureText('stemgrid').width, x0 = align === 'left' ? S(cx) : S(cx) - (hw + gap + tw) / 2, cy = S(y);
  if (headImg) ctx.drawImage(headImg, x0, cy - hh / 2, hw, hh);
  ctx.fillStyle = BRAND; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillText('stemgrid', x0 + hw + gap, cy + hh * 0.06);
  ctx.restore();
}
