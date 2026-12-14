# Topic backlog plan

The topics are `docs/guides/queue.json`: 131 lessons in 19 units, one entry each. This file explains the teaching order
and the research behind them. The daily run (`docs/guides/WRITING.md`, section 4) publishes them two a day in the
queue's `day` order, which puts topics whose activity is already built first (owner's decision, 14 Dec 2026); the
lessons still keep their place in their unit (`lesson`). The queue began as two CSV files (topics and their search
research), merged into it on 14 Dec 2026: the research is in each entry's `notes` (Gap, Ranking now, Intent).

Audience: students in classes 6 to 12 in India, parents, teachers (including Atal Tinkering Labs), college beginners and
hobbyists. The copy is written for all of them, not only for children.

## Units in teaching order

| # | Unit | Lessons | Ends with (project) |
|---|---|---|---|
| 1 | Electricity basics | 7 | Lemon battery |
| 2 | Circuits | 8 | Steady hand game |
| 3 | Resistors | 8 | LED dimmer with a potentiometer |
| 4 | LEDs | 8 | Coin cell glow badge |
| 5 | Switches and buttons | 6 | Burglar alarm |
| 6 | Batteries and power | 7 | Battery tester |
| 7 | Capacitors | 6 | LED that fades out |
| 8 | Diodes | 6 | Reverse polarity protection |
| 9 | Transistors | 8 | Touch switch |
| 10 | Sensors | 10 | Automatic street light (LDR) |
| 11 | Motors and servos | 7 | Obstacle avoiding robot |
| 12 | Buzzers and sound | 5 | Car parking sensor |
| 13 | Microcontrollers | 8 | Traffic light controller |
| 14 | Coding for electronics (MicroPython on the Quark Kit) | 8 | Temperature and humidity monitor |
| 15 | Projects for class 6 to 8 | 6 | Electronics projects for class 8 |
| 16 | Projects for class 9 and 10 | 6 | Class 10 exhibition models |
| 17 | Projects for class 11 and 12 | 6 | IoT weather station |
| 18 | Science fair and ATL | 6 | RFID attendance system |
| 19 | Safety | 5 | The before-power-on checklist |

What is a resistor is published (the first lesson, written by hand). Every other entry is `todo`.

## Why this order

- **One new idea at a time, each built on the last.** This is the rule of the in-app universes (`docs/universe-plan.html`):
  push and flow (unit 1), then the loop (2), then the thing that controls flow (3), then the first part that needs
  that control (4). Switches, batteries and capacitors (5 to 7) widen the toolbox before the semiconductor units.
- **Resistors before LEDs.** The search pages about LEDs mostly answer "which resistor do I need?", so the resistor unit comes
  first and the LED unit can lean on it. The in-app course teaches the LED first; both orders work because each lesson
  stands alone for a visitor from search.
- **Diodes, then transistors, then sensors.** A sensor module is a divider, a diode or a transistor in a box. Teaching
  those first means the sensor lessons can explain what is inside instead of saying "it outputs HIGH".
- **Microcontrollers late.** As in Charles Platt's *Make: Electronics* and our own universe plan, the board comes after
  the parts it drives, so pin current limits, pull-ups and PWM make sense when they appear.
- **Coding on the Quark Kit after the board.** The Quark C3 is an ESP32-C3 and the kit is coded in blocks or MicroPython in
  NerdEditor. The StemGrid 3D simulator already runs a Python subset with every Quark module, so these lessons are
  interactive from day one.
- **Projects by class after the parts.** The project units collect ideas that people search by class ("project for class 8",
  "investigatory project class 12"); each links back to the lessons that teach its parts.
- **Science fair, ATL and Safety at the end as reference units.** Safety is also taught inline where it matters (short
  circuit in unit 2, 9 V shock in unit 6, mains left out of the relay lesson); the closing unit gathers it for teachers
  and parents.

Each unit ends with a project lesson (Intent: project). When the topics were written these were checked, along
with 5 to 10 lessons per unit, unique slugs and unique primary keywords. Keep them true when adding entries; each
unit's lesson count is `lessons` in `apps/stemgrid/src/content/guides/units.ts` and must match.

## Fields

- `activity`: an existing scene and its settings, or `needs:<new widget>`. The forms used:
  - `sceneId` or `sceneId{prop=value,...}`: a lesson scene from `SCENES` in `packages/course/src/schema.ts`, with the
    props it already supports (for example `readBands{example=r220}`, `stack{mode=build,target=lamp,live=true}`).
  - `needs:quarkSim{modules=a+b}` or `needs:quarkSim{example=name}`: the Quark simulator (`@stemgrid/simulator`, `SimulatorCanvas`)
    with those modules on the table, or one of its built-in code examples (`night-light`, `parking-sensor`,
    `button-colours`). Module ids are the simulator's `LIBRARY` ids: `quark`, `ultrasonic`, `dht11`, `light`, `ir`,
    `rfid`, `pot`, `buttons`, `oled`, `rgb`, `servo`, `buzzer`. **Note:** the simulator has no preset API yet. A preset
    can be a saved build JSON (`serialize()` / `load()`), so a small loader that takes a preset name is the only
    work needed before these entries get a live activity. Until then they are marked `needs:` and publish text-only.
  - `needs:<widget>{...}`: a widget to build; see the list below. Props in braces are the modes it must support.
  - `none`: no widget makes sense (2 entries: ATL Marathon guide, explaining a project to judges).
