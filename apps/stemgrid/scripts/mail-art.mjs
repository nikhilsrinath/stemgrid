// Renders every picture Max's emails use into public/mail (src/mail/ui.ts `asset()`), with headless Chrome.
//   node scripts/mail-art.mjs            (from apps/stemgrid; first: cd packages/mascot && node build-logo.mjs)
// - max-<mood>.png: Max full-body in an emotion, transparent (packages/mascot/emote.html)
// - universe-<n>.jpg: the universe's planet (as src/learn/Planet.tsx draws it, all four rings lit) with Max
//   celebrating on top, on its sky (day or night), for "universe complete"; planet-<n>.png: the small planet
// - char-<id>.jpg / char-<id>-face.png: a store character on its store-portrait sunburst, for "you can afford it"
// - mystery-box.png, logo.png
// A new universe: add it to UNIVERSES. A new character: add it to CHARACTERS (and render its pictures in the store).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'public/mail');
const MASCOT = path.resolve(ROOT, '../../packages/mascot');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'mail-art-'));
fs.mkdirSync(OUT, { recursive: true });

const MOODS = ['happy', 'excited', 'cool', 'sleepy', 'celebrating', 'charging', 'love', 'thinking', 'surprised', 'winking'];
const UNIVERSES = [
  { n: 0, theme: { c: '#5ccf6a', c2: '#2fae7a', dk: '#1f7a3a', day: true }, rings: 6 },
  { n: 1, theme: { c: '#f7c948', c2: '#ff9f1c', dk: '#c9921a', day: true } },
  { n: 2, theme: { c: '#e8833a', c2: '#f3462f', dk: '#bb5b16', day: true } },
  { n: 3, theme: { c: '#ff4f8b', c2: '#8b5cff', dk: '#c2185b' } },
  { n: 4, theme: { c: '#a77bf3', c2: '#7d74fa', dk: '#681dea' } },
];
const CHARACTERS = [{ id: 'nikolas', color: '#3b6df6', deep: '#1d3fb8' }];

