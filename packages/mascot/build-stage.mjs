// Packs source/stage.js (with its own three.js) into one module for another site:
//   pnpm build:stage  (writes apps/stemgrid/public/mascot/stage.js; then raise ?v= in apps/stemgrid/src/landing/stage.ts)
//   pnpm build:onboard (writes public/mascot/onboard.js from source/onboard.js; then raise ?v= in apps/stemgrid/src/onboard/stage.ts)
import { build } from 'esbuild';
import fs from 'node:fs'; import path from 'node:path';
const out = process.argv[2] ?? '../../apps/stemgrid/public/mascot/stage.js', entry = process.argv[3] ?? 'source/stage.js';
const noExporter = { name: 'no-exporter', setup(b) { b.onLoad({ filter: /GLTFExporter\.js$/ }, () => ({ contents: 'export class GLTFExporter {}' })); } };
fs.mkdirSync(path.dirname(out), { recursive: true });
await build({ entryPoints: [entry], bundle: true, minify: true, format: 'esm', target: 'es2022', outfile: out, plugins: [noExporter] });
console.log(out, Math.round(fs.statSync(out).size / 1024) + ' KB');