- `notes`: the activity, the questions to answer, and the research below: `Intent` (learn, project, compare or
  homework), `difficulty`, `Gap` and `Ranking now`.
- Intent: learn, project, compare or homework (homework = exam or textbook phrasing: "class 10", "class 12",
  "formula", "numericals").
- difficulty: low, medium or high, judged from who ranks. High means the top five are large education or
  exam sites (byjus.com, vedantu.com, testbook.com, careers360.com, learn.sparkfun.com) or distributors. It is a guess,
  not a tool score.

## How the research was done, and its limits

- Keywords were checked with web searches in this session: 60 searches across all 19 units. The search tool returns
  result pages, not Google's autocomplete, "People also ask" boxes or related searches, and it searches from the US,
  not India.
- Each topic was checked in one of three ways:
  - directly (59 topics): the primary keyword, or a very close phrasing, was searched; "Ranking now" lists the first
    distinct domains returned.
  - nearby (27 topics): a closely related keyword was searched and its domains are shown.
  - not at all (45 topics, mostly project and lower-competition lessons): no "Ranking now" in their notes.
- The questions in `notes` are real questions drawn from question-shaped result titles and from what the ranking
  pages answer. They are **not** copied from Google's "People also ask" box, which the tool cannot see. The daily run
  should check them against a live Google India result before writing a lesson and swap in the real ones.
- No search volumes are given anywhere, because none were visible.
- Several ranking pages contain errors worth correcting in our lessons (noted in the `gap` column): conductor lists
  with plastic or gold in the wrong group, an ultrasonic page that credits the Doppler effect, and class 12 project
  "sources" that are uploaded Scribd and SlideShare files.


## Held back (the skip rule)

Searched or considered, then left out for now because the top results are all large sites and we have no interactive
angle yet. Pick them up in later units:

- What is electricity (generic; answered inside "what is electric current")
- Coulomb's law and electric charge (pure theory, class 12 exam sites)
- Kirchhoff's laws (textbook sites; revisit once the series-parallel lab exists)
- Electric power and energy, kWh bill numericals (class 10 exam sites)
- Heating effect of current and magnetic effect of current theory (NCERT sites; the electromagnet project covers the hands-on part)
- Semiconductor band theory, intrinsic and extrinsic (class 12 exam sites)
- Arduino IDE download and install, ESP32 pinout (navigational; arduino.cc and randomnerdtutorials.com own them)
- Raspberry Pi topics (outside the kit)

## Widgets to build ahead of time

Every `needs:` value in the queue, grouped by widget, with the entries that use it and what the widget has to do. Build the
widgets used by more entries first: `cap-charge` and `transistor-switch` (5 entries each), then `diode-bias` and `mcu-pins`
(4 each). When one is built, change those entries' `activity` to the scene id so the next lesson uses it.

