# Simulator (stand-alone)

Only the simulator: one full-screen page that mounts the shared engine from `packages/simulator`
(`@stemgrid/simulator/canvas`). Use it to build and test the simulator without the main app.

- `pnpm dev` here (or `pnpm dev:sim` at the root) → http://localhost:3003. `?demo` and `?demo=parts` work too.
- No accounts, no saving, no Supabase. The app bar's Save button and account menu are there (they are part of
  the engine's markup) but do nothing here: saving and accounts belong to the main app (`apps/stemgrid`).
- Not deployed. Students use the simulator inside the main app.
- The engine, its docs and its rules are in `packages/simulator/README.md`.
- `legacy/` is the original single-file prototype, kept for side-by-side comparison. It is not part of any app.
