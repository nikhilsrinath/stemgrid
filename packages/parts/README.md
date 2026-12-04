# @stemgrid/parts

Real hobby-electronics parts in 3D, built in code at real size (millimetres), for StemGrid's lessons.
Each builder returns a three.js `Group` plus its leg tips, and shows what `@stemgrid/circuit` says (glow, popped,
pressed). three.js is a peer dependency (`^0.187.0`, the same as `packages/mascot`). Shipped as source.

- `pnpm check` type-checks.
- See every part at http://localhost:3001/dev/parts (`pnpm dev:app`; development only).