| Widget | Entries | What it must do |
|---|---|---|
| `ohms-law-lab` | ohms-law, ohms-law-experiment-class-10 | Voltage and resistance dials, a current meter; `mode=experiment` takes readings into a table and plots the V-I graph |
| `ac-dc-wave` | ac-vs-dc | Charges flowing one way round a battery loop beside charges sloshing back and forth, with the matching graph |
| `fruit-cell` | lemon-battery-project | Lemon cells added in series until a red LED crosses its colour hill (reuse `outcome()` from `ledkit.tsx`) |
| `symbol-match` | circuit-symbols | Real part turns into its symbol for battery, cell, switch, bulb, wire, ammeter, voltmeter; then a matching task |
| `series-parallel-lab` | series-and-parallel-circuits, resistors-in-series-and-parallel | Bulbs or resistors in series and parallel; remove one and see the rest; `mode=resistors` shows the equivalent value |
| `breadboard-builder` | how-to-use-a-breadboard | Tap a hole and its connected strip lights; rails and the centre gap; can sit on the `@stemgrid/circuit` board model |
| `multimeter` | how-to-use-a-multimeter | A virtual meter: dial, ports, probes; wrong settings show the real result (OL, blown fuse) |
| `pot-dimmer` | how-does-a-potentiometer-work | A cut-open potentiometer whose wiper moves with the knob, driving an LED's brightness |
| `voltage-divider` | voltage-divider | Two resistors with a push bar that splits as they change (extends `holdBack`); output meter |
| `led-strings` | leds-in-series-and-parallel | LEDs in series and in parallel on one resistor; shows uneven sharing using real forward voltages |
| `switch-types` | types-of-switches, two-way-switch-wiring | SPST, SPDT, DPST, DPDT contacts moving; `mode=staircase` is two SPDT switches and one lamp |
| `button-legs` | how-does-a-push-button-work | A see-through 4-leg tactile button showing legs 1-2 and 3-4 joined (matches the `@stemgrid/circuit` catalog) |
| `pullup-lab` | pull-up-and-pull-down-resistor | A pin reading that flickers while floating, steadied by a pull-up or pull-down; button press flips it |
| `cap-charge` | what-is-a-capacitor, capacitor-polarity, capacitor-charging-and-discharging, capacitors-in-series-and-parallel, led-fade-capacitor-project | Plates filling with charge, an LED running on after the battery goes; modes `polarity`, `rc` (R and C dials with the curve), `combine`, `fade` |
| `cap-code` | ceramic-capacitor-code | Read and build 3-digit codes (104, 103) like the resistor stripe factory |
| `diode-bias` | forward-and-reverse-bias, 1n4007-diode, zener-diode, reverse-polarity-protection-project | Voltage dial across a diode with the I-V curve drawing itself; `part=1n4007`, `part=zener`, `mode=protect` |
| `rectifier` | bridge-rectifier, full-wave-rectifier-project | AC in, four diodes, charges taking two routes; waveforms before and after; `mode=project` adds the filter capacitor and ripple |
| `transistor-switch` | what-is-a-transistor, transistor-as-a-switch, npn-vs-pnp, transistor-as-an-amplifier, touch-switch-project | Small base flow opening a large collector flow; modes `led`, `amp`, `touch`; `type=pnp` |
| `transistor-pins` | bc547-pinout | Tap-the-leg task on a TO-92 transistor (like `ledParts`) |
| `relay` | how-does-a-relay-work | Coil pulls the contact across COM, NO and NC, switching a battery-level lamp; flyback diode shown |
| `logic-gates` | logic-gates-using-transistors, logic-gates-project-class-12 | Two switches into AND, OR, NOT built from transistors or diodes; truth table fills in; `mode=project` adds an observation table |
| `ldr-divider` | ldr-sensor, physics-investigatory-project-class-12, ldr-investigatory-project | A sun or lamp-distance slider, LDR resistance and divider output live; `mode=experiment` logs readings and plots them |
| `ir-reflect` | ir-sensor, pir-vs-ir-sensor | IR beam bouncing off white and absorbed by black; `mode=pir` shows body heat moving across a PIR's zones |
| `sonar-echo` | hc-sr04-distance-formula | Slow-motion pulse out and back with the timer; shows why the time is halved and where 58 comes from |
| `soil-probe` | soil-moisture-sensor, automatic-plant-watering-system | Pot of soil you can water; probe reading and threshold; `mode=pump` adds the relay and pump |
| `motor-spin` | how-does-a-dc-motor-work, dc-vs-servo-vs-stepper | Cut-away DC motor with the commutator flipping current each half turn; `mode=compare` shows DC, servo and stepper doing one job |
| `h-bridge` | why-use-a-motor-driver, l298n-motor-driver, reverse-dc-motor-direction | Pin current vs motor draw, then an H-bridge; `part=l298n` is a tap-the-pin module; `mode=switches` uses four switches and shows the forbidden short |
| `buzzer-tone` | active-vs-passive-buzzer | Both buzzers on DC and on a square wave, with real sound |
| `555-timer` | 555-timer-astable | R1, R2 and C dials; the capacitor voltage moving between 1/3 and 2/3 of the supply, output and LED in step |
| `mcu-pins` | what-is-arduino-uno, esp32-vs-arduino, digital-vs-analog-pins, 3v3-vs-5v-logic | Tap-a-pin board map; `board=uno`, `board=compare`; digital vs analog readings; `mode=levels` for 3.3 V vs 5 V |
| `pwm-wave` | what-is-pwm | A duty cycle slider; slowed down the LED visibly blinks, sped up it looks dim |
| `blocks-to-python` | block-coding-vs-python | The same program as blocks and as MicroPython side by side, edited together |
| `electromagnet` | electromagnet-project | Turns and current dials; a nail picks up more pins as either goes up |
| `quiz-board` | quiz-board-project | Hidden question-answer pairs; probe two points and the lamp lights on a match |
| `water-level` | water-level-indicator-project, rain-alarm-project | A filling tank with probes and level LEDs; `mode=rain` is drops on a sensor and an alarm |
| `parts-shelf` | atal-tinkering-lab-equipment-list | A shelf of parts; tap one for what it does and a link to its lesson |
| `body-current` | how-much-voltage-is-dangerous | Ohm's law on the body: dry and wet skin resistance against 1.5 V, 9 V and mains, with the current in mA |
| `solder-steps` | soldering-safety-for-beginners | A step-through of a solder joint with hot zones marked |

That is 38 widgets for 65 entries. The other 66 use an existing lesson scene (33), the Quark simulator (31, which
need the small preset loader described under Fields) or no widget (2).