const chrome = (...args) => execFileSync(CHROME, ['--headless=new', '--allow-file-access-from-files', '--hide-scrollbars', ...args], { stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 << 20 });
const shot = (html, w, h, out, { transparent = false, scale = 2 } = {}) => {
  const f = path.join(TMP, `${path.basename(out)}.html`);
  fs.writeFileSync(f, `<!doctype html><meta charset="utf-8"><body style="margin:0;background:${transparent ? 'transparent' : '#fff'}">${html}`);
  const png = out.replace(/\.jpg$/, '.png');
  chrome(...(transparent ? ['--default-background-color=00000000'] : []), `--force-device-scale-factor=${scale}`, `--window-size=${w},${h}`, `--screenshot=${png}`, `file://${f}`);
  if (out.endsWith('.jpg')) { execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', png, '--out', out], { stdio: 'ignore' }); fs.rmSync(png); }
  console.log('  ', path.basename(out));
};
const fileUrl = p => `file://${p}`;

// 1. Max in each mood
for (const e of MOODS) {
  const dom = chrome('--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--virtual-time-budget=20000', '--window-size=600,600', '--dump-dom', `${fileUrl(path.join(MASCOT, 'emote.html'))}?e=${e}&size=460`).toString();
  const m = dom.match(/data:image\/png;base64,([A-Za-z0-9+/=]+)/);
  if (!m) throw new Error(`no picture for ${e}`);
  fs.writeFileSync(path.join(OUT, `max-${e}.png`), Buffer.from(m[1], 'base64'));
  console.log('  ', `max-${e}.png`);
}
const maxCelebrating = fileUrl(path.join(OUT, 'max-celebrating.png'));

// 2. planets (Planet.tsx's drawing, every ring lit)
const RINGS = [52, 61, 70, 79];
const ringsFor = n => (n === 4 ? RINGS : Array.from({ length: n }, (_, i) => 50 + (i * 32) / (n - 1)));   // as Planet.tsx
function planet({ c, c2, dk }, { stars = true, count = 4 } = {}) {
  const RS = ringsFor(count);
  const arc = (rx, front) => { const ry = rx * 0.26; return front ? `M${rx} 0A${rx} ${ry} 0 0 1 ${-rx} 0` : `M${-rx} 0A${rx} ${ry} 0 0 1 ${rx} 0`; };
  const rings = front => RS.map(rx => `<path d="${arc(rx, front)}" fill="none" stroke="${c}" stroke-width="3" filter="url(#glow)"/><path d="${arc(rx, front)}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>`).join('');
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const dots = stars ? Array.from({ length: 45 }, () => `<circle cx="${(rnd() * 180 - 90).toFixed(1)}" cy="${(rnd() * 124 - 122).toFixed(1)}" r="${[0.4, 0.5, 0.7, 0.9][Math.floor(rnd() * 4)]}" fill="#fff" opacity="${(0.35 + rnd() * 0.55).toFixed(2)}"/>`).join('') : '';
  const moons = RS.map((rx, i) => { const a = [0.6, 2.3, 4.1, 1.2, 3.2, 5.3][i]; const x = (rx * Math.cos(a)).toFixed(1), y = (rx * 0.26 * Math.sin(a)).toFixed(1); return `<circle cx="${x}" cy="${y}" r="2.2" fill="${c}"/><circle cx="${x}" cy="${y}" r="1" fill="#fff"/>`; }).join('');
  return `<svg viewBox="-90 -62 180 124" width="100%" style="display:block;overflow:visible">
<defs><radialGradient id="g" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff8dc"/><stop offset=".32" stop-color="${c}"/><stop offset=".72" stop-color="${c2}"/><stop offset="1" stop-color="${dk}"/></radialGradient>
<radialGradient id="a"><stop offset=".45" stop-color="${c}" stop-opacity=".22"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
<clipPath id="cl"><circle r="34"/></clipPath><filter id="glow" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.6"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
${dots}<circle r="58" fill="url(#a)"/><g transform="rotate(-16)">${rings(false)}</g>
<circle r="34" fill="url(#g)"/><g clip-path="url(#cl)" opacity=".22" fill="none" stroke="${dk}" stroke-width="5"><path d="M-40 -8c20 7 60 7 80 0M-40 12c20 6 60 6 80 0"/></g>
<circle r="34" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.5"/><g transform="rotate(-16)">${rings(true)}${moons}</g></svg>`;
}
for (const { n, theme, rings = 4 } of UNIVERSES) {
  const sky = theme.day
    ? 'radial-gradient(circle at 50% 62%,#ffffff 0,#e6f5ff 30%,#cfeaff 62%)'
    : 'radial-gradient(circle at 50% 60%,#3a2470 0,#141033 62%)';
  const clouds = theme.day ? [[40, 300, 150], [430, 250, 130], [80, 120, 90], [470, 90, 80]].map(([x, y, w]) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w * 0.34}px;background:#fff;border-radius:99px;opacity:.85;box-shadow:${w * 0.25}px ${-w * 0.12}px 0 ${w * 0.02}px #fff"></div>`).join('') : '';
  shot(`<div style="position:relative;width:600px;height:520px;overflow:hidden;background:${theme.day ? '#cfeaff' : '#141033'};background-image:${sky}">${clouds}
    <div style="position:absolute;left:0;top:70px;width:600px">${planet(theme, { stars: !theme.day, count: rings })}</div>
    <img src="${maxCelebrating}" style="position:absolute;left:190px;top:-6px;width:220px"></div>`, 600, 520, path.join(OUT, `universe-${n}.jpg`));
  shot(`<div style="width:128px;height:128px;display:flex;align-items:center"><div style="width:128px">${planet(theme, { stars: false, count: rings })}</div></div>`, 128, 128, path.join(OUT, `planet-${n}.png`), { transparent: true });
}

// 3. characters on their store sunburst (src/market/market.module.css .portrait)
const rays = at => `<div style="position:absolute;inset:-40%;rotate:-7deg;background:repeating-conic-gradient(from 0deg at ${at},rgba(255,250,225,.5) 0 23deg,transparent 23deg 30deg,rgba(255,250,225,.32) 30deg 44deg,transparent 44deg 60deg);-webkit-mask:radial-gradient(closest-side at ${at},#000 12%,rgba(0,0,0,.3) 100%)"></div>`;
const sun = (s, dk) => `radial-gradient(circle at 50% 52%,color-mix(in srgb,${s} 30%,#fff1b8) 0%,color-mix(in srgb,${s} 75%,#ffd27a) 22%,${s} 48%,${dk} 78%)`;
const BOLT = 'M.12-.5-.2.06H.02L-.12.5.24-.1H.02L.16-.5Z';
const sparkle = (x, y, r) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z"/>`;
for (const ch of CHARACTERS) {
  const pics = path.join(ROOT, 'public/market/characters');
  shot(`<div style="position:relative;width:600px;height:470px;overflow:hidden;background:${sun(ch.color, ch.deep)}">${rays('50% 52%')}
    <div style="position:absolute;inset:0;z-index:2;background:linear-gradient(${ch.deep} 0,transparent 26%)"></div>
    <svg viewBox="0 0 600 470" style="position:absolute;inset:0"><g fill="#ffe34d" stroke="#1a2f8a" stroke-width=".07" stroke-linejoin="round" style="filter:drop-shadow(0 0 6px rgba(255,245,170,.9))">
      ${[[95, 95, -20, 60], [505, 85, 23, 54], [80, 360, 14, 48], [520, 350, -17, 52]].map(([x, y, r, s]) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="${BOLT}"/>`).join('')}</g>
      <g fill="#fff">${sparkle(190, 58, 18)}${sparkle(430, 47, 13)}${sparkle(46, 234, 14)}${sparkle(556, 222, 16)}</g></svg>
    <img src="${fileUrl(path.join(pics, `${ch.id}-cheer.webp`))}" style="position:absolute;left:115px;top:40px;width:370px;z-index:3;filter:drop-shadow(0 18px 22px rgba(10,20,80,.45))"></div>`,
  600, 470, path.join(OUT, `char-${ch.id}.jpg`));
  shot(`<div style="position:relative;width:160px;height:160px;overflow:hidden;border-radius:30px;background:${sun(ch.color, ch.deep).replace('at 50% 52%', 'at 50% 50%')}">${rays('50% 50%')}
    <img src="${fileUrl(path.join(pics, `${ch.id}-face.webp`))}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></div>`, 160, 160, path.join(OUT, `char-${ch.id}-face.png`), { transparent: true });
}

