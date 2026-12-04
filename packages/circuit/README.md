# @stemgrid/circuit

The circuit solver for StemGrid's real-electronics lessons. Pure TypeScript, no three.js, no DOM.
See `docs/superpowers/specs/2026-12-04-electronics-parts-design.md`.

- `pnpm test` runs the tests (Node's built-in runner; Node 24 runs the TypeScript directly).
- `pnpm check` type-checks. Use only type syntax Node can strip (no `enum`), and end relative imports in `.ts`.
