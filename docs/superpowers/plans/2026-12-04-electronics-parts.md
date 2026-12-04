# Electronics Parts and Circuit Solver Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Real hobby-electronics parts in 3D (built in code) and a real DC circuit solver, shown together in a development gallery.

**Architecture:** `packages/circuit` is pure TypeScript: the solver (modified nodal analysis, Newton–Raphson for LEDs,
backward Euler for capacitors), the damage rules, the breadboard grid and the part metadata. `packages/parts` builds
each part as a three.js `Group` at real size (millimetres) and shows the solver's state. `apps/stemgrid` gets
`/dev/parts`, a development-only gallery.

**Tech Stack:** TypeScript (Node 24 type stripping, `node --test`), three.js ^0.187.0, Next.js 16 (`transpilePackages`).

**Spec:** `docs/superpowers/specs/2026-12-04-electronics-parts-design.md`

## Global Constraints

- Work on `main`. No new branches. Commit after each task. **Don't push**: pushing main deploys production, and the Vercel root-directory changes in `docs/deployment-restructure.md` must happen first.
- three.js for `packages/parts` and the gallery: `^0.187.0` (the same as `packages/mascot`). `packages/simulator` stays on 0.160.0, untouched.
- `packages/circuit`: no three.js, no DOM. Only type syntax Node can strip (no `enum`, no `namespace`, no parameter properties). Relative imports end in `.ts`.
- No new runtime dependencies beyond three.js. No test framework (use `node:test` and `node:assert/strict`).
- Units: 3D in millimetres (breadboard pitch 2.54 mm); electronics in SI (V, A, Ω, F, s).
- No real brand names or logos. No pricing. No faces on parts.
- Numbers from the spec: battery 9 V, internal resistance 1.8 Ω; LED full brightness 20 mA; LED pop at > 50 mA held 100 ms; resistor rating 0.25 W (burn after 0.5 s above it); electrolytic pop when reversed beyond 1 V or above its rated voltage; short-circuit warning when a battery's current > 1 A; LED forward voltage at 20 mA: red 1.9, yellow 2.0, green 2.1, blue 3.0, white 3.0 V (±0.1 V).
- Damaged LED, resistor and capacitor become open circuits, permanently.
- Gallery scene budget: breadboard + about 10 parts under 150k triangles.

## Review Focus

1. **Stiff circuits**: an LED straight across the battery, two LEDs in parallel, an LED in series with a capacitor. Newton must converge (no NaN, no hang) and give sensible currents. Test in Task 2.
2. **Big or uneven time steps**: a background tab resumes with dt = 5 s. `step()` clamps and sub-steps, so the RC curve and the damage hold times stay right. Test in Task 3.
3. **Live changes mid-run**: pressing the button, changing a resistor's value or removing a part while the circuit runs keeps the capacitor's charge and the damage. Test in Task 3 (`set`) and Task 4 (`rebuild` keeps state by part id).
4. **Half-built boards**: a single part, a dangling wire, a battery with only one lead in. Results are zeros, never exceptions or NaN. Test in Task 1 and Task 4.
5. **GPU memory in the gallery**: switching parts and values many times must not grow memory. `dispose()` frees geometries, materials and textures that aren't shared. Checked in Task 8 (`renderer.info.memory` stays flat over 50 switches).

---

### Task 1: Circuit package and the linear solver

**Files:**
- Create: `packages/circuit/package.json`, `packages/circuit/tsconfig.json`, `packages/circuit/README.md`
- Create: `packages/circuit/src/types.ts`, `packages/circuit/src/solver.ts`, `packages/circuit/src/linalg.ts`, `packages/circuit/src/index.ts`
- Test: `packages/circuit/src/solver.test.ts`
- Modify: root `package.json` (add `"test": "pnpm --filter @stemgrid/circuit test"`)

