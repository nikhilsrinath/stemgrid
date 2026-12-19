# How StemGrid lessons teach: activities and motion

This guide explains how a StemGrid lesson is built: what kinds of activities it has, how the animation teaches, and
how to add new ones. LED Land (Universe 3) is the model to copy. Its five stops show every pattern here.

Owner's rules, which every lesson follows:

- **Slow and visual first.** Animation teaches before any question is asked. Max shows; the learner watches, then does.
- **Little text.** One line from Max at a time, one focal thing on screen, one next step.
- **Real physics.** Every picture behaves the way real parts do. A child should be able to build what they see and get the same result.
- **Every tap target has a hand.** In a task, an animated hand shows what to tap or drag.
- **Top-quality art.** No crude cartoon parts. Parts are drawn with real proportions, shading and detail.

---

## 1. The shape of a lesson

A lesson is data (`packages/course/content/NN-name.json`, then the database and the console), not code. It has
about 9–13 **steps** in four phases, always in this order:

| Phase | What happens | Step kinds used |
|---|---|---|
| **Meet** | Max tells the idea with animated scenes. No questions. | `teach` with `beats` |
| **Play** | The learner experiments freely in a lab. Nothing can be failed. | `teach` with `task: true` |
| **Do** | A challenge that uses the idea, scored on getting it right first time. | `do` |
| **Check** | Short questions to lock it in. | `check`, `order`, `sort` |

The usual rhythm, for example lesson 4 of LED Land (*Pop!*):

1. **Meet**: a told scene showing an LED on a coin cell, then on 9 V, where it flares and burns out. The push bar splits into "2 V LED" and "7 V too much".
2. **Meet**: a told scene where a resistor saves it. It takes 7 V and the LED gets its 2 V; a coin cell has a "holder-back" built in.
3. **Play**: a lab with three batteries and a resistor to try, with four results to discover.
4. **Do**: a rescue with four LEDs and only two resistors. Give them to the ones that need them, then power on.
5. **Check**: 5–6 questions (pictures, fill-the-gap, sort safe / not safe).

Basics of Electronics (Universe 0) uses the owner's shorter flow (19 Dec 2026): **Meet** (told scenes), **Do** (a few
activities on what was just shown, no questions) and **Next up** (phase `next`: a post-credit, one interactive scene that
teases the next lesson, e.g. two cells in a row spin the fan faster: "that push is called voltage"). Every lesson must
finish within 1.7 minutes when each Continue or answer is pressed about 1 s after its slide appears, so each told stage
settles in under a second and each task is one to three taps.

