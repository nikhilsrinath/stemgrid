# Characters

StemGrid's collectible characters for the marketplace, as 3D vinyl-toy figures built in code with three.js.

Open **`nikolas.html`** (double click) to see Nikolas in 3D: drag to turn, scroll to zoom, pick a pose
(Hello, Wave, Clear lens, Cheer; keys 1–4), Turn on or off (space). **Picture** saves a transparent 1024×1024 PNG for
the marketplace card, and **3D model** downloads a `.glb` you can use anywhere (Blender, three.js, Unity, model viewers).

After editing `source/`, run `pnpm build` in this folder.

- `source/kit.js` shared shapes and materials (sculpted spheres, cords, cloth shells, vinyl and cloth materials)
- `source/nikolas.js` Nikolas: spiky blue hair, orange ski goggles, navy hoodie. `createNikolas()` returns
  `{ object, update(dt), pose(id), rest(), poses, name, tagline }`. He stands on y = 0, faces +z and is about 3 units tall.
- `source/freeze.js` the streak freeze power-up: a block of ice with a flame frozen inside, a snow cap, orbiting
  shards. Same shape as Nikolas (`createFreeze()`); poses Chill and Glow. Open `freeze.html` to see it.
- `source/heart.js` the heart power-up: a puffy candy-red heart with a gold lightning bolt, little hearts circling it.
  `createHeart()`; poses Float and Beat. Open `heart.html` to see it.
- `source/viewer.html`, `source/viewer.js` the viewer page; `build.mjs` bundles it into one HTML file per character

The app uses a character two ways (`apps/stemgrid/src/market/`): as pictures for the marketplace (square, transparent
.webp, 720px, cropped from the viewer's Picture camera, in `apps/stemgrid/public/market/characters/`) and live in its
showroom, which imports `@stemgrid/characters/<id>` (add the id to `exports` in package.json and to `models.ts`).

To add a character: write `source/<id>.js` with the same shape as `nikolas.js`, add it to `MAKERS` in `viewer.js`
and to `CHARACTERS` in `build.mjs`, then build.
