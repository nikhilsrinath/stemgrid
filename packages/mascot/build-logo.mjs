// Bundles the still pictures of Max into pages that draw them once:
//   source/logo.js  -> logo.html   the app icon        (node build-logo.mjs && ./make-logos.sh)
//   source/cover.js -> cover.html  the social covers   (node build-logo.mjs && ./make-cover.sh)
//   source/poster.js -> poster.html the square social poster (node build-logo.mjs && ./make-poster.sh)
//   source/peek.js   -> peek.html   the launching-soon poster (node build-logo.mjs && PAGE=peek ./make-poster.sh)
//   source/hunt.js   -> hunt.html   the Product Hunt hero, 1270 × 760 (see the top of source/hunt.js)
//   source/hunt2.js  -> hunt2.html  the second Product Hunt image: how a lesson feels (see the top of source/hunt2.js)
//   source/hunt3.js  -> hunt3.html  the third Product Hunt image: start in a minute (see the top of source/hunt3.js)
//   source/hunt4.js  -> hunt4.html  the fourth Product Hunt image: learn on any screen (see the top of source/hunt4.js)
//   source/hunt5.js  -> hunt5.html  the fifth Product Hunt image: feels like playing (see the top of source/hunt5.js)
//   source/hunt6.js  -> hunt6.html  the sixth (closing) Product Hunt image: the tagline and Max, centred (see the top of source/hunt6.js)
//   source/share.js  -> share.html  the site's share picture, 1200 × 630 (see the top of source/share.js)
//   source/coming.js -> coming.html the "Max is coming to save the world" teaser (see the top of source/coming.js)
//   source/time.js   -> time.html   the "The Time has Come" teaser: Max on a moon (see the top of source/time.js)
//   source/worry.js  -> worry.html  "Want to build a Robot?" / "No worries, Max is here!": two panels, Max popping out (see the top of source/worry.js)
//   source/how.js    -> how.html    the landing's How it works pictures (apps/stemgrid/scripts/how-art.mjs)
//   source/emote.js  -> emote.html  Max full-body in one emotion, transparent: the email pictures (apps/stemgrid/scripts/mail-art.mjs)
//   source/parents.js -> parents.html "Turn screen time into skill time": the parents poster (see the top of source/parents.js)
import { build } from 'esbuild';
import fs from 'node:fs';
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,500..800&display=block">';
const FREDOKA = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Fredoka:wght@600;700&display=block">';
const JAKARTA = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,500..800&family=Plus+Jakarta+Sans:wght@600;700;800&display=block">';
const NUNITO = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Anton&family=Nunito:wght@700;800;900&display=block">';
for (const [name, head] of [['logo', ''], ['cover', FONTS], ['poster', FREDOKA], ['peek', NUNITO], ['hunt', JAKARTA], ['hunt2', JAKARTA], ['hunt3', JAKARTA], ['hunt4', JAKARTA], ['hunt5', JAKARTA], ['hunt6', JAKARTA], ['share', FONTS], ['coming', FONTS], ['time', FONTS], ['worry', FONTS], ['parents', JAKARTA], ['how', JAKARTA], ['emote', '']]) {
  const r = await build({ entryPoints: [`source/${name}.js`], bundle: true, minify: true, format: 'esm', write: false, target: 'es2022' });
  const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
  fs.writeFileSync(`${name}.html`, `<!doctype html><meta charset="utf-8">${head}<style>html,body{margin:0;background:#000}canvas{display:block;width:100vw;height:100vh}</style><body><script type="module">${js}</script>`);
  console.log(`${name}.html`, Math.round(js.length / 1024) + ' KB');
}
