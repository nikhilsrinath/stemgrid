# Electronics parts library and circuit solver: design

Date: 4 Dec 2026. Status: draft for approval.

## Intent

StemGrid is the fun, daily way to learn electronics. Learners build with **real, ordinary hobby parts**: a
breadboard, resistors, LEDs, capacitors, push buttons, batteries. This is not the StemGrid Quark kit, which stays in
`packages/simulator`. This project gives the app two foundations:

1. **A library of those parts in 3D**, built entirely in code, so they look like what a learner buys.
2. **A real circuit solver** that works out the actual voltages and currents of whatever is on the breadboard, so
   circuits behave honestly. The LED's brightness follows the resistor. Too much current pops the LED because the
   current really is too high, not because a rule said so.

The first user is the onboarding (the next project). Its quiz uses six parts, then a first build: battery + resistor
+ LED lights up, and leaving the resistor out pops the LED. Lessons later reuse the same parts and solver, so both
are designed for a full beginner kit even though only the onboarding's parts are built now. The product is meant to be
a serious, polished company product: the parts must hold up to close inspection.

## Decisions made with the founder

- Catalog scope **C**: design the catalog for a full beginner kit (about 20 parts), but **build only the onboarding
  parts now**. The rest follow the same system later.
- Look: **"real but friendly"**. Real proportions and details, rendered a little softer, cleaner and brighter.
- **Built procedurally in code** (three.js geometry), not modelled in Blender or downloaded.
- Circuit engine **B**: a small real circuit solver, not rule checks.

## Goals

- Six parts built to the highest quality: **breadboard, LED, resistor, battery, push button, electrolytic
  capacitor**, plus **jumper wires** (needed to wire anything).
- Every part carries what a build needs: leg positions (to snap into breadboard holes), which leg is which, its value,
  and its electrical model.
- A DC circuit solver with time-stepping, covering battery, resistor, LED, push button, capacitor and wire, plus
  breadboard connectivity (which holes are joined).
- Damage that follows from the physics: an LED pops on too much current, a resistor burns above its power rating, an
  electrolytic capacitor pops if reversed or over-voltage, and a short circuit across the battery is detected.
- A gallery page to judge the parts and see the solver drive them, before they go into the onboarding.
- The repo's first real automated tests, for the solver.

## Non-goals (this project)

- The onboarding flow itself: screens, Max, sound, rewards, sign-up. That's the next project.
- Letting a learner drag parts onto the breadboard and draw wires. The parts carry the data that interaction needs
  (leg positions, hole grid), but the interaction is built with the onboarding, which decides how it feels. The gallery
  places parts by script.
- Building the other ~14 catalog parts. Their data shapes are designed now, and the parts come later.
- AC or frequency analysis, oscilloscopes, digital logic.
- Changing Max's cartoon parts in `packages/mascot/source/parts.js`. They stay as they are.

## Anti-goals (failure even if it "works")

- **Toy or low-poly look**, or **cartoon faces** on the parts. Max brings the personality; the parts look like the
  real thing a learner holds.
- **Wrong electronics**: an LED that lights when reversed, a brightness that ignores the resistor, a capacitor that
  charges instantly, a battery that delivers unlimited current.
- **Real manufacturers' names or logos** (no Duracell, Panasonic or similar). Labels are StemGrid's own or plain.
- **Janky on phones**: the onboarding runs on a learner's mid-range Android phone. Scenes must hold 60 fps there.

## Approaches considered

**3D parts**
- *Procedural three.js in a shared package* (chosen). Exact control over dimensions and values (a resistor's bands
  come from its value), small download, the same three.js as Max so they can share a scene.
- *Models made in Blender as glTF files*: rejected, because the founder chose code-built parts, and every value
  (resistor bands, LED colour) would need its own model or texture work.
- *Extend the kit simulator's engine*: rejected, because it is built around the Quark kit and pinned to an old
  three.js (0.160).

**Circuit engine**
- *Rule checks* (look for battery → resistor → LED → back): fast to build, but only knows circuits someone wrote rules
  for, ignores values, and gives wrong answers for learners' variations. Rejected.
- *A small real solver* (chosen): modified nodal analysis, the method real circuit simulators use, limited to DC with
  time steps. More work up front and needs proper tests, but every later lesson (brightness, series and parallel, a
  button, a capacitor charging) works without new rules.