**Interfaces:**
- Produces (`types.ts`):
  ```ts
  export type Net = string;
  export type LedColor = 'red' | 'yellow' | 'green' | 'blue' | 'white';
  export type ElementSpec =
    | { kind: 'resistor'; id: string; a: Net; b: Net; ohms: number; ratingW?: number }
    | { kind: 'battery'; id: string; pos: Net; neg: Net; volts: number; internalOhms: number }
    | { kind: 'led'; id: string; anode: Net; cathode: Net; color: LedColor }
    | { kind: 'switch'; id: string; a: Net; b: Net; closed: boolean }
    | { kind: 'capacitor'; id: string; pos: Net; neg: Net; farads: number; ratedVolts: number; polarized: boolean }
    | { kind: 'wire'; id: string; a: Net; b: Net };
  export interface ElementState { current: number; voltage: number; power: number; damaged: boolean;
    brightness?: number; closed?: boolean; }            // current flows a→b / pos→neg / anode→cathode
  export interface DamageEvent { id: string; kind: 'pop' | 'burn' }
  export interface Snapshot { time: number; voltages: Record<Net, number>; elements: Record<string, ElementState>;
    events: DamageEvent[]; shortCircuit: boolean; converged: boolean }
  ```
- Produces (`solver.ts`): `export class Circuit { constructor(elements: ElementSpec[]); step(dt: number): Snapshot; solve(): Snapshot; set(id: string, patch: { closed?: boolean; ohms?: number }): void; readonly time: number }`. `solve()` is the operating point without advancing time. Later tasks add elements to the same class.

- [ ] **Step 1: Scaffold the package.** `package.json`: name `@stemgrid/circuit`, `private`, `type: module`, `exports: { ".": "./src/index.ts" }`, scripts `test: node --test "src/**/*.test.ts"` and `check: tsc --noEmit`, devDependency `typescript` `^5`. `tsconfig.json`: `strict`, `noEmit`, `module`/`moduleResolution` `nodenext`, `allowImportingTsExtensions`, `verbatimModuleSyntax`, `erasableSyntaxOnly`, `target` ES2022. Run `pnpm install`.
- [ ] **Step 2: Write the failing tests** in `solver.test.ts`:
  - `divider`: battery 9 V (internal 0) across 1 kΩ + 2 kΩ in series → middle node 6.000 V ±1e-6 relative to `neg`.
  - `series and parallel`: 9 V (internal 0) across 1 kΩ in series with (2 kΩ ∥ 2 kΩ) → battery current 4.5 mA ±1e-6.
  - `internal resistance`: 9 V, 1.8 Ω, across 10 Ω → current 0.7627 A ±1e-3; `shortCircuit` false (under 1 A).
  - `short`: a wire straight across the battery → current 9/1.8 = 5 A ±0.01, `shortCircuit` true, no NaN anywhere.
  - `switch`: 9 V, 1 kΩ, switch open → current < 1e-9; `set('sw', { closed: true })` then `solve()` → 9 mA ±1e-4 (internal 0).
  - `empty and floating`: `new Circuit([]).solve()` returns no voltages and no throw; a lone 1 kΩ resistor between two unconnected nets → current 0, every value finite.
- [ ] **Step 3: Run the tests to see them fail.** Run: `pnpm --filter @stemgrid/circuit test`. Expected: FAIL (module not found).
- [ ] **Step 4: Implement** `linalg.ts` (dense Gaussian elimination with partial pivoting, `solveLinear(A: Float64Array[], b: Float64Array): Float64Array | null`) and `solver.ts`: MNA with nets indexed on construction; the reference node is the first battery's `neg` (else the first net); every non-reference net gets gmin = 1e-12 S to the reference; battery = voltage source in series with its internal resistance (an internal node; 0 Ω means a plain source); wire = 1e-3 Ω; switch = 1e-3 Ω closed / 1e12 Ω open; resistor power = I²R. `shortCircuit` = any battery current > 1 A.
- [ ] **Step 5: Run the tests to see them pass.** Run: `pnpm --filter @stemgrid/circuit test`, then `pnpm --filter @stemgrid/circuit check`. Expected: all pass, no type errors.
- [ ] **Step 6: Commit** `Add the circuit package with a linear solver`.

