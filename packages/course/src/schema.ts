/* The course's content format: universes, their stops and every lesson's steps. Content lives in Supabase
   (course_universes, course_lessons; apps/stemgrid/supabase/migrations/20261211100000_course_content.sql) and is edited
   on the console (apps/portal, Course). This file is the one place the format is defined: the learner app plays it,
   the console edits it, and both check it with check.ts.

   The ids below name things that are drawn in code (Max's moods, the scenes, the pictures, the stop glyphs, the guide
   icons). A lesson can only use what is listed here; adding a new scene or picture means drawing it in the learner app
   (apps/stemgrid/src/learn/play) and listing it here. The learner app checks at compile time that both sides agree
   (apps/stemgrid/src/learn/course.ts). */

/** The onboarding's first circuit: a lesson in code (the /start flow), not in the database. Always the first stop. */
export const PROLOGUE = { id: 'first-circuit', title: 'First Spark', note: 'Your very first circuit: battery, LED and wire' } as const;

/** The six galaxies the universes fall into, five universes each (docs/universe-plan.html). */
export const GALAXIES = ['Power & Light', 'Build & Measure', 'Control & Motion', 'Energy & Switching', 'Senses', 'Time, Logic & the Brain'] as const;
/** The galaxy (0 to 5) a universe sits in. Universe 0, Basics of Electronics (owner's request, 19 Dec 2026: the
    ground floor before Battery Planet), opens the first galaxy. */
export const galaxyOf = (n: number) => (n < 1 ? 0 : Math.floor((n - 1) / 5));
/** The planned universes counted in "Universe N of 30": Universe 0 comes before them, so it isn't one of the 30. */
export const counted = (atlas: readonly { n: number }[]) => atlas.filter(a => a.n >= 1).length;

/* ---------------------------------------------------------------- vocabularies */

/** Max's moods (apps/stemgrid/src/onboard/stage.ts Mood). */
export const MOODS = [
  'happy', 'excited', 'laughing', 'winking', 'cool', 'thinking', 'curious', 'surprised', 'sad', 'love',
  'celebrating', 'charging', 'wave', 'leap', 'present', 'win',
] as const;
export type Mood = (typeof MOODS)[number];

/** Parts a lesson adds to the learner's collection (apps/stemgrid/src/lib/learner.ts PartName). */
export const PARTS = ['battery', 'led', 'resistor', 'wire'] as const;
export type PartName = (typeof PARTS)[number];

/** The little pictures on the map's stops (apps/stemgrid/src/learn/art.tsx GlyphIcon). */
export const GLYPHS = [
  'led', 'button', 'knob', 'loop', 'wrench', 'sun', 'buzzer', 'tilt', 'chip', 'code', 'wave', 'motor',
  'battery', 'gauge', 'stack', 'shield', 'station', 'wire', 'zap', 'clip', 'bridge', 'resistor', 'bands', 'lighthouse',
] as const;
export type Glyph = (typeof GLYPHS)[number];

/** Icons for the field guide's ideas (apps/stemgrid/src/onboard/icons.tsx ICONS). */
export const GUIDE_ICONS = [
  'robot', 'bulb', 'siren', 'gamepad', 'house', 'school', 'compass', 'backpack', 'family', 'board', 'tools', 'seedling', 'sprout',
  'tree', 'cap', 'chat', 'video', 'camera', 'van', 'search', 'sparkles', 'chick', 'battery', 'chip', 'hand', 'led',
  'resistor', 'rocket', 'gadget', 'party', 'briefcase', 'shop',
] as const;
export type GuideIcon = (typeof GUIDE_ICONS)[number];

/** Small animated pictures an answer (or a fill-the-gap sentence) can be drawn as (apps/stemgrid/src/learn/play/scenes.tsx Pic). */
export const PICS = [
  'pump', 'pour', 'shine', 'near', 'all', 'atBulb', 'gone', 'back',
  'bigD', 'aaCell', 'coinCell', 'nineCell', 'blown', 'dim', 'justRight',
  'stack2', 'stack3', 'stackFlip', 'shorted', 'bulbLoop', 'openLoop', 'flatMeter',
  'coin', 'eraser', 'stick', 'wireCore', 'oneWire', 'shortBulb', 'redPlus', 'redMinus',
  'ledPic', 'symLed', 'symDiode', 'symBulb',
  'ledOn', 'ledBack', 'mapOn', 'mapBack', 'popNine', 'safeCoin', 'safeRes',
  'resPic', 'symRes', 'glowBright', 'glowFaint', 'popTiny', 'dimHuge', 'band220', 'band470', 'band1k', 'band10k',
] as const;
export type PicId = (typeof PICS)[number];

