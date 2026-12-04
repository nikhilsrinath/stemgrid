// The parts a learner can use. Each entry says what the part is, which leg is which, the values it comes
// in, and what it is electrically. The 3D side (packages/parts) builds the look from the same ids.
// Built so far: the seven onboarding parts. The full beginner kit (potentiometer, LDR, diode, transistor, …)
// follows the same shape, see docs/superpowers/specs/2026-12-04-electronics-parts-design.md.
import type { ElementSpec, LedColor, Net } from './types.ts';

export type PartId = 'breadboard' | 'jumper' | 'battery9v' | 'resistor' | 'led' | 'button' | 'capacitor';

export interface LegDef {
  id: string;
  label: string;
  polarity?: '+' | '-';
  /** Offset from the first leg, in breadboard pitches [columns, rows]. Absent: a free lead or a bendable leg. */
  grid?: [number, number];
}

export interface PartMeta<V> {
  id: PartId;
  name: string;
  category: 'board' | 'power' | 'passive' | 'output' | 'input' | 'wire';
  legs: LegDef[];
  values: readonly V[];
  defaultValue: V;
  /** The solver elements for one placed part. nets maps each leg id to its net. */
  electrical(id: string, value: V, nets: Record<string, Net>, state?: { closed?: boolean }): ElementSpec[];
}

const DECADE = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
/** E12 resistor values, 10 Ω to 1 MΩ. */
export const E12_VALUES: readonly number[] = [
  ...[1, 10, 100, 1000, 10_000, 100_000].flatMap(m => DECADE.map(d => d * m)),
  1_000_000,
];

const COLOURS = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'] as const;

/** A 4-band resistor's colours: two digits, the multiplier, and gold (5%). */
export function resistorBands(ohms: number): [string, string, string, string] {
  const m = Math.floor(Math.log10(ohms) + 1e-9) - 1;
  const digits = Math.round(ohms / 10 ** m);
  return [COLOURS[Math.floor(digits / 10)], COLOURS[digits % 10], COLOURS[m], 'gold'];
}

export const LED_COLORS: readonly LedColor[] = ['red', 'yellow', 'green', 'blue', 'white'];
export const JUMPER_COLORS = ['red', 'black', 'yellow', 'green', 'blue', 'orange', 'white'] as const;
export type JumperColor = (typeof JUMPER_COLORS)[number];
export const CAPACITOR_VALUES = [10, 100, 470, 1000] as const;   // µF
export type CapacitorValue = (typeof CAPACITOR_VALUES)[number];
/** The voltage printed on each capacitor size. */
export const CAPACITOR_RATING: Record<CapacitorValue, number> = { 10: 16, 100: 16, 470: 16, 1000: 25 };

const breadboard: PartMeta<'half'> = {
  id: 'breadboard', name: 'Breadboard (half size)', category: 'board', legs: [],
  values: ['half'], defaultValue: 'half', electrical: () => [],
};

const jumper: PartMeta<JumperColor> = {
  id: 'jumper', name: 'Jumper wire', category: 'wire',
  legs: [{ id: 'a', label: 'end A' }, { id: 'b', label: 'end B' }],
  values: JUMPER_COLORS, defaultValue: 'red',
  electrical: (id, _v, n) => [{ kind: 'wire', id, a: n.a, b: n.b }],
};

const battery9v: PartMeta<'9V'> = {
  id: 'battery9v', name: '9 V battery', category: 'power',
  legs: [{ id: 'pos', label: 'red lead (+)', polarity: '+' }, { id: 'neg', label: 'black lead (−)', polarity: '-' }],
  values: ['9V'], defaultValue: '9V',
  electrical: (id, _v, n) => [{ kind: 'battery', id, pos: n.pos, neg: n.neg, volts: 9, internalOhms: 1.8 }],
};

const resistor: PartMeta<number> = {
  id: 'resistor', name: 'Resistor', category: 'passive',
  legs: [{ id: 'a', label: 'leg' }, { id: 'b', label: 'leg' }],
  values: E12_VALUES, defaultValue: 470,
  electrical: (id, ohms, n) => [{ kind: 'resistor', id, a: n.a, b: n.b, ohms, ratingW: 0.25 }],
};

const led: PartMeta<LedColor> = {
  id: 'led', name: 'LED (5 mm)', category: 'output',
  legs: [
    { id: 'anode', label: 'anode (+), long leg', polarity: '+', grid: [0, 0] },
    { id: 'cathode', label: 'cathode (−), short leg, flat side', polarity: '-', grid: [1, 0] },
  ],
  values: LED_COLORS, defaultValue: 'red',
  electrical: (id, color, n) => [{ kind: 'led', id, anode: n.anode, cathode: n.cathode, color }],
};

const button: PartMeta<'6x6'> = {
  id: 'button', name: 'Push button', category: 'input',
  legs: [
    { id: '1', label: 'leg 1 (joined to 2)', grid: [0, 0] },
    { id: '2', label: 'leg 2 (joined to 1)', grid: [0, 3] },
    { id: '3', label: 'leg 3 (joined to 4)', grid: [2, 0] },
    { id: '4', label: 'leg 4 (joined to 3)', grid: [2, 3] },
  ],
  values: ['6x6'], defaultValue: '6x6',
  // legs 1–2 and 3–4 are always joined inside; pressing joins the two pairs
  electrical: (id, _v, n, state) => [
    { kind: 'wire', id: `${id}:12`, a: n['1'], b: n['2'] },
    { kind: 'wire', id: `${id}:34`, a: n['3'], b: n['4'] },
    { kind: 'switch', id, a: n['1'], b: n['3'], closed: !!state?.closed },
  ],
};

const capacitor: PartMeta<CapacitorValue> = {
  id: 'capacitor', name: 'Electrolytic capacitor', category: 'passive',
  legs: [
    { id: 'pos', label: 'plus (+), long leg', polarity: '+', grid: [0, 0] },
    { id: 'neg', label: 'minus (−), short leg, stripe side', polarity: '-', grid: [1, 0] },
  ],
  values: CAPACITOR_VALUES, defaultValue: 100,
  electrical: (id, uF, n) => [{ kind: 'capacitor', id, pos: n.pos, neg: n.neg, farads: uF * 1e-6, ratedVolts: CAPACITOR_RATING[uF], polarized: true }],
};

export const CATALOG = { breadboard, jumper, battery9v, resistor, led, button, capacitor } satisfies { [K in PartId]: PartMeta<any> };
