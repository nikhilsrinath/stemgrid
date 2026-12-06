# @stemgrid/simulator

The 3D simulator of the StemGrid Quark kit: the one copy of the engine, used by the main app (`apps/stemgrid`),
the stand-alone simulator (`apps/simulator`) and the portal (`apps/portal`). Shipped as source; each Next.js app
lists it in `transpilePackages`.

| Import | What it is |
|---|---|
| `@stemgrid/simulator/engine` | `startSimulator(opts)` and its types (`Simulator`, `Tutor`, `TableFacts`, `PointSpec`) |
| `@stemgrid/simulator/markup` | the simulator's HTML, set as the host element's `innerHTML` |
| `@stemgrid/simulator/styles` | its stylesheet (styles `html`, `body` and every `button`: add it only while mounted) |
| `@stemgrid/simulator/types` | `BuildData`, what `serialize()` returns |
| `@stemgrid/simulator/canvas` | `SimulatorCanvas`, a host with no accounts or saving |
| `@stemgrid/simulator/copy-assets` | `copyAssets(publicDir)`, copies the part pictures into an app |

**Pictures.** The engine loads part pictures from `/assets/` (`IMG = '/assets/'`). They live in `assets/` here.
Every app that shows the simulator calls `copyAssets(path.join(process.cwd(), 'public'))` (from
`@stemgrid/simulator/copy-assets`) at the top of its `next.config.ts`, which Next.js loads for every dev start and
build, so no build hook is needed; it gitignores `public/assets/modules/` and `public/assets/products/`.

three.js is pinned to **0.160.0**; keep it pinned.

## How it is hosted

The simulator is the original imperative Three.js app, ported almost line for line. It is **not** made of React components:
- `engine.js`: the original module script, wrapped in `startSimulator()`, which returns a `stop()` cleanup function.
- `markup.js` / `styles.js`: the original HTML body and CSS as strings.

A host (`SimulatorCanvas` here, `SimulatorHost` in the main app, `PortalSimulatorHost` in the portal) adds the style tag, sets its element's innerHTML to the markup and calls `startSimulator()`; on unmount it calls `stop()` and removes both.

Rules for editing `engine.js`:
- Inside `startSimulator()`, the bare `addEventListener(...)` calls go to a local helper that attaches to `window` and records the listener, and `docOn(...)` does the same for `document`. Use these, not `window.addEventListener` or `document.addEventListener` directly, so `stop()` can remove them.
- Anything else global the engine creates (observers, audio, body classes, elements appended to `document.body`) needs undoing in `stop()`. React Strict Mode mounts the page twice in dev, so leftovers show up straight away.
- Images are served from each app's `public/assets/` (`IMG = '/assets/'`), copied there from `assets/` here.

The original single-file prototype (`index.html`, `assets/`, `server.js`, `Start StemGrid.bat`) is kept in `apps/simulator/legacy/` for side-by-side comparison. It is not part of any app.

## Demo mode (`?demo`)

`?demo` runs the scripted build of a parking sensor, driven from outside through `window.__sgDemo.set(p)` (p = progress 0..1). The script itself (module positions, cable ports, code, timings in `S`) is the **DEMO DRIVER** section at the end of `engine.js`; it only runs with `?demo`, and it must work both ways (scrolling back undoes steps). Step timings in the main app's `src/landing/BuildDemo.tsx` (`STEP_AT`; that section is no longer on the landing page) must match `S`. Never call `.focus()` in demo mode: focusing inside the iframe scrolls the landing page back to it. Sound: `__sgDemo.sound(on)` pauses or resumes the engine's one AudioContext (create audio only through `audio()` in engine.js, so it starts paused while muted); BuildDemo turns sound on only while the section is on screen, so the finished build's buzzer stops when you scroll past.

## Engine architecture (`src/engine.js`)

The code is split into sections with `/* ===== SECTION ===== */` banners. Search for the banner text to find each part. In order:

