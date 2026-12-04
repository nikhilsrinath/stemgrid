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

**Pictures.** The engine loads part pictures from `/assets/` (`IMG = '/assets/'`). They live in `assets/` here.
Every app that shows the simulator runs `node ../../packages/simulator/scripts/copy-assets.mjs public` in its
`predev` and `prebuild`, and gitignores `public/assets/modules/` and `public/assets/products/`.

three.js is pinned to **0.160.0**; keep it pinned.
