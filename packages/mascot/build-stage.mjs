// Packs source/stage.js (with its own three.js) into one module for another site:
//   pnpm build:stage  (writes apps/stemgrid/public/mascot/stage.js; then raise ?v= in apps/stemgrid/src/landing/stage.ts)
//   pnpm build:blog (writes apps/stemgrid/public/guides/assets/max.js from source/blog.js, a plain script for the guide pages)
//   pnpm build:onboard (writes public/mascot/onboard.js from source/onboard.js; then raise ?v= in apps/stemgrid/src/onboard/stage.ts)
import { build } from 'esbuild';
import fs from 'node:fs'; import path from 'node:path';
const out = process.argv[2] ?? '../../apps/stemgrid/public/mascot/stage.js', entry = process.argv[3] ?? 'source/stage.js';
const iife = process.argv[4] === 'iife';   // a plain script setting window.StemGridMax (the guide pages)
const noExporter = { name: 'no-exporter', setup(b) { b.onLoad({ filter: /GLTFExporter\.js$/ }, () => ({ contents: 'export class GLTFExporter {}' })); } };
fs.mkdirSync(path.dirname(out), { recursive: true });
await build({ entryPoints: [entry], bundle: true, minify: true, format: iife ? 'iife' : 'esm', ...(iife ? { globalName: 'StemGridMax' } : {}), target: 'es2022', outfile: out, plugins: [noExporter] });
console.log(out, Math.round(fs.statSync(out).size / 1024) + ' KB');
