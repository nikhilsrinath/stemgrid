// Bundles source/logo.js into logo.html, which draws the app icon. To make the PNGs:
//   node build-logo.mjs && ./make-logos.sh
import { build } from 'esbuild';
import fs from 'node:fs';
const r = await build({ entryPoints: ['source/logo.js'], bundle: true, minify: true, format: 'esm', write: false, target: 'es2022' });
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
fs.writeFileSync('logo.html', `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#000}canvas{display:block;width:100vw;height:100vh}</style><body><script type="module">${js}</script>`);
console.log('logo.html', Math.round(js.length / 1024) + ' KB');
