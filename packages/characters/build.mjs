// Bundles each character's viewer into one file that opens with a double click: nikolas.html, ...
import { build } from 'esbuild';
import fs from 'node:fs';

const CHARACTERS = ['nikolas', 'freeze', 'heart'];
for (const id of CHARACTERS) {
  const r = await build({
    entryPoints: ['source/viewer.js'], bundle: true, minify: true, format: 'esm', write: false, target: 'es2022',
    define: { CHARACTER: JSON.stringify(id) },
  });
  const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
  fs.writeFileSync(`${id}.html`, fs.readFileSync('source/viewer.html', 'utf8').replace('/*BUNDLE*/', () => js));
  console.log(`${id}.html`, Math.round(js.length / 1024) + ' KB');
}
