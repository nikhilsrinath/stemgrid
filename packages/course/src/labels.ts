/* Names for the editor: what each step kind, picture and stop glyph is, in plain words. */
import type { Glyph, PicId, StepKind } from './schema.ts';

export const STEP_LABELS: Record<StepKind, { label: string; about: string }> = {
  teach: { label: 'Teach', about: 'Max explains, over a scene. With a task, the learner does something in the scene first.' },
  do: { label: 'Do', about: 'A task in a scene that counts as an exercise: right first time if there was no wrong move.' },
  check: { label: 'Question', about: 'Pick the right option: words, pictures, a sentence with a gap, or tap the scene.' },
  order: { label: 'Put in order', about: 'Put things in order, from one end of a scale to the other.' },
  sort: { label: 'Sort into bins', about: 'Sort cards into two bins, one card at a time.' },
};

export const PIC_LABELS: Record<PicId, string> = {
  pump: 'Battery pumping charges', pour: 'Battery pouring charges out', shine: 'Bulb shining', near: 'Only the charges by the battery move',
  all: 'All charges move at once', atBulb: 'Only the charges by the bulb move', gone: 'Charges used up', back: 'Charges come back',
  bigD: 'Giant D battery', aaCell: 'AA battery', coinCell: 'Coin cell', nineCell: '9 V battery',
  blown: 'Blown bulb', dim: 'Dim bulb', justRight: 'Bulb just right',
  stack2: 'Two cells stacked', stack3: 'Three cells stacked', stackFlip: 'Stack with a backwards cell',
  shorted: 'Short circuit', bulbLoop: 'Bulb in a loop', openLoop: 'Open loop', flatMeter: 'Meter on a flat battery',
  coin: 'Coin', eraser: 'Eraser', stick: 'Lolly stick', wireCore: 'Wire: copper inside, plastic outside', oneWire: 'One wire to a bulb',
  shortBulb: 'Bare wire across a bulb', redPlus: 'Red on +, black on −', redMinus: 'Black on +, red on −',
  ledPic: 'An LED, glowing', symLed: 'LED symbol (with light arrows)', symDiode: 'Diode symbol (no arrows)', symBulb: 'Bulb symbol (circle with a cross)', oldBulb: 'An old bulb, hot',
  ledOn: 'LED loop, long leg on + (lit)', ledBack: 'LED loop, LED backwards (dark)', mapOn: 'Circuit map: LED arrow with the flow', mapBack: 'Circuit map: LED arrow against the flow',
  popNine: 'Bare LED on 9 V (burnt out)', safeCoin: 'LED on a coin cell (glowing)', safeRes: 'LED and resistor on 9 V (glowing)',
  resPic: 'A resistor', symRes: 'Resistor symbol (zigzag)', glowBright: 'LED on 9 V with 470 Ω (bright)', glowFaint: 'LED on 9 V with 47 kΩ (faint)',
  popTiny: 'LED on 9 V with 10 Ω (burnt out)', dimHuge: 'LED on 9 V with 100 kΩ (barely glowing)',
  band220: 'Resistor: red, red, brown (220 Ω)', band470: 'Resistor: yellow, violet, brown (470 Ω)', band1k: 'Resistor: brown, black, red (1 kΩ)', band10k: 'Resistor: brown, black, orange (10 kΩ)',
};

export const GLYPH_LABELS: Record<Glyph, string> = {
  led: 'LED', button: 'Button', knob: 'Knob', loop: 'Loop', wrench: 'Wrench', sun: 'Sun', buzzer: 'Buzzer', tilt: 'Tilt',
  chip: 'Chip', code: 'Code', wave: 'Wave', motor: 'Motor', battery: 'Battery', gauge: 'Gauge', stack: 'Stack',
  shield: 'Shield', station: 'Station', wire: 'Wire', zap: 'Zap', clip: 'Clip', bridge: 'Bridge',
  resistor: 'Resistor', bands: 'Colour bands', lighthouse: 'Lighthouse',
};