/** A lesson's phases, in order: Max always teaches before he asks. `next` is the post-credit (owner's request,
    19 Dec 2026): a short interactive tease of the next lesson, after everything else. A lesson uses the ones it needs. */
export const PHASES = ['meet', 'play', 'do', 'check', 'next'] as const;
export type Phase = (typeof PHASES)[number];

/** draft: only on the console. soon: on the map, locked, "coming soon". live: playable. */
export const STATUSES = ['draft', 'soon', 'live'] as const;
export type Status = (typeof STATUSES)[number];

/** A universe's shape: its planet has one ring per lesson (Planet.tsx draws as many as it has), then at most one
    ending project. Most universes have four lessons; Basics of Electronics has six, the most a planet can carry.
    Drafts don't count. */
export const LESSONS_PER_UNIVERSE = 6;

export const STOP_KINDS = ['lesson', 'project'] as const;
export type StopKind = (typeof STOP_KINDS)[number];

/* ---------------------------------------------------------------- scenes */

export type PropSpec =
  | { type: 'bool'; label: string }
  | { type: 'int'; label: string; min: number; max: number }
  | { type: 'enum'; label: string; options: readonly string[]; labels?: readonly string[] }
  | { type: 'pattern'; label: string; pattern: string; example: string };

export type SceneSpec = {
  label: string;
  about: string;
  props: Readonly<Record<string, PropSpec>>;
  /** a check can be answered by tapping this scene (`tapScene`) */
  answerable?: boolean;
};