## The catalog (designed now; ★ = built in this project)

| # | Part | Values / variants | Electrical model |
|---|---|---|---|
| 1 ★ | Breadboard, half size (400 tie points) | | connectivity only |
| 2 ★ | Jumper wire, male–male | colours: red, black, yellow, green, blue, orange, white; any length | ideal wire (tiny resistance) |
| 3 ★ | 9 V battery with snap clip (red and black leads) | | voltage source + internal resistance |
| 4 | 2 × AA battery holder (3 V) | | voltage source + internal resistance |
| 5 ★ | Resistor, ¼ W carbon film | E12 values 10 Ω – 1 MΩ | resistor, 0.25 W rating |
| 6 ★ | LED, 5 mm | red, yellow, green, blue, white | diode with series resistance, colour-specific |
| 7 ★ | Push button, 6 × 6 mm tactile, 4 legs | | switch (open / closed) |
| 8 ★ | Electrolytic capacitor | 10 µF, 100 µF, 470 µF, 1000 µF (16 V or 25 V) | capacitor, polarised, voltage rating |
| 9 | Ceramic capacitor | 100 nF etc. | capacitor |
| 10 | Potentiometer, 10 kΩ | | two resistors set by the knob |
| 11 | LDR (light sensor) | | resistor set by light level |
| 12 | Diode, 1N4007 | | diode |
| 13 | NPN transistor, BC547 | | simplified transistor model |
| 14 | Active buzzer, 5 V | | load that sounds above a current |
| 15 | Slide switch | | switch |
| 16 | RGB LED, common cathode | | three diodes |
| 17 | DC motor, small | | resistance + back-EMF |
| 18 | Multimeter | | a measuring tool (reads the solver) |
| 19 | 555 timer IC | | behavioural model |
| 20 | Thermistor (NTC) | | resistor set by temperature |

The first-build circuit: the 9 V battery, a 470 Ω resistor and a red LED gives about 15 mA, a normal bright LED.
"Skipping the resistor" means the LED is connected straight to the battery: in the build, a jumper wire takes the
resistor's place (pulling the resistor out with nothing in its place just opens the circuit and the LED goes dark,
which is also correct). With nothing to limit the current, far more flows than an LED can take, and it pops.
*(Builder's call: the gallery's "skip the resistor" swaps the resistor for a jumper wire.)*

## How it's built

### Packages

- **`packages/circuit`** (`@stemgrid/circuit`): pure TypeScript, no three.js and no DOM, so it runs anywhere,
  including tests. It holds the solver, the part electrical models and the breadboard connectivity.
- **`packages/parts`** (`@stemgrid/parts`): the 3D parts. Depends on `three` at the same version as Max
  (`^0.187.0`, the version in `packages/mascot/package.json`) and on `@stemgrid/circuit` for each part's electrical
  side and the breadboard grid. Shipped as source, so both a Next.js app (through `transpilePackages`) and Max's
  esbuild bundle can import it. That matters for the next project, where Max and the parts share one scene and
  therefore one copy of three.js.