### Task 2: LEDs (non-linear)

**Files:**
- Create: `packages/circuit/src/led.ts`
- Modify: `packages/circuit/src/solver.ts`
- Test: `packages/circuit/src/led.test.ts`

**Interfaces:**
- Consumes: `Circuit`, `ElementSpec` (`led`) from Task 1.
- Produces: `export const LED_MODEL: Record<LedColor, { Is: number; n: number; Rs: number }>`; `export function ledBrightness(current: number): number` (0..1: 0 at ≤ 0.05 mA, 1 at ≥ 20 mA, perceptual curve in between, for example `sqrt(I / 0.02)` clamped).

- [ ] **Step 1: Write the failing tests**:
  - `first build`: 9 V (1.8 Ω) + 470 Ω + red LED → LED current 15.0 mA ±0.5 mA, brightness > 0.8.
  - `reversed`: the same with anode and cathode swapped → |current| < 1e-6 A, brightness 0.
  - `forward voltages`: for each colour, battery 9 V (internal 0) + resistor (9 − Vf)/0.02 Ω + the LED, so about 20 mA flows; the LED's voltage is within ±0.1 V of red 1.9, yellow 2.0, green 2.1, blue 3.0, white 3.0.
  - `stiff: LED across battery`: 9 V (1.8 Ω) + red LED, no resistor → converged true, current finite and > 0.5 A.
  - `stiff: two LEDs in parallel`: red and green in parallel behind 330 Ω → converged, red carries more current than green, total ≈ (9 − 1.9)/330 within 15%.
  - `brightness curve`: `ledBrightness(0)` 0, `ledBrightness(0.02)` 1, `ledBrightness(0.005)` between 0.3 and 0.7.
- [ ] **Step 2: Run to see them fail.** Run: `pnpm --filter @stemgrid/circuit test`. Expected: FAIL in `led.test.ts`.
- [ ] **Step 3: Implement.** LED = Shockley diode `I = Is·(exp(Vd/(n·Vt)) − 1)` (Vt 0.02585 V) with series resistance `Rs`, linearised each Newton iteration as a conductance + current source; Vd limiting as in SPICE (`pnjlim`); stop when every node moves < 1e-6 V and currents agree within 1e-9 A, at most 100 iterations; on failure retry with gmin stepping (1e-3 S down to 1e-12 S); report `converged`. Fit `Is`, `n`, `Rs` per colour so the forward-voltage test passes (for example red n 1.9, Rs 10 Ω).
- [ ] **Step 4: Run to see them pass.** Run: `pnpm --filter @stemgrid/circuit test && pnpm --filter @stemgrid/circuit check`. Expected: all pass.
- [ ] **Step 5: Commit** `Add LEDs to the circuit solver`.

### Task 3: Capacitors, time and damage

**Files:**
- Modify: `packages/circuit/src/solver.ts`
- Create: `packages/circuit/src/damage.ts`
- Test: `packages/circuit/src/time.test.ts`, `packages/circuit/src/damage.test.ts`

**Interfaces:**
- Consumes: Tasks 1–2.
- Produces: `Circuit.step(dt)` advances time with backward Euler, internally sub-stepping at most 1 ms per sub-step and clamping dt to at most 0.25 s; `ElementState.voltage` of a capacitor is its charge voltage; `Circuit.getState(): CircuitMemory` and `new Circuit(elements, memory?)` where `export interface CircuitMemory { time: number; capVolts: Record<string, number>; damaged: Record<string, true>; heat: Record<string, number> }` (so a rebuilt circuit keeps charge and damage by element id).