/** The animated scenes lessons teach with (apps/stemgrid/src/learn/play/scenes.tsx Scene), and what each can be set to. */
export const SCENES = {
  terminals: { label: 'Find the + ends', about: 'Batteries to tap: the learner finds each + end.', props: {} },
  cutaway: {
    label: 'AA battery, cut open', answerable: true,
    about: 'An AA battery: tap it to open it, then tap its parts to read about them. As a tap answer, the learner taps an end.',
    props: {
      still: { type: 'bool', label: 'Closed picture only (it doesn’t open)' },
      plus: { type: 'int', label: 'Tap answer: the option the + end picks (from 0)', min: 0, max: 3 },
      minus: { type: 'int', label: 'Tap answer: the option the − end picks (from 0)', min: 0, max: 3 },
    },
  },
  loop: {
    label: 'Charge loop', about: 'A battery, a bulb and a switch, with the charges in the wire. Every charge moves at once, none get used up.',
    props: {
      closed: { type: 'bool', label: 'Starts with the loop closed' },
      interactive: { type: 'bool', label: 'The learner opens and closes the switch' },
      tracer: { type: 'bool', label: 'Follow one charge all the way round' },
    },
  },
  volts: {
    label: 'Push meter', about: 'Batteries under a push meter: tap each to test its volts. Done when all are tested.',
    props: { set: { type: 'enum', label: 'Batteries', options: ['trio', 'sizes'], labels: ['AA, coin cell and 9 V', 'Giant D and tiny AAA'] } },
  },
  pushLab: {
    label: 'Bulb loop with batteries', about: 'A loop with a 3 V bulb: snap in batteries, more volts make faster, brighter charges.',
    props: { nine: { type: 'bool', label: 'Offer the 9 V battery (it burns the bulb out)' } },
  },
  machines: { label: 'Match batteries to machines', about: 'Drag the right battery to each machine by its volts.', props: {} },
  stack: {
    label: 'Battery stack', answerable: true,
    about: 'Cells in a row, + to −, on a meter or a gadget. add: add cells. flip: turn the backwards cell. build: power a gadget with exactly its volts. quiz: tap the backwards cell (as a tap answer).',
    props: {
      mode: { type: 'enum', label: 'Mode', options: ['add', 'flip', 'build', 'quiz'] },
      start: { type: 'pattern', label: 'Starting cells: 0 the right way, 1 backwards', pattern: '^[01]{0,8}$', example: '010' },
      slots: { type: 'int', label: 'Room for this many cells', min: 1, max: 8 },
      target: { type: 'enum', label: 'Gadget to power (build)', options: ['robot', 'lamp', 'dish', 'beacon'] },
      nine: { type: 'bool', label: 'Offer a 9 V battery too (build)' },
      live: { type: 'bool', label: 'Gauge reads while building (build)' },
    },
  },
  nineInside: { label: 'Inside a 9 V', about: 'A 9 V battery that opens to show six stacked cells.', props: {} },
  drain: { label: 'Torch running down', about: 'A torch fast-forwarded until its chemicals are used up; the count of charges never changes.', props: {} },
  short: { label: 'Short circuit', about: 'A wire straight across a battery glows red-hot.', props: {} },
  shortFind: { label: 'Find the short', about: 'A circuit board: find the short circuit.', props: {} },
  station: {
    label: 'Power station', about: 'The station panorama with its main lever.',
    props: { finale: { type: 'bool', label: 'Finale: every machine powered' } },
  },
  wireCut: { label: 'Wire, sliced open', about: 'A wire: slice it open to see the copper core (a conductor, full of free charges) inside the plastic coat (an insulator). Tap each part to read about it.', props: {} },
  tester: {
    label: 'Conductor tester', about: 'A battery, a bulb and a gap between two clips: put things in the gap; the bulb lights if charges can flow through them.',
    props: { mode: { type: 'enum', label: 'Task', options: ['test', 'fix'], labels: ['Test all eight things', 'Bridge a snapped wire (one conductor in five)'] } },
  },
  oneWire: { label: 'One wire, then two', about: 'One wire from + to a bulb: nothing. Add the wire back to −: the loop is whole and it lights.', props: {} },
  gaps: {
    label: 'Gaps in the loop', about: 'A loop with gaps: tap each to close it. Nothing moves until the last one closes, then every charge starts at once.',
    props: { count: { type: 'int', label: 'Gaps', min: 1, max: 3 } },
  },
  paths: { label: 'The short cut', about: 'A bulb in a loop and a bare wire to clip across it: the charges take the easy way, the bulb goes dark and the wire gets hot.', props: {} },
  wireKit: { label: 'Real wires', about: 'A jumper wire, a crocodile clip and a wire stripper: tap each to see it work.', props: {} },
  colours: {
    label: 'Red for +, black for −', about: 'Wire a lamp to a battery box: red to +, black to −.',
    props: { still: { type: 'bool', label: 'Already wired (a picture, no task)' } },
  },
  canyon: {
    label: 'The canyon', about: 'Turn wire pieces to carry power across the canyon to the beacon, with no gaps and no short cuts. Solved as a real circuit.',
    props: {
      level: { type: 'int', label: 'Puzzle (1 easy, 2 starts with a short, 3 and 4 the project)', min: 1, max: 4 },
      beacon: { type: 'bool', label: 'Finale: every wire laid, flip the switch (without a task: the canyon before any wires)' },
    },
  },
  neonCity: {
    label: 'LED Land at night', about: 'The neon city. Told in beats: 0 every sign glowing, 1 the blackout, 2 zoom into a sign: each dot is one LED, and they light one by one. Relit (the project’s finale): 0 dark but for three fixed signs, 1 everything comes back on, with fireworks.',
    props: { relit: { type: 'bool', label: 'Finale: the city lights up again' } },
  },
  ledHero: {
    label: 'Meet the LED', about: 'A big LED. Told in beats: 0 it glows, 1 L-E-D opens into Light Emitting Diode, 2 emitting: it gives out light, 3 diode: a one-way door for charges.',
    props: {},
  },
  ledParts: {
    label: 'The LED, up close', answerable: true,
    about: 'A see-through LED: tap its dome, chip, long leg, short leg and flat edge to read about each (done when all five are found). As a tap answer, the learner taps a leg: the long leg picks option 0, the short leg option 1.',
    props: { flip: { type: 'bool', label: 'Mirrored: the long leg on the right' } },
  },
  coolRace: {
    label: 'Old bulb vs LED', about: 'An old bulb and an LED on the same power. Told in beats: 0 both shine, 1 the bulb gets hot while the LED stays cool, 2 the years fast-forward: about 25 bulbs burn out while one LED keeps going.',
    props: {},
  },
  ledHunt: { label: 'LEDs everywhere', about: 'Five everyday things (traffic light, torch, fairy lights, phone, TV remote): tap each to switch it on and find its LEDs. Done when all five are on.', props: {} },
  ledSymbol: {
    label: 'The LED’s symbol', about: 'Told in beats: 0 a real LED, 1 it turns into its circuit symbol, 2 the triangle is an arrow: charges flow its way and the bar stops them coming back, 3 two little arrows: light shining out.',
    props: {},
  },
  ledLabel: { label: 'Label the LED', about: 'Drag the tags (+ long leg, − short leg, glowing chip) onto a mirrored LED. It lights when all three are right.', props: {} },
  ledFlip: {
    label: 'The one-way door, in a loop', about: 'A coin cell and a red LED. Told in beats: 0 it shines, long leg on +, 1 its symbol: charges go the way the arrow points, 2 turned round: the charges stop and it goes dark, 3 turned back: it works again.',
    props: {},
  },
  ledClues: {
    label: 'Legs cut? Find +', about: 'A big LED. Told in beats: 0 long leg +, short leg −, 1 snip: the legs cut the same length, 2 clue 1: the flat edge is −, 3 clue 2: inside, the big flag is −.',
    props: {},
  },
  flipLab: { label: 'Flip lab', about: 'A backwards LED on a coin cell: turn the LED or the battery round. Done when the learner finds both ways to make it light.', props: {} },
  ledFix: {
    label: 'Fix the lights', about: 'Four little LED loops, some LEDs in backwards: tap each dark one to turn it round. Level 2 has the legs cut the same length (a view from above shows the flat edge).',
    props: { level: { type: 'int', label: 'Level (1 legs as made, 2 legs cut)', min: 1, max: 2 } },
  },
  ledRainbow: {
    label: 'Every colour', about: 'Five LEDs. Told in beats: 0 they light in every colour, 1 clear domes: the colour is the chip, not the plastic, 2 each chip magnified: a different crystal, 3 white: a blue chip under a yellow coat.',
    props: {},
  },
  colourHill: {
    label: 'The colour hill', about: 'Charges as balls kicked over each colour’s hill. Told in beats: 0 red (2 V) on one AA: they roll back, 1 on a coin cell: over, it lights, 2 blue’s 3 V hill, 3 every colour’s hill as a chart.',
    props: {},
  },
  rgbMix: { label: 'RGB LED', about: 'An RGB LED: switch its red, green and blue chips on and off. Done when the learner has made yellow, purple and white.', props: {} },
  colourLab: { label: 'Colour lab', about: 'An LED on a push dial: for each of the five colours, turn the push up until it just lights. A chart fills in. Done when all five are found.', props: {} },
  ledPop: {
    label: 'Too much push: pop!', about: 'A red LED. Told in beats: 0 safe on a coin cell, 1 swapped onto 9 V: the flow floods, 2 pop: burnt out for good, 3 why: it needs 2 V, the other 7 V is too much.',
    props: {},
  },
  holdBack: {
    label: 'Hold the flow back', about: 'Told in beats: 0 a red LED and a resistor on 9 V glow safely, 1 the resistor holds the flow back, 2 the push split: 7 V resistor, 2 V LED, 3 a coin cell has a holder-back built in.',
    props: {},
  },
  popLab: { label: 'Pop lab', about: 'A red LED with an AA, a coin cell and a 9 V to try, and a resistor in or out. Done when the learner has seen all four results (too little, safe, pop, safe with a resistor).', props: {} },
  rescue: { label: 'Rescue the LEDs', about: 'Four LEDs (two on 9 V, two on coin cells) and only two resistors: put them where they’re needed, then power on. Done when all four glow.', props: {} },
  badgeKit: { label: 'The badge kit', about: 'Told in beats: 1 to 4 the coin cell, the LED, the felt star and the tape, one each; 5 the finished glow badge.', props: {} },
  badgeBuild: { label: 'Build the badge', about: 'Pick the LED’s colour, push it through the felt star, slide the coin cell between its legs (+ face on the long leg) and tape it. Done when it glows.', props: {} },
  cityFix: { label: 'Fix the city’s signs', about: 'Three dark signs, each with a fault: an LED in backwards, a blue LED on one AA, an LED burnt out on 9 V. Pick the right fixes. Done when all three glow.', props: {} },
  symbolBuild: { label: 'Build the symbol', about: 'Build the LED’s symbol from pieces (triangle, bar, light arrows), with a resistor’s zigzag and a bulb’s circle mixed in.', props: {} },
  rockIntro: {
    label: 'Resistor Rock', about: 'Told in beats: 0 the planet, its rings striped like a resistor, 1 the dark lighthouse and boats lost in the fog, 2 on its 9 V battery the lamp flares and pops, 3 a resistor drops in: the holder-back it needs.',
    props: {},
  },
  resistorHero: {
    label: 'Meet the resistor', about: 'A big resistor. Told in beats: 0 it floats in, 1 no resistor: charges rush round a pipe in a flood, 2 a resistor is a narrow squeeze: they squish through and the whole flow slows, 3 ohms, Ω, 4 two look-alikes, 100 Ω and 100,000 Ω: the stripes tell them apart.',
    props: {},
  },
  resistorParts: {
    label: 'The resistor, up close', about: 'A big resistor whose coat turns see-through. Told: one part per beat (two legs, ceramic body, carbon spiral, metal caps, colour stripes), then all five. Without beats: tap each part (done when all five are found).',
    props: {},
  },
  resistorSymbol: {
    label: 'The resistor’s symbols', about: 'Told in beats: 0 a real resistor, 1 the zigzag symbol draws itself, 2 the box symbol: both mean a resistor, 3 charges flow through both, either way: no + or −.',
    props: {},
  },
  flipTest: { label: 'Turn it round', about: 'A red LED and a 470 Ω resistor on 9 V: turn each one round. Done when the learner has seen that the resistor still works turned round and the LED goes dark.', props: {} },
  resistorHunt: { label: 'Find the resistors', about: 'A jumbled parts box of nine parts: tap the three resistors (two beige, one blue). A wrong part says what it is.', props: {} },
  dimmerTrio: {
    label: 'Three loops, three glows', about: 'Three 9 V loops with a red LED and 470, 4,700 and 47,000 Ω. Told in beats: 0 all off, 1 to 3 each lights in turn, dimmer each time, 4 more ohms → less flow → dimmer.',
    props: {},
  },
  kiloOhm: {
    label: 'k means a thousand', about: 'Told in beats: 0 1,000 Ω written out, 1 the zeros become a k: 1 kΩ, 2 10,000 Ω = 10 kΩ, 3 4,700 Ω = 4.7 kΩ.',
    props: {},
  },
  pipeModel: {
    label: 'The loop as a pipe', about: 'The loop as a pipe full of charges, the resistor a narrow squeeze. Told in beats: 0 still, 1 a small resistor: they zip round, 2 a big one: they crawl everywhere in the loop, 3 none pile up, none get used up.',
    props: {},
  },
  dimLab: { label: 'Dimmer lab', about: 'A red LED on 9 V and four resistors to try (470 Ω, 1 kΩ, 10 kΩ, 100 kΩ), with a flow meter and a brightness chart. Done when all four are on the chart.', props: {} },
  matchGlow: { label: 'Match the glow', about: 'Three 9 V lamps that want a medium, a bright and a faint glow, and three resistors (470 Ω, 4.7 kΩ, 47 kΩ): drag each to the lamp it suits. Done when all three glow as asked.', props: {} },
  goldilocks: {
    label: 'Too few, too many, just right', about: 'A red LED on 9 V over a strip of resistor sizes (pop, bright and safe, too dim). Told in beats: 0 an empty spot, 1 10 Ω: it pops, 2 100 kΩ: too dim, 3 470 Ω: just right.',
    props: {},
  },
  anywhere: {
    label: 'Either side of the LED', about: 'A red LED and a 470 Ω resistor on 9 V. Told in beats: 0 the resistor after the LED, 1 two flow meters read the same, 2 it moves to the + side, 3 the same glow and the same flow.',
    props: {},
  },
  safeLab: { label: 'Safe lab', about: 'A red LED on 9 V, three resistors to try (10 Ω, 470 Ω, 100 kΩ) and a button that moves the resistor to the other side. Done when the learner has seen all three results (pop, bright and safe, too dim).', props: {} },
  popCheck: { label: 'Check before power-on', about: 'Four red LEDs on 9 V: one with no resistor and one with 10 Ω would pop. Tap the ones that need a fix (they get 470 Ω), then power on. Done when all four glow.', props: {} },
  colourLadder: {
    label: 'The colour code', about: 'Ten colours, black to white. Told in beats: 1 black 0 to yellow 4 light up with their numbers, 2 green 5 to white 9, 3 the trick: black, brown, the rainbow, grey, white.',
    props: {},
  },
  readBands: {
    label: 'Read the stripes', about: 'A big resistor read band by band. Told in beats: 1 the first digit, 2 the second digit, 3 how many zeros: the value, 4 the gold band (within 5 %).',
    props: { example: { type: 'enum', label: 'Resistor', options: ['r220', 'r1k'], labels: ['Red, red, brown (220 Ω)', 'Brown, black, red (1 kΩ)'] } },
  },
  ringBuilder: { label: 'Stripe factory', about: 'A resistor whose three bands can be set: tap a band, then a colour. Make the three values on the order (220 Ω, 1 kΩ, 47 kΩ).', props: {} },
  drawerSort: { label: 'The spilled drawer', about: 'Four resistors with only their stripes (220 Ω, 470 Ω, 1 kΩ, 10 kΩ): drag each into its labelled box. Done when all four are put away.', props: {} },
  lighthouse: {
    label: 'The lighthouse harbour', about: 'Resistor Rock’s harbour at night. Told in beats: 0 the lighthouse dark, the boats lost in the fog, 1 to 4 the keeper’s kit, one card each (9 V battery, white LED, resistors, red LED). Relit (the project’s finale): 0 the beam sweeps out and the fog lifts, 1 the boats sail home under fireworks.',
    props: { relit: { type: 'bool', label: 'Finale: the lighthouse shines again' } },
  },
  lighthouseBuild: {
    label: 'Build a harbour light', about: 'A 9 V loop, an empty resistor spot and a drawer of four resistors that show only their stripes. The beam: turn the white LED the right way round, pick the bright-but-safe resistor (470 Ω), switch on. The harbour light: a red LED that should glow gently (4.7 kΩ). Done when the light is right.',
    props: { light: { type: 'enum', label: 'Which light', options: ['tower', 'harbour'], labels: ['The lighthouse beam', 'The harbour light'] } },
  },
  /* ---- Universe 0, Basics of Electronics, lesson 1: Electronics in the real world (play/basics1.tsx) */
  gadgetRoom: { label: 'What electronics do', about: 'A dim living room: a lamp, a speaker, a fan and a TV on a sideboard, wired to a wall switch whose little light glows. One tap: charges flow along the wire, all four come on at once and the lamp lights the room, then their jobs pop up (light, sound, move, pictures).', props: {} },
  everywhere: { label: 'Electronics everywhere', about: 'Plays by itself (a watch task, nothing to tap): one street at evening; a car stops at a red light, lights come on in a home, the street lamp, the car and a hospital (its heart monitor beating), a satellite crosses the sky, then the car drives on.', props: {} },
  torchInside: { label: 'Inside a torch', about: 'Told in beats: a torch. 1 its case turns see-through and the battery glows (power), 2 the wires glow with flowing charges (the path), 3 the light shines (the job).', props: {} },
  phoneCharge: { label: 'Charge the phone', about: 'A dark phone with an empty battery and its charger in the wall: tap the plug, it goes into the phone, the battery fills and the screen wakes. One tap.', props: {} },
  powerUp: { label: 'Power the fan', about: 'A fan with an empty battery holder and a 1.5 V battery beside it: tap the battery, it slides in and the fan spins. One tap.', props: {} },
  voltTease: { label: 'Next up: voltage', about: 'Post-credit: the fan spinning slowly on one 1.5 V cell, and two cells in a row (3 V) to tap. They swap in, the fan spins faster and Voltage pops up as the next lesson.', props: {} },
} as const satisfies Record<string, SceneSpec>;
export type SceneId = keyof typeof SCENES;
export const SCENE_IDS = Object.keys(SCENES) as SceneId[];
export type SceneProps = Record<string, string | number | boolean>;