- The main app (`apps/stemgrid`) gets a **gallery page** that uses both.
- Where things live: the part metadata (legs, variants) and the electrical model are in `circuit`; `build()` is in
  `parts`, which joins them into the full part definition. *(Builder's call.)*
- `packages/parts` does not depend on any particular renderer: it returns three.js `Group`s and relies on the
  scene's environment map for reflections. The gallery uses its own renderer in Next.js. How Max and the parts share
  one scene and renderer on phones (Max is a prebuilt bundle drawing through `sharedRenderer` in
  `packages/mascot/source/shared.js`) is settled in the onboarding project, which also measures phone performance on
  the real render path. *(Our call.)*
- Scale: parts are in millimetres; a scene that mixes them with Max scales the group. *(Builder's call.)*

Units everywhere: **millimetres** for 3D (real sizes; the breadboard pitch is 2.54 mm), SI units for electronics
(volts, amps, ohms, farads, seconds).

### A part definition

Each catalog part has one definition shared by the 3D and electrical sides. For the ~14 parts not built now, "designed"
means the TypeScript definition shape can clearly hold them (the electrical models in the catalog table are the
guide) and the solver's element interface allows non-linear and time-dependent elements; no per-part definitions
are written for them yet. *(Our call.)*

- `id`, display `name`, `category`;
- `legs`: each leg's id, its label (for example "anode (+), long leg"), its position at the tip in the part's own
  space (mm), and its polarity if any;
- `variants`/`value`: the allowed values (E12 resistances, LED colours, capacitances) and a default;
- `electrical(value)`: the solver elements this part adds, connected to its legs;
- `build(value, options)`: returns a three.js `Group` of the part at real size, with each leg tip findable (so a scene
  can snap it into a hole) and with `setState(state)` to show what the solver says (LED glow, a popped LED,
  a pressed button, a burnt resistor, a bulged capacitor).

Leg spacing respects the 2.54 mm grid where the real part does (the LED's legs, the button's legs). Parts whose legs
bend to fit (the resistor) take the hole spacing they're placed across as a build option (for example 4 holes =
10.16 mm), and the legs are bent to match.

### The 3D quality bar ("real but friendly")

Real dimensions and the details a learner would notice, with clean, slightly soft PBR materials, bevelled edges, and
lit like Max (three.js `RoomEnvironment` and neutral tone mapping, as in `packages/mascot/source/shared.js`).

- **LED, 5 mm**: a tinted epoxy dome with the flat on the cathode side and a rim at the base. Inside you can see the
  lead frame: the anvil (cathode, the bigger piece) and the post (anode), with the tiny die. The anode leg is longer
  (about 28 mm against 26 mm). Lit: the dome glows and a soft halo appears, scaled by brightness. Popped: the dome
  darkens with a crack and a puff of smoke (a short particle effect), then stays dark.
- **Resistor**: a tan or light-blue dog-bone body (about 6.3 × 2.4 mm), with 4 colour bands computed from the value
  (bands 1–2 digits, 3 multiplier, 4 gold tolerance) and tinned leads bent at right angles. Burnt: the body
  scorches brown and black.
- **Electrolytic capacitor**: an aluminium can with a coloured sleeve, a pale minus stripe with "–" marks down the
  negative side, a printed value (for example "100µF 16V"), the scored vent on top, and a rubber bung at the base. The
  plus leg is longer. Size follows the value (for example 100 µF 16 V is 6.3 × 11 mm). Popped: the top vent bulges
  open with a small puff.
- **Push button, 6 × 6 mm**: a black body, a metal top plate, a round plunger (several cap colours), and 4 bent legs.
  The legs are joined in two pairs internally, which is the classic beginner confusion, so the connectivity must be
  right. Pressed: the plunger moves down.
- **Breadboard, half size**: a white or off-white body with slightly rounded edges, 30 columns × rows a–e and f–j
  split by the centre channel, and two power rails each side with red and blue lines and +/– marks. Column numbers and
  row letters are printed, and the holes are square with a dark inside. The holes must be cheap to draw (for example
  one texture plus a shallow relief, or one instanced mesh), not 400 separate meshes.
- **9 V battery**: the familiar rectangular block with snap terminals (a small hexagonal one and a round one) and a
  StemGrid-styled label. The snap clip carries flexible red and black leads ending in pins that go into the
  breadboard.
- **Jumper wire**: flexible insulated wire with a moulded black housing and a metal pin at each end. It follows a
  smooth curve between two given points, with sensible slack, in its colour.

Performance: one scene with the breadboard and about 10 parts stays under roughly 150k triangles and a modest number
of draw calls, and builds in well under a second on a phone. Shared materials and geometries are reused across
copies.

Friendly touches, applied to every part: a hover highlight and a leg highlight (for snapping later), and a soft
contact shadow under parts.

### The solver

- **Method**: modified nodal analysis (MNA). Each step builds a matrix from every element's contribution and solves
  it.
- **Non-linear parts** (LEDs and, later, diodes and transistors): Newton–Raphson iteration within each step, with
  voltage-step limiting so it converges reliably, and a fallback (smaller steps, gmin stepping) if it doesn't.
- **Time**: backward-Euler time steps for capacitors (a resistor + current source companion model). Charging and
  discharging follow the real RC curve. The caller advances time, for example once per animation frame at a fixed
  step, and the solver must stay real-time for onboarding-sized circuits (well under a millisecond per step).
- **Floating or unconnected parts**: tiny conductances to ground (gmin), so a half-built circuit gives zeros, not
  errors.
- **Element models (built now)**:
  - battery: voltage source with internal resistance (9 V battery about 1.5–2 Ω, so a dead short draws a few
    amps, not infinity);
  - resistor: ohm's law, plus its power;
  - LED: an exponential diode with series resistance, with parameters per colour so forward voltages come out about
    right (red about 1.9 V, yellow 2.0 V, green 2.1 V, blue and white about 3.0 V at 20 mA). Reverse polarity means
    no light;
  - push button: a closed or open switch, as a very low or very high resistance;
  - capacitor: companion model, polarity and voltage rating checked;
  - wire: a very low resistance.
- **Results**: every node voltage, every element's current and power, and a per-part state the 3D side shows:
  - LED brightness from 0 to 1, from current (perceptually scaled; full brightness about 20 mA);
  - the button's pressed state;
  - the capacitor's voltage;
  - damage events, which are **permanent** until the part is replaced.
- **Damage rules**, physically grounded:
  - LED: continuous rating 20 mA, absolute max about 30 mA. It pops when the current stays above its limit (about
    50 mA) for a short time (about 100 ms), so a brief spike doesn't kill it.
  - Resistor: burns when power stays above 0.25 W, after a short heating time.
  - Electrolytic capacitor: pops when reversed beyond about 1 V, or above its voltage rating.
  - Battery short: a warning state when current exceeds a threshold (for example 1 A). It is not destroyed.
  - **After damage**, a popped LED, a burnt resistor and a popped capacitor all become **open circuits** (what usually
    happens in reality: the LED's bond wire or the resistor's film burns through). *(Our call.)*
- **Breadboard connectivity**: holes named by column (1–30) and row (a–j), plus rails (top +/–, bottom +/–). Holes a–e
  of a column are joined, f–j are joined, and each rail runs the length of the board. Given which part leg sits in
  which hole, and wires between holes, it produces the netlist the solver uses. The 3D breadboard uses the same grid
  definition for hole positions.

### Tests

The repo has no test suite yet. `packages/circuit` gets one using Node's built-in test runner (`node --test`; Node
24 runs TypeScript directly, so it needs no extra dependency; this means using only type syntax Node can strip, for
example no `enum`). Tests cover at least:
- a voltage divider and series/parallel resistors against hand calculations;
- 9 V + 470 Ω + red LED gives about 15 mA and lights the LED;
- the same LED reversed gives no current and no light;
- no resistor: the LED pops, after the hold time, not on the first step;
- each LED colour's forward voltage at 20 mA within ±0.1 V of the figures above;
- an RC circuit charges to 63% at one time constant (within a few %);
- the button open/closed;
- a reversed electrolytic capacitor pops;
- a dead short across the battery is flagged and the solver stays stable;
- floating parts and an empty board give zeros, no exceptions or NaN;
- the breadboard connectivity, including the push button's internal pairs and the centre channel isolating a–e
  from f–j.

