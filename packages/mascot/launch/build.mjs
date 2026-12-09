// Bundles the film's code (source/launch.js, with three.js and Max) into film.js, a classic script.
//   node launch/build.mjs   (from packages/mascot)
// Two guards keep the film deterministic, as HyperFrames needs: every Math.random() in the bundle (three.js's ids, Max's
// blinks) calls __filmRandom, a seeded generator the film resets; and three.js's own frame loops (requestAnimationFrame,
// wall-clock time) throw if anything starts one: the film only draws on hf-seek.
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const noFrameLoop = { name: 'no-frame-loop', setup(b) {
  b.onLoad({ filter: /three[\\/]build[\\/]three\.(core|module)\.js$/ }, a => ({ contents: fs.readFileSync(a.path, 'utf8').replace(/(context\.)?requestAnimationFrame\(/g, '__noFrameLoop('), loader: 'js' }));
} };
await build({ entryPoints: [path.join(here, '../source/launch.js')], bundle: true, minify: true, format: 'iife', target: 'es2022', outfile: path.join(here, 'film.js'),
  define: { 'Math.random': '__filmRandom' }, plugins: [noFrameLoop] });
console.log('film.js');