A project (the universe's last stop) skips Play. It tells the kit, then has two or three bigger Do tasks that combine
the whole universe, then a celebration scene (in LED Land, the city lights up again with fireworks).

---

## 2. Told scenes (Meet): teaching with motion

A **told scene** is a `teach` step with `beats`. Max says `say`, then one beat line per Continue, and the scene moves to
its next stage on each beat. The scene component gets `beat` (0, 1, 2…) and draws that stage.

```json
{ "kind": "teach", "phase": "meet", "scene": "colourHill", "say": "Before an LED lights, its charges must get over a hill…",
  "beats": [ { "say": "Nope, they roll back! Now a coin cell…" }, { "say": "Blue's hill is taller: 3 volts." } ] }
```

Continue waits until Max has finished the line (at most 6 s), so nothing races ahead of the words.

### The kinds of told motion we use

| Pattern | What it looks like | Examples |
|---|---|---|
| **Reveal one by one** | Things appear or light up in sequence, each with a sound | Five LEDs lighting in turn (`ledRainbow`); the badge kit, one part per beat (`badgeKit`) |
| **Spotlight and tag** | A glowing ring and a label point at one part while the rest dims | "flat edge = −", "big flag = −" (`ledClues`); the resistor in the loop (`holdBack`) |
| **Cut open / see inside** | The outside fades so the inside shows | The chip's crystal tiles; white = blue chip + yellow coat (`ledRainbow`) |
| **Cause → effect** | Change one thing and show the result straight away | Turn the LED round and the flow stops with a red ✕ badge (`ledFlip`); 9 V makes it surge, then pop (`ledPop`) |
| **Model / metaphor** | A picture of what you can't see | Charges as balls climbing a hill as tall as the LED's volts (`colourHill`); the diode as a one-way door |
| **Measure** | A meter or bar shows the number | `FlowBar` (none / safe / a lot / too much!); the split push bar (7 V resistor + 2 V LED) |
| **Before / after** | The same picture, broken then fixed | Dark city to relit city with fireworks (`neonCity` with `relit`) |
| **Close-up inset** | A boxed zoom beside the full picture | The symbol close-up in `ledFlip`; the top view of the flat rim in `ledFix` level 2 |
| **Time-lapse** | Years in seconds | Bulb vs LED over 25 years (`led2.tsx`) |

### Parts scenes are told, not tapped

When a step shows a thing's parts (`cutaway`, `wireCut`, `ledParts`) and has beats, Max shows one part per beat:
spotlight ring, its tag, and a dot row (`PartSteps` in `kit.tsx`). Without beats, the same scenes are tap-to-explore.

---

## 3. Activities (Play and Do): learning by doing

An activity is a scene that calls `onTask(clean)` when it's finished. `clean` is true if there was no wrong move.
In a `teach` step with `task: true` (Play) it isn't scored. In a `do` step it is. Max then says `after`.

### The kinds of activity we use

| Kind | What the learner does | Examples |
|---|---|---|
| **Find all the ways** | Explore until every outcome is found, with chips that tick off as found (hidden as "?" until then) | Flip lab: two ways to light it (`flipLab`); pop lab: four results (`popLab`) |
| **Fix the broken ones** | A grid of cards, some broken; tap the broken ones. Tapping a working one is a wrong move | Fix the lights (`ledFix`, two levels); fix the city's signs, each with a different fault (`cityFix`) |
| **Measure and record** | Turn a dial until something happens; the reading goes on a chart | Colour lab: the push each colour needs (`colourLab`) |
| **Mix / combine** | Toggle parts to make targets | RGB LED: make yellow, purple, white (`rgbMix`) |
| **Share scarce resources** | Fewer helpers than things; give them to the right ones, then test | Rescue: two resistors, four LEDs (`rescue`) |
| **Build step by step** | A short sequence of real assembly steps; a wrong choice shows what really happens, then lets you retry | Glow badge: pick a colour, push it through, turn the coin, slide it in, tape (`badgeBuild`) |
| **Drag to place** | Drag (or tap then tap) a thing onto its spot | Label the LED, build the symbol (`led2.tsx`, `useDrop`); the right battery for each machine (`volts.tsx`) |
| **Puzzle** | A solved-for-real puzzle | Canyon: turn wire pieces to light the beacon (`canyon.tsx`, solver in `canyon-logic.ts`) |

### Rules every activity follows

- **Wrong moves teach.** A wrong move plays `sfx.wrong()`, shakes or shows the real result (a popped LED, a dark loop), and Max says *why* in one line ("Dark! Not broken, just backwards…"). Then the learner can try again.
- **Progress is visible.** Use chips, ticks, a "1 of 4 shining" count, or a chart filling in.
- **The finish is a moment.** A short pause, `sfx.fanfare()`, then `onTask`.
- **Never stuck.** The tap hint (below) always points at the next useful move.

---

## 4. Checks: short questions

| Kind | Use it for |
|---|---|
| `check` with `pics` | "Which one will light up?" with two or more answer pictures (`ledOn`, `ledBack`, `popNine`, `safeRes`…) |
| `check` with `blank` and `art` | Fill the gap in a sentence beside a picture |
| `check` with `tapScene` | Tap the answer in the scene itself (e.g. the + leg) |
| `order` | Put things in order, weakest to strongest |
| `sort` | Cards into two bins (safe / not safe) |

Every question has a `why`, shown whether the answer was right or wrong.

---

## 5. Motion: how it's built

All lesson art is **SVG plus CSS animation, in React**. There is no video and no canvas, so it stays sharp, small and editable.

- **CSS for loops and entrances.** Glows pulse, tags rise in, badges pop, and cards shake on a wrong move. Staggered entrances set a `--i` variable for each element and use `animation-delay: calc(var(--i) * …)`.
- **CSS transitions for state changes.** An LED flipping (`transform` with a .8 s transition), a coin sliding into place, a glow fading in.
- **`requestAnimationFrame` for physics-like motion.** Charges flowing round a loop (`runFlow` in `safety.tsx`, used by `LedCircuit`): the speed depends on the outcome and the direction on the battery, and the charges stop and go grey when no current flows. The colour hill's balls roll along the path and back down.
- **Timers through a `later()` helper** that clears itself when the scene unmounts and shortens to ≤ 200 ms with reduced motion.
- **A `key` on a group** replays its entrance when the view changes (the badge's front and back).
- **Sound on every action** (`sfx` in `src/onboard/sound.ts`, made with Web Audio, no files): `tap`, `pick`, `turn`, `snap`, `click`, `whoosh`, `hum` (a light comes on), `pop` (burnt out), `zap`, `right`, `wrong`, `fanfare`, `twinkle`…
- **Reduced motion.** Every module's CSS ends with a `prefers-reduced-motion` block that turns the looping animations off, and `reduced()` skips the waiting. The scene still reaches the same final picture.

### Drawing kit (reuse before drawing new)

| Piece | File | What it draws |
|---|---|---|
| `LedArt` | `play/led.tsx` | The 5 mm LED: long leg + on the left, `glow` 0–1, `see` for the inside, `clear` dome |
| `ColourLed`, `COLOURS` | `play/ledkit.tsx` | An LED in any of five colours, with each colour's real forward voltage |
| `LedCircuit` | `play/ledkit.tsx` | A whole loop: any cell (coin, AA, 9 V, lab dial), LED either way round, optional resistor, flowing charges, surge, pop |
| `outcome()` | `play/ledkit.tsx` | **The one place the LED physics is decided** (blocked / too little push / dim / ok / pop) |
| `FlowBar`, `ResistorArt`, `MiniLed` | `play/ledkit.tsx` | The flow meter, the resistor (real colour bands, heat), small answer pictures |
| `Shades`, `AA`, `NineArt`, `PartSteps`, `DockIcon` | `play/kit.tsx` | Shared gradients, batteries, the told-parts dots, button icons |
| `CellArt` | `play/volts.tsx` | Batteries for the push lessons |

### The physics we teach (keep it true)

- Conventional current flows out of +, round the loop, and back into −.
- An LED only lets current through one way: long leg (anode) towards +. Backwards it's just dark, not broken.
- The flat edge on the rim and the big flag inside mark the − leg (cathode).
- Red and yellow need about 2 V; green, blue and white need about 3 V. One AA (1.5 V) lights none of them.
- The colour comes from the chip's crystal, not the plastic. White is a blue chip under a yellow phosphor coat. Red, green and blue light add up to white.
- A bare LED on 9 V burns out for good. A resistor takes the extra (7 V of 9 V for red). The current is the same everywhere in the loop.
- A coin cell's internal resistance holds the current back, so an LED on it needs no resistor.

---

## 6. Tap hints

During a task (never on questions or told beats) an animated hand shows the next move (`play/hint.tsx`):

- `data-hint` on the next thing to tap. Move it as the task goes on, so it always points at the *next useful* move.
- `data-hint-to` on a drag's destination.
- `data-hint-late` for "find it" tasks (fix the broken ones): the hand waits 8 s, so the learner gets to look first.
- Unmarked, it points at the scene's first enabled button.

---

## 7. Adding a new scene

1. **Draw it** in `apps/stemgrid/src/learn/play/<file>.tsx` (with its `.module.css`). Draw with the world's CSS variables (`--tone`, `--text`, `--muted`, `--w`, `--ok-txt`…) so it works on night and day worlds.
2. **Register the id** (and any props) in `SCENES` in `packages/course/src/schema.ts`, and add a dispatch line in `play/scenes.tsx`. The build fails until every id is drawn. New answer pictures go in `PICS` and `PIC_LABELS` (`labels.ts`).
3. **Told scene?** Take `beat` and draw each stage. **Task?** Take `onTask`, call it once with `clean`, and mark targets with `data-hint`.
4. **Add the step** to the content file. `pnpm test` in `packages/course` runs the console's checks.
5. **Play it** at `http://localhost:3001/dev/lesson/<id>?at=<step>`, on a wide screen and at phone width.
6. **Ship the content** with a migration (`scripts/to-sql.ts` for a new universe; an `update … where status = 'soon'` for placeholders that already exist), and deploy the app code before or with it.