/* ---------------------------------------------------------------- steps */

export type Step =
  /** Max explains, over a scene. With `beats`, he tells it slowly: `say` first, then each beat's words in turn (one
      Continue each) while the scene plays its next part (the scene is told which beat it is on: a story scene, like the
      LED turning into its symbol, animates one stage per beat). With `task`, the scene has something to do after the
      last beat (open it, close the switch); then Max says `after`. `hint` is the footer's nudge while the task waits. */
  | { kind: 'teach'; phase: Phase; say: string; mood?: Mood; scene?: SceneId; props?: SceneProps; beats?: Beat[]; task?: boolean; after?: string; afterMood?: Mood; hint?: string }
  /** a task in a scene that counts as an exercise: right first time if there was no wrong move */
  | { kind: 'do'; phase: 'do'; say: string; mood?: Mood; scene: SceneId; props?: SceneProps; after: string; hint?: string }
  /** a question, asked by Max: one right option, and why (shown either way). Answered by tapping an option, drawn as
      a picture when `pics` gives one per option; or, with `tapScene`, by tapping the scene itself (the scene maps what
      was tapped to an option). With `blank`, a sentence with a gap (___) that the picked option fills, beside the
      picture `art`. */
  | { kind: 'check'; phase: 'check'; ask: string; options: string[]; answer: number; why: string; mood?: Mood;
      pics?: PicId[]; scene?: SceneId; props?: SceneProps; tapScene?: boolean; blank?: string; art?: PicId }
  /** a question answered by putting things in order: `items` are listed in the right order and shown in the order
      `show` gives (indexes into items); `low` and `high` name the two ends of the scale. */
  | { kind: 'order'; phase: 'check'; ask: string; items: { label: string; pic?: PicId }[]; show: number[]; low: string; high: string;
      why: string; mood?: Mood }
  /** a question answered by sorting cards into two bins, one card at a time: `bins` are the two names, each item says
      which bin (0 or 1) it belongs in */
  | { kind: 'sort'; phase: 'check'; ask: string; bins: [string, string]; items: { label: string; bin: 0 | 1 }[]; why: string; mood?: Mood };

