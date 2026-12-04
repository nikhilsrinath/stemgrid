// Copies the simulator's pictures into an app's public folder, where the engine loads them (IMG = '/assets/').
// Run from an app's predev / prebuild:  node ../../packages/simulator/scripts/copy-assets.mjs public
//   packages/simulator/assets/{modules,products}  →  <publicDir>/assets/{modules,products}
// The copies are gitignored in each app, so the package stays the one source of truth.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const publicDir = process.argv[2];
if (!publicDir) { console.error('copy-assets: give the app\'s public folder, e.g. "public"'); process.exit(1); }

const src = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), 'assets');
for (const dir of ['modules', 'products']) {
  const from = path.join(src, dir);
  if (!fs.existsSync(from)) { console.error(`copy-assets: missing ${from}`); process.exit(1); }
  const to = path.resolve(publicDir, 'assets', dir);
  fs.rmSync(to, { recursive: true, force: true });
  fs.cpSync(from, to, { recursive: true });
}
console.log(`copy-assets: simulator pictures copied into ${path.resolve(publicDir, 'assets')}`);
