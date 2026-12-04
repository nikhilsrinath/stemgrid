# @stemgrid/circuit

The circuit solver for StemGrid's real-electronics lessons, plus the breadboard grid and the part catalog.
Pure TypeScript: no three.js, no DOM. Design: `docs/superpowers/specs/2026-12-04-electronics-parts-design.md`.

## Use

```ts
import { Circuit, toElements, type Placement } from '@stemgrid/circuit';

const board: Placement[] = [
  { id: 'bat', part: 'battery9v', holes: { pos: 'T+1', neg: 'T-1' } },
  { id: 'w1', part: 'jumper', value: 'red', holes: { a: 'T+3', b: '10a' } },
  { id: 'r', part: 'resistor', value: 470, holes: { a: '10c', b: '14c' } },
  { id: 'led', part: 'led', value: 'red', holes: { anode: '14e', cathode: '15e' } },
  { id: 'w2', part: 'jumper', value: 'black', holes: { a: '15a', b: 'T-5' } },
];
const circuit = new Circuit(toElements(board));
const now = circuit.step(1 / 60);          // every frame: capacitors charge, parts can break
now.elements.led.current;                  // ≈ 0.015 A
now.elements.led.brightness;               // 0..1
now.events;                                // [{ id, kind: 'pop' | 'burn' }] new this step
```

- `solve()` gives the state now without advancing time; `step(dt)` advances (clamped to 0.25 s, 1 ms sub-steps).
- `set(id, { closed })` / `set(id, { ohms })` change a switch or resistance while running.
- To change the circuit itself (add, move or swap a part), build a new `Circuit` and pass the old one's
  `getState()`: capacitor charge, damage and heat carry over by element id.

## How it works

- Modified nodal analysis, dense Gaussian elimination (`linalg.ts`). Every net has a 1e-12 S leak to the
  reference, so floating parts solve to 0 V.
- LEDs: Shockley diode + series resistance per colour (`led.ts`), Newton–Raphson with SPICE-style junction
  limiting, falling back to gmin stepping. Forward voltage at 20 mA: red 1.9, yellow 2.0, green 2.1, blue/white 3.0 V.
- Capacitors: backward Euler companion model. Batteries: 9 V with 1.8 Ω inside.
- Damage (`damage.ts`): an LED pops above 50 mA held for 100 ms; a resistor burns above its rating for 0.5 s; an
  electrolytic pops reversed beyond 1 V or over its rated voltage. Broken parts become open circuits for good.
  A battery delivering over 1 A is reported as a short circuit.
- Breadboard (`board.ts`): half size, holes `'12c'` and rails `'T+7'`; `holeGrid()` gives positions in pitches
  for the 3D board. Catalog (`catalog.ts`): the seven parts built so far, with leg ids, values and electrical models.

## Develop

- `pnpm test` runs the tests (Node's built-in runner; Node 24 runs the TypeScript directly).
- `pnpm check` type-checks. Use only type syntax Node can strip (no `enum`), and end relative imports in `.ts`.
- `placementProblem(p)` says why a part can't sit in its holes (fixed leg spacing in any of four turns, a
  resistor reaching 3–8 holes), or null. `toElements` throws with the same message, so check first for learners.