The 3D parts are checked by eye in the gallery and by the builds' type checks.

### The gallery page

`/dev/parts` in `apps/stemgrid`, available in development only (it returns "not found" in production). It shows:
- every built part on a turntable with orbit controls, with a selector for its values (resistor values, LED colours,
  capacitor sizes) and its states (lit, popped, pressed, burnt);
- leg labels on demand;
- a live demo breadboard with a 9 V battery, resistor and LED, wired. You can change the resistor value and watch the
  brightness change, take the resistor out and watch the LED pop, press the button in a button circuit, and watch a
  capacitor charge and discharge.

It is also the place the founder judges the quality, so it should look good: Max's lighting, a clean background,
and a frame-rate readout.

## Constraints

- three.js `^0.187.0` for `packages/parts`, the same as `packages/mascot`. The kit simulator stays on 0.160.0 and is
  not touched.
- Must work as source in Next.js 16 (`transpilePackages`) and in esbuild.
- No real brand names or logos. No pricing anywhere.
- Mid-range phone: 60 fps for an onboarding-sized scene.
- No new runtime dependencies beyond three.js. No test framework dependency.

## Left to the builder

- Exact geometry construction, tessellation levels and materials, within the quality bar and the triangle budget.
- The solver's internal structure and numerical details (tolerances, step limits, the dense or sparse matrix choice;
  dense is fine at these sizes).
- Exact physical parameters within the stated targets.
- The gallery's layout.