- [ ] **Step 1: Write the failing tests**:
  - `RC charge`: 9 V (internal 0) + 1 kΩ + 1000 µF (25 V), from 0 V; step 1/60 s until t = 1.0 s (τ) → cap voltage 63.2% of 9 V within 2%.
  - `RC discharge`: charge fully (10 τ), replace the battery with a wire via a new circuit given the memory → after τ, 36.8% within 2%.
  - `big dt`: one `step(5)` from 0 V → time advanced by exactly 0.25 s, cap voltage matches the value from fifteen 1/60 s steps within 1%.
  - `live set keeps charge`: an RC circuit with a switch; charge for 0.5 s, `set('sw', { closed: false })`, step 1 s → cap voltage unchanged within 1% (only gmin leakage).
  - `LED pops after hold`: LED across the battery (no resistor) → after one 1/60 s step not damaged; after 0.2 s total `damaged` true, an event `{ kind: 'pop' }` appears exactly once, and afterwards LED current < 1e-6 A (open).
  - `brief spike survives`: LED at 60 mA for 50 ms (via a switch opened in time) → not damaged.
  - `resistor burns`: 9 V (internal 0) across 100 Ω (0.81 W) → burns within 0.6 s; then open.
  - `reversed capacitor pops`: 9 V across a reversed 100 µF 16 V capacitor through 1 kΩ → pops once its reverse voltage passes 1 V; then open.
  - `over-voltage capacitor pops`: 9 V across 10 µF rated 6.3 V through 100 Ω → pops.
  - `memory round trip`: a damaged LED stays damaged in `new Circuit(sameElements, c.getState())`.
- [ ] **Step 2: Run to see them fail.** Run: `pnpm --filter @stemgrid/circuit test`. Expected: FAIL in the two new files.
- [ ] **Step 3: Implement.** Capacitor companion model `G = C/h`, `Ieq = G·v_prev`. Damage in `damage.ts`: per element a hold timer (LED: current > 50 mA accumulates time, below resets; pops at 100 ms) or heat (resistor: time above 0.25 W, pops at 0.5 s); capacitors pop instantly on the condition. Damaged elements are stamped as 1e12 Ω. `events` lists only new damage in that `step` call.
- [ ] **Step 4: Run to see them pass.** Run: `pnpm --filter @stemgrid/circuit test && pnpm --filter @stemgrid/circuit check`. Expected: all pass.
- [ ] **Step 5: Commit** `Add capacitors, time steps and damage to the solver`.

### Task 4: Breadboard grid, part catalog and placements

**Files:**
- Create: `packages/circuit/src/board.ts`, `packages/circuit/src/catalog.ts`, `packages/circuit/src/placements.ts`
- Modify: `packages/circuit/src/index.ts`
- Test: `packages/circuit/src/board.test.ts`, `packages/circuit/src/placements.test.ts`

**Interfaces:**
- Produces (`board.ts`): a half-size board: 30 columns × rows `a`–`j`, plus four rails of 25 holes in groups of 5.
  ```ts
  export type Hole = string;   // '12c' (column 12, row c), or rails 'T+7', 'T-7', 'B+7', 'B-7' (1..25)
  export const BOARD: { columns: 30; rows: 'abcdefghij'; railHoles: 25; pitch: 2.54 };
  export function isHole(h: string): h is Hole;
  export function holeNet(h: Hole): Net;                 // '12c' → 'c12:top', '12h' → 'c12:bot', 'T+7' → 'rail:T+'
  export function holeGrid(h: Hole): { x: number; y: number };   // in pitches: columns along x; rows a–e at y 0–4, f–j at y 7–11 (0.3" channel), top rails at y −3, −2, bottom rails at y 13, 14; rail hole k sits at x = (k − 1) + floor((k − 1) / 5) + 1.5
  export function allHoles(): Hole[];
  ```