// 4. the mystery box (the app's: StemGrid red, gold trims and question mark) and the logo
shot(`<svg viewBox="0 0 200 190" width="200" height="190" style="display:block">
  <defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff3b41"/><stop offset="1" stop-color="#c20d14"/></linearGradient>
  <linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a5f"/><stop offset="1" stop-color="#d9141b"/></linearGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="#ffe27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="100" cy="60" rx="90" ry="50" fill="url(#glow)"/>
  <rect x="30" y="72" width="140" height="104" rx="14" fill="#7d0a0e"/><rect x="30" y="66" width="140" height="104" rx="14" fill="url(#f)"/>
  <rect x="88" y="66" width="24" height="104" fill="#ffcf4a"/><rect x="88" y="66" width="7" height="104" fill="#fff2b0" opacity=".6"/>
  <rect x="20" y="52" width="160" height="34" rx="12" fill="#8f0b10"/><rect x="20" y="46" width="160" height="34" rx="12" fill="url(#t)"/>
  <rect x="86" y="46" width="28" height="34" fill="#ffcf4a"/>
  <path d="M100 46c-10-22-38-26-40-12s28 12 40 12c12 0 42 2 40-12s-30-10-40 12z" fill="#ffcf4a" stroke="#d99a00" stroke-width="3"/>
  <text x="100" y="150" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="46" fill="#ffcf4a" stroke="#a36e00" stroke-width="2">?</text>
  <path d="M38 30l4 8 8 4-8 4-4 8-4-8-8-4 8-4z M168 20l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#fff"/></svg>`, 200, 190, path.join(OUT, 'mystery-box.png'), { transparent: true });
fs.copyFileSync(path.resolve(ROOT, '../../logos/max-sun-180.png'), path.join(OUT, 'logo.png'));
console.log('   logo.png');
fs.rmSync(TMP, { recursive: true, force: true });