/** One more line of a told scene (a teach step's `beats`). */
export type Beat = { say: string; mood?: Mood };

/** One point of a lesson's recap: what the learner now knows, in one short sentence, beside one of the little pictures. */
export type RecapPoint = { say: string; pic: PicId };

export type StepKind = Step['kind'];
export const STEP_KINDS = ['teach', 'do', 'check', 'order', 'sort'] as const satisfies readonly StepKind[];

/** A lesson, as stored and as the player runs it. */
export type Lesson = {
  /** the address (/learn/<id>) and the key in every learner's progress: it never changes once created */
  id: string;
  /** the universe it belongs to */
  universe: number;
  /** a lesson lights one of the planet's rings; the project (at most one, last) completes the universe */
  kind: StopKind;
  title: string;
  /** one line under the title on the map */
  note: string;
  glyph: Glyph;
  /** parts the learner meets, added to their progress */
  parts: PartName[];
  /** what Max says when the lesson's ring lights on the planet (for the project: when the universe is complete) */
  ring: string;
  steps: Step[];
  /** the recap after the last step, before the ring lights: two to four points, one sentence each. Without one the
      lesson goes straight to its ring. */
  recap?: RecapPoint[];
};

/** The exercises in a lesson: its Do and Check steps. XP is 10 plus one for each right first time (the server reads
    the same count from the stored steps). */
