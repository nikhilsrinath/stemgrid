// Renders the landing's "How it works" pictures, public/landing/how-{watch,try,build}.webp (1440 × 960), from
// packages/mascot/how.html (source/how.js). First: cd packages/mascot && node build-logo.mjs
//   node scripts/how-art.mjs [watch|try|build ...]
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
// sharp comes with Next (its image optimiser), so borrow it from there
const req = createRequire(import.meta.url), sharp = createRequire(req.resolve('next/package.json'))('sharp');

const here = path.dirname(fileURLToPath(import.meta.url));
const page = path.resolve(here, '../../../packages/mascot/how.html');
const outDir = path.resolve(here, '../public/landing');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const scenes = process.argv.slice(2).length ? process.argv.slice(2) : ['watch', 'try', 'build'];
const tmp = mkdtempSync(path.join(tmpdir(), 'how-'));

for (const s of scenes) {
  const shot = path.join(tmp, `${s}.png`);
  execFileSync(CHROME, ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars', '--allow-file-access-from-files',
    '--window-size=1200,800', '--force-device-scale-factor=2', '--virtual-time-budget=20000', `--screenshot=${shot}`,
    `file://${page}?scene=${s}&w=2400&h=1600`], { stdio: 'ignore' });
  await sharp(shot).resize(1440, 960).webp({ quality: 86 }).toFile(path.join(outDir, `how-${s}.webp`));
  console.log(`how-${s}.webp`);
}
rmSync(tmp, { recursive: true, force: true });
