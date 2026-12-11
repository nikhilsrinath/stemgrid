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

// the portrait page (one for every character, ?id=…): make-portraits.mjs renders the store's headshots with it
{
  const r = await build({ entryPoints: ['source/portrait.js'], bundle: true, minify: true, format: 'esm', write: false, target: 'es2022' });
  const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
  fs.writeFileSync('portrait.html', `<!doctype html><meta charset="utf-8"><title>Portrait</title><body style="margin:0;display:grid;place-items:center;min-height:100vh"><script type="module">${js}</script>`);
  console.log('portrait.html', Math.round(js.length / 1024) + ' KB');
}