- Produces (`catalog.ts`):
  ```ts
  export type PartId = 'breadboard' | 'jumper' | 'battery9v' | 'resistor' | 'led' | 'button' | 'capacitor';
  export interface LegDef { id: string; label: string; polarity?: '+' | '-'; grid?: [number, number] }  // grid: offset in pitches from leg 0; absent = free lead
  export interface PartMeta<V> { id: PartId; name: string; category: 'board' | 'power' | 'passive' | 'output' | 'input' | 'wire';
    legs: LegDef[]; values: readonly V[]; defaultValue: V; electrical(id: string, value: V, nets: Record<string, Net>): ElementSpec[] }
  export const CATALOG: { [K in PartId]: PartMeta<any> };
  export const E12_VALUES: readonly number[];    // 10 Ω … 1 MΩ
  export function resistorBands(ohms: number): [string, string, string, string];   // colour names, 4th 'gold'
  ```
  Legs: LED `anode` (long leg, +) at [0,0], `cathode` at [1,0]; resistor `a`, `b` free span (default 4 pitches, any 3–8); button legs `1` [0,0], `2` [0,3], `3` [2,0], `4` [2,3] with 1–2 and 3–4 joined internally, switch between the pairs; capacitor `pos` (long leg) [0,0], `neg` [1,0]; battery `pos` (red lead), `neg` (black lead) free; jumper `a`, `b` free. Capacitor values: 10, 100, 470, 1000 µF (rated 16 V, except 1000 µF at 25 V).
- Produces (`placements.ts`):
  ```ts
  export interface Placement { id: string; part: PartId; value?: unknown; holes: Record<string, Hole | null>; state?: { closed?: boolean } }
  export function toElements(placements: Placement[]): ElementSpec[];   // a leg with null or no hole is unconnected (its own net)
  ```

- [ ] **Step 1: Write the failing tests**:
  - `board strips`: `holeNet('5a') === holeNet('5e')`; `holeNet('5e') !== holeNet('5f')` (channel); `holeNet('5a') !== holeNet('6a')`; `holeNet('T+1') === holeNet('T+25')`; `holeNet('T+1') !== holeNet('T-1')`; `allHoles().length === 400`.
  - `bands`: `resistorBands(470)` = yellow, violet, brown, gold; `resistorBands(220)` = red, red, brown, gold; `resistorBands(10)` = brown, black, black, gold; `resistorBands(1_000_000)` = brown, black, green, gold.
  - `first build on the board`: battery `pos` → `T+1`, `neg` → `T-1`; jumper `T+3` → `10a`; resistor `10c`–`14c`; LED anode `14e`, cathode `15e`; jumper `15a` → `T-5` → `toElements` then `new Circuit(...).solve()` → LED current 15 mA ±0.5.
  - `skip the resistor`: the same with the resistor replaced by a jumper `10c`–`14c` → after `step` to 0.2 s the LED is damaged.
  - `button pairs`: a button with legs 1,2 at columns 20 e/f and 3,4 at 22 e/f: with it open, 20 and 22 are not connected; pressed (`state.closed`), they are; legs 1 and 2 always connected (top and bottom strips of column 20 joined).
  - `half-built`: a battery with only `pos` placed, plus one LED → no throw, every value finite, LED current 0.
