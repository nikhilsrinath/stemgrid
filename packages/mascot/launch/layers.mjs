// Exports the Product Hunt posters' pieces as transparent 1920 × 1149 PNG layers for the launch film (assets/layers).
// Each poster page has a layer mode (source/hunt*.js: &layer=world|hook|xp|panel0..2, &nologo). Laid out in poster
// units (1270 × 760), 1.512 px a unit: the film shows units y 23–737 (the layer's middle 1080 rows).
//   node build-logo.mjs && node launch/layers.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname), root = path.dirname(here), out = path.join(here, 'assets/layers');
const JOBS = [
  ['w0', 'hunt6', 'world'], ['w1', 'hunt', 'world'], ['w2', 'hunt2', 'world'], ['w3', 'hunt3', 'world'], ['w4', 'hunt4', 'world'], ['w5', 'hunt5', 'world'],
  ['h1', 'hunt', 'hook'], ['h2', 'hunt2', 'hook'], ['h3', 'hunt3', 'hook'], ['h4', 'hunt4', 'hook'], ['h5', 'hunt5', 'hook'], ['h6', 'hunt6', 'hook'],
  ['xp', 'hunt2', 'xp'], ['p0', 'hunt5', 'panel0'], ['p1', 'hunt5', 'panel1'], ['p2', 'hunt5', 'panel2'],
];
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'layers-')), port = 9500 + Math.floor(Math.random() * 300);
const ch = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) { await sleep(200); try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); } catch {} }
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable');
for (const [name, page, layer] of JOBS) {
  await send('Page.navigate', { url: `file://${root}/${page}.html?w=3840&h=2298&layer=${layer}&nologo=1` });
  let ok = false;
  for (let i = 0; i < 300 && !ok; i++) { await sleep(200); ok = (await send('Runtime.evaluate', { expression: 'document.title' })).result?.result?.value === 'ready'; }
  if (!ok) throw new Error('timed out: ' + name);
  const r = await send('Runtime.evaluate', { expression: `(() => { const s = document.querySelector('canvas'), c = document.createElement('canvas'); c.width = 1920; c.height = 1149;
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(s, 0, 0, 1920, 1149); return c.toDataURL('image/png'); })()` });
  fs.writeFileSync(path.join(out, name + '.png'), Buffer.from(r.result.result.value.split(',')[1], 'base64'));
  console.log(name);
}
ws.close(); ch.kill(); setTimeout(() => { try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} }, 800);
