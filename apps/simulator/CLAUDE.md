# CLAUDE.md

The stand-alone simulator: a minimal Next.js app (port 3003) whose one page renders `SimulatorCanvas` from
`@stemgrid/simulator`. It has no accounts and is not deployed. Read `README.md` here, then
`packages/simulator/README.md` for the engine itself (architecture, rules for editing `engine.js`, demo modes).

Change the simulator in `packages/simulator`, never here: the main app (`apps/stemgrid`) and the portal use the
same package. The part pictures are copied into `public/assets/` by `copyAssets()` in `next.config.ts` and gitignored.
