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
/** The galaxy (0 to 5) a universe sits in. */
export const galaxyOf = (n: number) => Math.floor((n - 1) / 5);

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
  'battery', 'gauge', 'stack', 'shield', 'station', 'wire', 'zap', 'clip', 'bridge',
] as const;
export type Glyph = (typeof GLYPHS)[number];

/** Icons for the field guide's ideas (apps/stemgrid/src/onboard/icons.tsx ICONS). */
export const GUIDE_ICONS = [
  'robot', 'bulb', 'siren', 'gamepad', 'house', 'school', 'compass', 'backpack', 'family', 'board', 'tools', 'seedling', 'sprout',
  'tree', 'cap', 'chat', 'video', 'camera', 'van', 'search', 'sparkles', 'chick', 'battery', 'chip', 'hand', 'led',
  'resistor', 'rocket', 'gadget', 'party',
] as const;
export type GuideIcon = (typeof GUIDE_ICONS)[number];

/** Small animated pictures an answer (or a fill-the-gap sentence) can be drawn as (apps/stemgrid/src/learn/play/scenes.tsx Pic). */
export const PICS = [
  'pump', 'pour', 'shine', 'near', 'all', 'atBulb', 'gone', 'back',
  'bigD', 'aaCell', 'coinCell', 'nineCell', 'blown', 'dim', 'justRight',
  'stack2', 'stack3', 'stackFlip', 'shorted', 'bulbLoop', 'openLoop', 'flatMeter',
  'coin', 'eraser', 'stick', 'wireCore', 'oneWire', 'shortBulb', 'redPlus', 'redMinus',
] as const;
export type PicId = (typeof PICS)[number];

/** A lesson's four phases, in order: Max always teaches before he asks. */
export const PHASES = ['meet', 'play', 'do', 'check'] as const;
export type Phase = (typeof PHASES)[number];

/** draft: only on the console. soon: on the map, locked, "coming soon". live: playable. */
export const STATUSES = ['draft', 'soon', 'live'] as const;
export type Status = (typeof STATUSES)[number];

/** A universe's shape: its planet has one ring per lesson (four, in Planet.tsx and the 3D shows), then one ending
    project. Drafts don't count. */
export const LESSONS_PER_UNIVERSE = 4;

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
} as const satisfies Record<string, SceneSpec>;
export type SceneId = keyof typeof SCENES;
export const SCENE_IDS = Object.keys(SCENES) as SceneId[];
export type SceneProps = Record<string, string | number | boolean>;

/* ---------------------------------------------------------------- steps */

export type Step =
  /** Max explains, over a scene. With `task`, the scene has something to do first (open it, close the switch); then
      Max says `after`. `hint` is the footer's nudge while the task waits. */
  | { kind: 'teach'; phase: Phase; say: string; mood?: Mood; scene?: SceneId; props?: SceneProps; task?: boolean; after?: string; afterMood?: Mood; hint?: string }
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