export const exercises = (steps: readonly Step[]) => steps.filter(s => s.kind !== 'teach').length;
export const maxXp = (steps: readonly Step[]) => 10 + exercises(steps);

/* ---------------------------------------------------------------- universes */

/** A universe's look: its main colour, a darker edge, a second colour for gradients, and the colour text sits in on it.
    `day` puts the universe under a bright daytime sky (white-blue, clouds) instead of night space. */
export type Theme = { c: string; dk: string; c2: string; ink: string; day?: boolean };

export type GuideItem = { icon: GuideIcon; title: string; note: string };

export type UniverseInfo = {
  n: number;
  /** the part it is about */
  part: string;
  /** the world's name */
  world: string;
  hook: string;
  theme: Theme;
  /** the field guide: the big ideas, and the wrong idea it fixes */
  guide: GuideItem[];
  myth: { wrong: string; right: string };
  /** published: its stops are on the map. Otherwise it only shows on the star map, locked. */
  published: boolean;
};

/** A stop on the map: a lesson or the project, without its steps. `live` stops can be played; the rest are "coming soon". */
export type Stop = { kind: StopKind; id: string; title: string; note: string; glyph: Glyph; live: boolean };

/** A universe as the learner app shows it. */
export type Universe = Omit<UniverseInfo, 'published'> & { stops: Stop[] };

/** Every planned universe, as the star map shows it. */
export type AtlasEntry = { n: number; part: string; world: string; c: string };