- [ ] **Step 2: Run to see them fail.** Run: `pnpm --filter @stemgrid/circuit test`. Expected: FAIL in the two new files.
- [ ] **Step 3: Implement** `board.ts`, `catalog.ts` (battery 9 V / 1.8 Ω; resistor rating 0.25 W; the button's electrical model joins legs 1–2 and 3–4 with wires and puts a switch between 1 and 3), `placements.ts`; export them from `index.ts`.
- [ ] **Step 4: Run to see them pass.** Run: `pnpm --filter @stemgrid/circuit test && pnpm --filter @stemgrid/circuit check`. Expected: all pass.
- [ ] **Step 5: Commit** `Add the breadboard grid, part catalog and placements`.

### Task 5: Parts package, breadboard, jumper wire and the gallery shell

**Files:**
- Create: `packages/parts/package.json`, `packages/parts/tsconfig.json`, `packages/parts/README.md`
- Create: `packages/parts/src/index.ts`, `packages/parts/src/types.ts`, `packages/parts/src/materials.ts`, `packages/parts/src/breadboard.ts`, `packages/parts/src/jumper.ts`, `packages/parts/src/place.ts`
- Create: `apps/stemgrid/src/app/dev/parts/page.tsx`, `apps/stemgrid/src/app/dev/parts/Gallery.tsx`, `apps/stemgrid/src/app/dev/parts/gallery.module.css`
- Modify: `apps/stemgrid/package.json` (deps `@stemgrid/parts`, `@stemgrid/circuit` `workspace:*`, `three` `^0.187.0`; devDep `@types/three` matching), `apps/stemgrid/next.config.ts` (`transpilePackages` adds both), `apps/stemgrid/tsconfig.json` (`allowImportingTsExtensions: true`)

**Interfaces:**
- Consumes: `BOARD`, `holeGrid`, `allHoles`, `Hole`, `CATALOG` from Task 4.
- Produces (`types.ts`):
  ```ts
  export interface VisualState { brightness: number; damaged: boolean; pressed: boolean; highlight: boolean; legHighlight: string | null }
  export interface PartObject { group: THREE.Group; legTips: Record<string, THREE.Vector3>;   // in group space, mm
    setState(s: Partial<VisualState>): void; update(dt: number): void; dispose(): void }
  export interface BoardObject { group: THREE.Group; holePosition(h: Hole): THREE.Vector3; dispose(): void }
  ```
- Produces: `buildBreadboard(): BoardObject`; `buildJumper(color: JumperColor, from: THREE.Vector3, to: THREE.Vector3): PartObject & { setEnds(from: THREE.Vector3, to: THREE.Vector3): void }` with `JumperColor = 'red' | 'black' | 'yellow' | 'green' | 'blue' | 'orange' | 'white'`; `placeOnBoard(part: PartObject, board: BoardObject, holes: Record<string, Hole>): void` (positions and turns the part so its leg tips sit in those holes, pushed in to 6 mm depth); `materials.ts` exports shared materials (`metalTin`, `plasticWhite`, …) reused by every part.
- `packages/parts/package.json`: name `@stemgrid/parts`, `type: module`, `exports: { ".": "./src/index.ts" }`, `peerDependencies: { three: "^0.187.0" }`, devDeps `three`, `@types/three`, `typescript`, dependency `@stemgrid/circuit: workspace:*`, script `check: tsc --noEmit`.

- [ ] **Step 1: Scaffold both and wire the app.** `pnpm install`.
- [ ] **Step 2: The gallery shell.** `page.tsx`: `if (process.env.NODE_ENV === 'production') notFound();` then renders `<Gallery />` (a client component, loaded with `next/dynamic` and `ssr: false`). `Gallery.tsx`: a full-screen canvas, `WebGLRenderer` with `NeutralToneMapping`, `RoomEnvironment` through `PMREMGenerator` as `scene.environment` (the same as `packages/mascot/source/shared.js`), a soft off-white background, `OrbitControls` (damping on, zoom limits), a part list on the left, a frame-rate and triangle readout (`renderer.info.render.triangles`). On unmount it disposes everything.
- [ ] **Step 3: Build the breadboard** to the spec: 82.5 × 54.5 × 8.5 mm half-size body, slightly rounded, off-white matte plastic; holes as square dark recesses drawn cheaply (one instanced mesh of shallow boxes, or a generated texture plus normal map; not 400 meshes); centre channel; red and blue rail lines with +/– marks; printed column numbers (1, 5, 10 … 30) and row letters from a canvas texture. `holePosition` uses `holeGrid` × 2.54 mm.
- [ ] **Step 4: Build the jumper wire**: about 1.6 mm insulated tube along a curve with slack (a raised arc whose height grows with distance), black moulded housings (about 2.5 × 2.5 × 14 mm) and tinned pins at both ends pointing straight down into holes.
- [ ] **Step 5: Check in the browser.** Run `pnpm dev:app`, open http://localhost:3001/dev/parts. Expected: the breadboard and a few jumpers between holes render crisply, the pins land exactly in holes from every angle, the readout shows under 60k triangles, and no console errors. Run `pnpm --filter @stemgrid/parts check` and `pnpm build:app`. Expected: both pass, and `/dev/parts` is listed as a dynamic route.
- [ ] **Step 6: Commit** `Add the parts package with the breadboard, jumper wires and a gallery`.

### Task 6: LED, resistor and electrolytic capacitor

**Files:**
- Create: `packages/parts/src/led.ts`, `packages/parts/src/resistor.ts`, `packages/parts/src/capacitor.ts`, `packages/parts/src/effects.ts`
- Modify: `packages/parts/src/index.ts`, `apps/stemgrid/src/app/dev/parts/Gallery.tsx`

**Interfaces:**
- Consumes: `PartObject`, `VisualState`, materials (Task 5); `resistorBands`, `LedColor`, `CATALOG` (Task 4).
- Produces: `buildLed(color: LedColor): PartObject`; `buildResistor(ohms: number, spanPitches?: number): PartObject` (default 4); `buildCapacitor(microfarads: 10 | 100 | 470 | 1000): PartObject`; `effects.ts`: `smokePuff(parent: THREE.Object3D, at: THREE.Vector3): { update(dt: number): boolean; dispose(): void }` (a short sprite burst; `update` returns false when it's done). `legTips` keys match the catalog's leg ids.

- [ ] **Step 1: LED** to the spec: 5 mm tinted epoxy dome (lathe), 5.8 mm rim with the flat on the cathode side, the anvil and post inside (visible through the slightly clear epoxy), 28 mm anode and 26 mm cathode legs, 2.54 mm apart. `brightness` drives the emissive and a soft halo sprite; `damaged` darkens the dome, adds a crack (a dark line decal) and fires `smokePuff` once.
- [ ] **Step 2: Resistor**: a 6.3 × 2.4 mm dog-bone lathe body, tan, four bands from `resistorBands` as thin rings, tinned leads bent down at the span. `damaged` scorches the body (darker brown–black, rougher) and fires `smokePuff` once.
- [ ] **Step 3: Capacitor**: aluminium can sized by value (10 µF 5 × 11 mm, 100 µF 6.3 × 11 mm, 470 µF 8 × 12 mm, 1000 µF 10 × 16 mm), a dark-blue sleeve with a pale minus stripe and "–" marks and the printed value ("100µF 16V") from a canvas texture, a scored "K" vent on the top, a rubber bung, the plus leg longer, legs 2.54 mm apart. `damaged` bulges the vent open and fires `smokePuff`.
- [ ] **Step 4: Gallery**: each part on a turntable with a value picker (E12 resistors, LED colours, capacitor sizes) and state toggles (lit slider 0–1, damaged), plus "show legs" labelling every leg with its catalog label.
- [ ] **Step 5: Check in the browser** at http://localhost:3001/dev/parts. Expected: each part is recognisable up close; the LED's flat and inner lead frame show; the resistor bands read correctly for 220, 470, 1k and 10k Ω; the capacitor's stripe is on the shorter leg's side; lit, popped and burnt states look right; no console errors. Take a screenshot of each for the report. Run `pnpm --filter @stemgrid/parts check` and `pnpm build:app`. Expected: both pass.
- [ ] **Step 6: Commit** `Add the LED, resistor and capacitor`.

### Task 7: Push button and 9 V battery

**Files:**
- Create: `packages/parts/src/button.ts`, `packages/parts/src/battery.ts`
- Modify: `packages/parts/src/index.ts`, `apps/stemgrid/src/app/dev/parts/Gallery.tsx`

**Interfaces:**
- Consumes: as Task 6.
- Produces: `buildButton(cap?: 'black' | 'red' | 'blue' | 'yellow'): PartObject` (legs `1`–`4`); `buildBattery9v(): PartObject & { setLeadEnds(pos: THREE.Vector3, neg: THREE.Vector3): void }` (legs `pos`, `neg` are the lead pin tips).

- [ ] **Step 1: Push button**: 6 × 6 × 3.5 mm black body, a metal top plate with its four clips, a round 3.5 mm plunger (cap colour), four bent legs at the catalog's grid (4.5 mm along × 6.5 mm across bent to 2 and 3 pitches). `pressed` moves the plunger down 0.6 mm (more than the real 0.25 mm, so it reads on screen).
- [ ] **Step 2: 9 V battery**: 48.5 × 26.5 × 17.5 mm with rounded edges, a StemGrid-styled label (canvas texture: "9V" large, no real brand), the snap terminals (hexagonal and round) on top; a snap clip on them with flexible red and black leads (as in the jumper) ending in tinned pins; `setLeadEnds` re-routes the leads.
- [ ] **Step 3: Gallery**: both on turntables with their states (pressed; lead ends).
- [ ] **Step 4: Check in the browser.** Expected: both recognisable; the button's legs land in the four holes around the channel with `placeOnBoard`; the leads reach any rail hole smoothly; no console errors; screenshots. Run `pnpm --filter @stemgrid/parts check` and `pnpm build:app`. Expected: both pass.
- [ ] **Step 5: Commit** `Add the push button and 9 V battery`.

### Task 8: Live circuits in the gallery, and docs

**Files:**
- Create: `apps/stemgrid/src/app/dev/parts/demos.ts`
- Modify: `apps/stemgrid/src/app/dev/parts/Gallery.tsx`
- Modify: `CODEBASE.md` (packages list and folder tree, section on the parts and solver), `apps/stemgrid/CLAUDE.md` (the `/dev/parts` route), `packages/circuit/README.md`, `packages/parts/README.md`

**Interfaces:**
- Consumes: `Placement`, `toElements`, `Circuit`, `CircuitMemory`, `ledBrightness` (Tasks 1–4); every builder and `placeOnBoard` (Tasks 5–7).
- Produces (`demos.ts`): `export const DEMOS: { id: string; title: string; placements: Placement[] }[]` with: `first-build` (the Task 4 circuit), `button-led` (battery, 470 Ω, red LED, button), `rc` (battery, button, 1 kΩ, 1000 µF, and a green LED + 470 Ω across the capacitor so the LED fades when the button is released).

- [ ] **Step 1: The demo board.** Build the placements into 3D on one breadboard, run a `Circuit` from `toElements`, call `step(dt)` every frame (dt from the clock), and push each element's state into its part (`brightness`, `damaged`, `pressed`). Controls: demo picker; resistor value (E12) that rebuilds the circuit with `new Circuit(toElements(...), circuit.getState())`; "skip the resistor" (swap it for a jumper wire, as in the spec); "replace damaged parts" (clears the memory's damage); hold-to-press for the button (pointer down on the button part or a key). Show live readouts: LED current in mA, battery current, capacitor voltage, a "short circuit" banner.
- [ ] **Step 2: Check in the browser.** Expected: first-build glows; 220 Ω is brighter than 1 kΩ; "skip the resistor" pops the LED after a moment with smoke, and it stays dark; "replace" brings it back; the button lights the LED only while held; in `rc` the LED fades out over about a second after release; frame rate stays at the display rate on this machine; triangles under 150k. Switch parts and values 50 times, then check `renderer.info.memory.geometries` and `.textures` are back to where they started (within a few). No console errors. Screenshots.
- [ ] **Step 3: Docs.** Describe both packages (what, API in brief, units, how to run the tests) in their READMEs, and add them and `/dev/parts` to `CODEBASE.md` and `apps/stemgrid/CLAUDE.md`.
- [ ] **Step 4: Full verification.** Run `pnpm test`, `pnpm --filter @stemgrid/circuit check`, `pnpm --filter @stemgrid/parts check`, and `pnpm build` at the root. Expected: all tests pass and all four apps build.
- [ ] **Step 5: Commit** `Run live circuits in the parts gallery and document the packages`.
