// Bundles the still pictures of Max into pages that draw them once:
//   source/logo.js  -> logo.html   the app icon        (node build-logo.mjs && ./make-logos.sh)
//   source/cover.js -> cover.html  the social covers   (node build-logo.mjs && ./make-cover.sh)
import { build } from 'esbuild';
import fs from 'node:fs';
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,500..800&display=block">';
for (const [name, head] of [['logo', ''], ['cover', FONTS]]) {
  const r = await build({ entryPoints: [`source/${name}.js`], bundle: true, minify: true, format: 'esm', write: false, target: 'es2022' });
  const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
  fs.writeFileSync(`${name}.html`, `<!doctype html><meta charset="utf-8">${head}<style>html,body{margin:0;background:#000}canvas{display:block;width:100vw;height:100vh}</style><body><script type="module">${js}</script>`);
  console.log(`${name}.html`, Math.round(js.length / 1024) + ' KB');
}
