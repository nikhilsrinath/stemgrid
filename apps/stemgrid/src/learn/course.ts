/* The course map on /learn: a Prologue (the onboarding's first circuit), then Universes. Each universe is one part of
   electronics (Battery, Wire, LED…) with four lessons and an ending project, its own world and colours. The full plan
   of 30 is docs/universe-plan.html; only Universe 1 (Battery Planet) is on the map so far; ATLAS lists all 30 for the star map.
   Only lessons with `live: true` can be played (they have a lesson under src/learn/lessons and XP in guest_lesson_xp()
   on the server); everything else shows as locked and "coming soon" until it is built. */
import { FIRST_LESSON } from '@/lib/learner';
import type { IconName } from '@/onboard/icons';

export type Glyph =
  | 'led' | 'button' | 'knob' | 'loop' | 'wrench' | 'sun' | 'buzzer' | 'tilt' | 'chip' | 'code' | 'wave' | 'motor'
  | 'battery' | 'gauge' | 'stack' | 'shield' | 'station';
export type Stop =
  | { kind: 'lesson'; id: string; title: string; note: string; glyph: Glyph; live?: boolean }
  | { kind: 'project'; id: string; title: string; note: string; glyph: Glyph; live?: boolean };

/** A universe's look: its main colour, a darker edge, a second colour for gradients, and the colour text sits in on it.
    `day` puts the universe under a bright daytime sky (white-blue, clouds) instead of night space: /learn, its lessons
    and the end-of-lesson screens all follow it. */
export type Theme = { c: string; dk: string; c2: string; ink: string; day?: boolean };

export type Universe = {
  n: number;
  /** the part it is about */
  part: string;
  /** the world's name */
  world: string;
  hook: string;
  theme: Theme;
  stops: Stop[];
  /** the field guide: the four big ideas, and the wrong idea it fixes */
  guide: { icon: IconName; title: string; note: string }[];
  myth: { wrong: string; right: string };
};

export const PROLOGUE = { id: FIRST_LESSON, title: 'First Spark', note: 'Your very first circuit: battery, resistor, LED and wire' };

export const UNIVERSES: Universe[] = [
  {
    n: 1, part: 'Battery', world: 'Battery Planet', hook: 'Where the push comes from',
    theme: { c: '#f7c948', dk: '#c9921a', c2: '#ff9f1c', ink: '#2b1d00', day: true },
    stops: [
      { kind: 'lesson', id: 'battery-inside', title: 'What’s inside a battery', note: 'Two chemicals, two ends, and a pump for charge', glyph: 'battery', live: true },
      { kind: 'lesson', id: 'volts-push', title: 'Volts are the push', note: '1.5 V, 3 V, 9 V: a bigger number is a stronger push', glyph: 'gauge', live: true },
      { kind: 'lesson', id: 'stacking-cells', title: 'Stacking batteries', note: 'Two cells make 3 V, three make 4.5 V', glyph: 'stack', live: true },
      { kind: 'lesson', id: 'battery-safety', title: 'Flat, dead and dangerous', note: 'Why batteries run down, and how to stay safe', glyph: 'shield', live: true },
      { kind: 'project', id: 'power-station', title: 'Power the Station', note: 'Build the right battery for each of Max’s three machines and bring every gauge into the green', glyph: 'station', live: true },
    ],
    guide: [
      { icon: 'battery', title: 'A battery is a pump', note: 'Two chemicals inside push charge out of one end and round the loop to the other.' },
      { icon: 'compass', title: 'Every battery has + and −', note: 'On an AA, + is the end with the bump. On a 9 V, + is the small round snap.' },
      { icon: 'rocket', title: 'Volts are the push', note: 'A bigger number means a stronger push: 1.5 V, 3 V, 9 V.' },
      { icon: 'tools', title: 'Cells stack up', note: 'Put cells end to end, + to −, and their volts add up.' },
    ],
    myth: {
      wrong: 'A battery is full of electricity that pours out into the wires.',
      right: 'The wires are already full of charges. The battery pushes them round, like a pump.',
    },
  },
];

/** The six galaxies the 30 universes fall into, five universes each (docs/universe-plan.html). */
export const GALAXIES = ['Power & Light', 'Build & Measure', 'Control & Motion', 'Energy & Switching', 'Senses', 'Time, Logic & the Brain'];

/** All 30 universes in order, as the star map shows them: the part, the world's name and its colour. Only the ones in
    UNIVERSES above can be entered; the rest are shown locked. */
export const ATLAS: { n: number; part: string; world: string; c: string }[] = ([
  ['Battery', 'Battery Planet', '#f7c948'], ['Wire', 'Wire World', '#e8833a'], ['LED', 'LED Land', '#ff4f8b'], ['Resistor', 'Resistor Rock', '#a77bf3'],
  ['Switch', 'Switch Station', '#2ec4b6'], ['Button', 'Button Bay', '#5ab8f0'], ['Breadboard', 'Breadboard City', '#cfd8e3'], ['Series', 'Series Street', '#ff7a59'],
  ['Parallel', 'Parallel Park', '#4cc38a'], ['Meter', 'Meter Lab', '#b4bccb'], ['Ohm’s law', 'Ohm’s Law Island', '#d9a441'], ['Knob', 'Knob Hill', '#f29e6d'],
  ['RGB', 'RGB Rainbow', '#7ae0ff'], ['Buzzer', 'Buzzer Beach', '#3f8cff'], ['Motor', 'Motor Moon', '#8fa3bf'], ['Solar', 'Solar City', '#ffb627'],
  ['Capacitor', 'Capacitor Cave', '#33a1fd'], ['Diode', 'Diode Desert', '#c4f05a'], ['Relay', 'Relay Ridge', '#b26bff'], ['Transistor', 'Transistor Tower', '#ff6b6b'],
  ['Light', 'Light Sensor Lake', '#8f7dff'], ['Heat', 'Heat Valley', '#ff8a5b'], ['Tilt', 'Tilt Town', '#5fd3a8'], ['Water', 'Water World', '#2bc0e4'],
  ['Digits', 'Digit Dome', '#ff4040'], ['555', 'Timer Town', '#d2a96d'], ['Logic', 'Logic Maze', '#7bd389'], ['Binary', 'Binary Base', '#4dd0e1'],
  ['Code', 'Code Academy', '#ffcf5c'], ['Arduino', 'Arduino HQ', '#00a8a8'],
] as const).map(([part, world, c], i) => ({ n: i + 1, part, world, c }));

/** The galaxy (0 to 5) a universe sits in. */
export const galaxyOf = (n: number) => Math.floor((n - 1) / 5);

/** Every stop in order, the Prologue first: the first playable one not done is "current". */
export const ORDER: string[] = [PROLOGUE.id, ...UNIVERSES.flatMap(u => u.stops.map(s => s.id))];

/** Lessons that can be played today. */
export const LIVE = new Set([PROLOGUE.id, ...UNIVERSES.flatMap(u => u.stops).filter(s => s.live).map(s => s.id)]);

/** The universe a lesson belongs to. */
export const universeOf = (id: string) => UNIVERSES.find(u => u.stops.some(s => s.id === id)) ?? null;
