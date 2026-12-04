// Copies the simulator's pictures into an app's public folder, where the engine loads them (IMG = '/assets/').
//   packages/simulator/assets/{modules,products}  →  <publicDir>/assets/{modules,products}
// Each app calls copyAssets() from its next.config.ts, which Next.js loads for every `next dev` and `next build`,
// so the pictures are there whatever build command runs. The copies are gitignored in each app, so the package
// stays the one source of truth. It can also be run by hand:  node copy-assets.mjs <publicDir>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), 'assets');

export function copyAssets(publicDir) {
  for (const dir of ['modules', 'products']) {
    const from = path.join(SRC, dir);
    if (!fs.existsSync(from)) throw new Error(`copy-assets: missing ${from}`);
    // overwrite in place (no delete first): a running dev server may be serving these files
    fs.cpSync(from, path.resolve(publicDir, 'assets', dir), { recursive: true, force: true });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const publicDir = process.argv[2];
  if (!publicDir) { console.error('copy-assets: give the app\'s public folder, e.g. "public"'); process.exit(1); }
  copyAssets(publicDir);
  console.log(`copy-assets: simulator pictures copied into ${path.resolve(publicDir, 'assets')}`);
}
