// Bundles source/ into one file, mascot.html, that opens with a double click.
import { build } from 'esbuild';
import fs from 'node:fs';
const r = await build({ entryPoints: ['source/viewer.js'], bundle: true, minify: true, format: 'esm', write: false, target: 'es2022' });
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\/script');
fs.writeFileSync('mascot.html', fs.readFileSync('source/viewer.html', 'utf8').replace('/*BUNDLE*/', () => js));
console.log('mascot.html', Math.round(js.length / 1024) + ' KB');
