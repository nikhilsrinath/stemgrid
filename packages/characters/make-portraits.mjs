// Renders every character's store portrait (its headshot in a white sticker outline, transparent, 720px) into
// apps/stemgrid/public/market/characters/<id>-face.webp, in headless Chrome. The app draws the sunburst behind it in
// the character's colour, so all the portraits match StemGrid's app icon. Run `node build.mjs` first (and, after
// changing Max, `node build-logo.mjs` in packages/mascot).
//   node make-portraits.mjs            every character
//   node make-portraits.mjs nikolas    just one
// A new character: add it to MAKERS in source/portrait.js and to PORTRAITS here.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(here, '../../apps/stemgrid/public/market/characters');
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SIZE = 720;
const PORTRAITS = {
  max: `file://${path.join(here, '../mascot/logo.html')}?bg=none&size=${SIZE}`,   // Max is drawn by the app icon's own code
  nikolas: `file://${path.join(here, 'portrait.html')}?id=nikolas&pose=wave&size=${SIZE}`,
};

const only = process.argv.slice(2);
for (const [id, url] of Object.entries(PORTRAITS)) {
  if (only.length && !only.includes(id)) continue;
  const dom = execFileSync(CHROME, ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files',
    '--virtual-time-budget=20000', '--window-size=800,800', '--dump-dom', url], { maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'ignore'] }).toString();
  const m = dom.match(/<pre id="png"[^>]*>data:image\/webp;base64,([A-Za-z0-9+/=]+)<\/pre>/);
  if (!m) throw new Error(`${id}: the page drew no picture`);
  fs.writeFileSync(path.join(OUT, `${id}-face.webp`), Buffer.from(m[1], 'base64'));
  console.log(`${id}-face.webp`);
}
