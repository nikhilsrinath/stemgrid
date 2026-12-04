# @stemgrid/parts

Real hobby-electronics parts in 3D, built in code at real size (millimetres): breadboard, jumper wires, 9 V battery
with snap clip, resistor, 5 mm LED, push button and electrolytic capacitor. "Real but friendly": real proportions
and details, no faces, no real brands. Design: `docs/superpowers/specs/2026-12-04-electronics-parts-design.md`.

## Use

```ts
import { buildBreadboard, buildLed, placeOnBoard } from '@stemgrid/parts';

const board = buildBreadboard();                 // board.group: add it to your scene
const led = buildLed('red');
placeOnBoard(led, board, { anode: '14e', cathode: '15e' });
led.setState({ brightness: 0.8 });               // from @stemgrid/circuit's snapshot
led.update(dt);                                  // every frame: glow flicker, smoke
led.dispose();                                   // frees what the part owns (shared materials stay)
```

- Every builder returns a `PartObject`: `group`, `legTips` (keyed by the catalog's leg ids), `setState`,
  `update`, `dispose`. `setState(s, true)` shows a state without its effects (a part rebuilt already broken).
- Parts don't depend on a renderer: they rely on the scene's environment map (the gallery uses `RoomEnvironment`
  with neutral tone mapping, like Max).
- three.js is a peer dependency (`^0.187.0`, the same as `packages/mascot`). Shipped as source.

## Develop

- `pnpm check` type-checks; `pnpm test` runs the disposal and placement tests (Node, no DOM).
- See every part, and live circuits, at http://localhost:3001/dev/parts (`pnpm dev:app`; development only).
- Anything cached at module level and reused by several parts is marked with `markShared()` (or
  `userData.shared`), and `dispose()` never frees it. `placeOnBoard` throws if a leg would miss its hole by over 0.5 mm.