1. **PARTS LIBRARY**: the `LIBRARY` array drives the parts library `#partsPal`, which has two layouts (`DESK`, `applyLayout`): on desktop (fine pointer, window over 760px, and always the landing demo) it is a plain sidebar list, picture + name per part, hidden with its header button and brought back with the `#partsFab` corner button (remembered in `localStorage['sg:side']`); on touch screens it is a card-grid dialog with category chips over the stage, opened from `#partsFab` in the bottom-right corner (`setPal`). Items with `live: true` can be dragged; the others show as "Soon".
2. **Scene setup and helpers**: renderer, camera, lights, and shared helpers: `mesh`, `rbox`, `mat`, `canvasTex` (procedural textures drawn on a canvas), `V`, `damp`.
3. **Module builders**: one `buildXxx(parts)` per module, modelled on the product photos. Small modules share `smallTray`, `trayFoot`, and `trayPort`.
4. **`MODULES` registry**: the central definition table. Each entry has `name`, `foot` (footprint in plate-local units), `ports` (Zap socket positions and pin labels), `build`, and an optional `sim` block. `board: true` marks the Quark controller.
5. **BRAIN (simulation layer)**: a board "sees" every module that is cabled to its ports (`linkedTo`, `boardOf`, `powered`). `simTick` runs about every 0.1 s. It ticks sensors first (`sim.role === 'sensor'`, `sim.readings`), then outputs (`sim.role === 'output'`, `sim.tick(m, {board, sensors}, time)`). Board buttons go through `boardInput` to `sim.input`. **To add a module, write a builder and add a `MODULES` entry with a `sim` block. The simulation core does not need changes.** This section also holds the OLED firmware (boot → menu → app screens in `OLED_SCREENS`) and the 128×64 1-bit drawing primitives.
6. **Scene objects**: the `plates`, `modules`, and `cables` arrays, plus `makePlate`, `makeModule`, `makeCable`, placement and fit queries (`clampOnPlate`, `moduleFits`, snapping to hole centres), and the removal functions.
7. **CABLE GEOMETRY**, **SELECTION + INSPECTOR** (the right-side panel; module `sim.panel` supplies its controls), **ACTIONS**, **POINTER / DRAG ENGINE** (raycast dragging, ghost footprints, dragging from the parts library (on touch the dialog fades out while a part is held and letting go on the corner button cancels; on desktop letting go back over the sidebar cancels; a tap or click on a part drops it mid-table via `addToTable`), keyboard shortcuts), **UI STATE**.
8. **CODE**: a custom interpreter for a Python subset: `pyLex` → `pyParse` → AST → generator-based `pyExec`/`pyEval`. Every statement is a `yield`, so programs can `sleep`, highlight the current line, and loop forever without freezing the page (`PY_BUDGET` steps per frame). Each board runs its own program (`runCode(board)`, `board.prog`). The functions a program can call are defined in `pyApi(board, P)`. `def`, `import`, and f-strings are rejected on purpose with friendly errors. Error messages are written for students, so keep that tone. `CODE_EXAMPLES` fills the examples dropdown.
**Touch (iPad, tablets)** lives in POINTER / DRAG ENGINE after `pressAt`. Touch pointers on the canvas never reach OrbitControls (`stopImmediatePropagation`); the touch layer does it all: a finger on a part waits until it's a tap (select / press), a move past `TAP_SLOP` (drag the part) or a `HOLD_MS` hold (grab), and a second finger before that turns it into a pinch with nothing selected. One finger on empty table orbits, two fingers pinch-zoom / pan / twist (through `zoomBy`, `panBy`, `orbitBy`). In the parts dialog a finger picks a part up when it moves sideways or holds still for `LIFT_MS` (`sidePend`), so the grid still scrolls. The dialog closes on a plain tap on the table, Esc, P or its X, and opens by itself on an empty build. The main app's `src/app/simulator/layout.tsx` sets a no-zoom viewport so iPad Safari never zooms the page itself; `src/app/ViewportGuard.tsx` (root layout) puts the right viewport tag back after client-side navigation away from the simulator and makes WebKit re-measure after the iPad is turned.

**Port close-up** (next to `camTween`, `portCam`): as soon as a free Zap plug is picked up (`startDrag` → `portCamStart`), the camera glides in close (same viewing angle, `PORT_CAM.dist`) and then follows the plug wherever it's dragged, keeping it centred in the part of the view not covered by right-hand panels (`clearCentreX`: the inspector, the code panel and anything marked `data-stage-overlay`, such as TinkerAI's progress panel). It follows the plug into the port, waits for `connected`, then glides back to the saved view; dropping short (`portCamEnd`) glides back too. Picking up a plugged-in plug doesn't zoom. While the plug is still held, `stepPortCam` re-anchors `drag.offset` every frame so the plug doesn't drift as the view moves. Any camera move of the student's own (`zoomBy`, `panBy`, `orbitBy`, OrbitControls `start`, Reset view, `load`) cancels it. Off in demo mode and with prefers-reduced-motion.

9. **CONTROLS + LOOP**: wheel and trackpad navigation, then `renderer.setAnimationLoop`. Rendering is **on demand**: a frame is drawn only when the positions in the scene change or `forceFrames > 0`. Code that changes what's on screen without moving anything (materials, textures, emissive values) must call `kick()`, or the change won't appear.

10. **SAVE + LOAD** (just before the end): `serialize()` returns the build as JSON (format v1, documented in the banner comment); `load(data)` rebuilds it with everything snapped into place. Only what a student set is saved: each kind's knobs are listed in `PERSIST`. **If you add engine state worth keeping (a new module knob, say), add it to `PERSIST` and, if it is smoothed, snap it in `load`.** `snapshot()` returns a 480×300 webp of the table for the projects page.

`startSimulator(opts)` returns `{ stop, serialize, load, snapshot, toast, isEmpty }` (types in `engine.d.ts`). `opts.onChange()` fires from `changed()`, code edits and inspector controls. Demo mode never calls it.

`/simulator?demo=parts` is the Course page's turntable (`src/app/(app)/course/Explorer.tsx` embeds it). It runs as demo mode, without the demo driver: no UI, a see-through canvas (`body.showcase` in `styles.js`), and one real part at a time picked with `window.__sgShow.show(id)` (see SHOWCASE DRIVER in `engine.js`). New parts show up there automatically once they're in `MODULES`; add them to `course/parts.ts` too.


## Conventions

- World units: the base plate is a 16×16 hole grid (`PLATE`). A module's `foot` and `ports` are in its local frame, with the Zap socket at the front (+z).
- Numeric ranges and behaviour are meant to match the real parts (DHT11 range and refresh rate, the servo's 0–180°, the passive buzzer playing any pitch, and so on). Comments cite the brochure or product photos. Keep that realism when changing modules.
- The RGB LED exists only in the simulator. It is not one of the 13 kit modules.
- The Arduino Uno R3 (`uno`, `buildUno`) is a display model at real size (68.6 × 53.3 mm, 1 unit = 10 mm), built from the R3 reference layout with plain silkscreen (no Arduino logo). It has no Zap ports (`ports: []`), so nothing can be cabled to it and it runs no code; the inspector has a branch for modules without ports.

