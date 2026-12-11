# Characters

StemGrid's collectible characters for the marketplace, as 3D vinyl-toy figures built in code with three.js.

Open **`nikolas.html`** (double click) to see Nikolas in 3D: drag to turn, scroll to zoom, pick a pose
(Hello, Wave, Clear lens, Cheer; keys 1–4), Turn on or off (space). **Picture** saves a transparent 1024×1024 PNG for
the marketplace card, and **3D model** downloads a `.glb` you can use anywhere (Blender, three.js, Unity, model viewers).

After editing `source/`, run `pnpm build` in this folder.

- `source/kit.js` shared shapes and materials (sculpted spheres, cords, cloth shells, vinyl and cloth materials)
- `source/nikolas.js` Nikolas: spiky blue hair, orange ski goggles, navy hoodie. `createNikolas()` returns
  `{ object, update(dt), pose(id), rest(), poses, name, tagline }`. He stands on y = 0, faces +z and is about 3 units tall.
  It can also stand in for Max in the game when a learner picks him in the store: `talk(on)`, `lookAt(x, y)`, `poke()`
  and `moods` (each of Max's moods, `surf` and `surfcool` included, to one of his poses). `packages/mascot/source/buddy.js`
  wraps him for the guide and every big scene. A new character needs the same to replace Max.
- `source/freeze.js` the streak freeze power-up: a block of ice with a flame frozen inside, a snow cap, orbiting
  shards. Same shape as Nikolas (`createFreeze()`); poses Chill and Glow. Open `freeze.html` to see it.
- `source/heart.js` the heart power-up: a puffy candy-red heart with a gold lightning bolt, little hearts circling it.
  `createHeart()`; poses Float and Beat. Open `heart.html` to see it.
- `source/viewer.html`, `source/viewer.js` the viewer page; `build.mjs` bundles it into one HTML file per character

The app uses a character two ways (`apps/stemgrid/src/market/`): as pictures for the marketplace (square, transparent
.webp, 720px, cropped from the viewer's Picture camera, in `apps/stemgrid/public/market/characters/`) and live in its
showroom, which imports `@stemgrid/characters/<id>` (add the id to `exports` in package.json and to `models.ts`).

The store's character select also shows each character's **portrait**, styled on StemGrid's app icon: its headshot in a
white sticker outline on a transparent square (`<id>-face.webp`); the app draws the sunburst behind it in the character's
colour. `node build.mjs && node make-portraits.mjs` renders them all in headless Chrome (`portrait.html?id=<id>`, from
`source/portrait.js`, frames the group named `head` the way `packages/mascot/source/logo.js` frames Max; Max's own comes
from `packages/mascot/logo.html?bg=none`).

To add a character: write `source/<id>.js` with the same shape as `nikolas.js` (its head, hair and ears in a group named
`head`), add it to `MAKERS` in `viewer.js` and `portrait.js`, to `CHARACTERS` in `build.mjs` and to `PORTRAITS` in
`make-portraits.mjs`, then build and render its portrait. In the app give it `face`, `model` and a `stage` colour.
