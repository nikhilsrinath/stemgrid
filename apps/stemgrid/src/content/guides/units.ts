/**
 * The units of /guides, in teaching order (from docs/guides/topics-plan.md). `lessons` is how many lessons the unit has in
 * all, published or not: a lesson's `unitTotal` must match it. `app` is the universe in the StemGrid app that teaches the
 * same part, where there is one.
 */
import type { UnitId } from './types.ts';

/** A unit's colours for its live activities: its app universe's theme (packages/course/content), else StemGrid orange. */
export type Tone = { c: string; dk: string; c2: string; ink: string };
export const STEMGRID_TONE: Tone = { c: '#ff8303', dk: '#d96500', c2: '#ffb300', ink: '#2b1405' };

export type Unit = { id: UnitId; name: string; blurb: string; lessons: number; app?: { name: string; universe: number }; tone?: Tone };

export const units: Unit[] = [
  { id: 'electricity-basics', name: 'Electricity basics', blurb: 'Current, voltage, resistance and Ohm\'s law, the push and the flow.', lessons: 7, app: { name: 'Battery Planet', universe: 1 } },
  { id: 'circuits', name: 'Circuits', blurb: 'Loops, switches, short circuits, breadboards and the multimeter.', lessons: 8, app: { name: 'Wire World', universe: 2 }, tone: { c: '#e8833a', dk: '#bb5b16', c2: '#f3462f', ink: '#201004' } },
  { id: 'resistors', name: 'Resistors', blurb: 'What resistors do, the colour code and picking one for an LED.', lessons: 8, app: { name: 'Resistor Rock', universe: 4 }, tone: { c: '#a77bf3', dk: '#681dea', c2: '#7d74fa', ink: '#0e0321' } },
  { id: 'leds', name: 'LEDs', blurb: 'How LEDs work, which leg is plus, colours and RGB.', lessons: 8, app: { name: 'LED Land', universe: 3 }, tone: { c: '#ff4f8b', dk: '#c2185b', c2: '#8b5cff', ink: '#2a0414' } },
  { id: 'switches-and-buttons', name: 'Switches and buttons', blurb: 'Switch types, push buttons and pull-up resistors.', lessons: 6 },
  { id: 'batteries-and-power', name: 'Batteries and power', blurb: 'Cells, batteries, series and parallel packs, and safe power.', lessons: 7 },
  { id: 'capacitors', name: 'Capacitors', blurb: 'How capacitors store charge, their codes and timing.', lessons: 6 },
  { id: 'diodes', name: 'Diodes', blurb: 'One-way doors for current: bias, rectifiers and Zener diodes.', lessons: 6 },
  { id: 'transistors', name: 'Transistors', blurb: 'Transistors as switches and amplifiers, NPN and PNP.', lessons: 8 },
  { id: 'sensors', name: 'Sensors', blurb: 'Light, distance, heat, motion and moisture sensors.', lessons: 10 },
  { id: 'motors-and-servos', name: 'Motors and servos', blurb: 'DC motors, servos, steppers and motor drivers.', lessons: 7 },
  { id: 'buzzers-and-sound', name: 'Buzzers and sound', blurb: 'Active and passive buzzers, tones and the 555 timer.', lessons: 5 },
  { id: 'microcontrollers', name: 'Microcontrollers', blurb: 'Arduino, ESP32, pins, PWM and logic levels.', lessons: 8 },
  { id: 'coding-for-electronics', name: 'Coding for electronics', blurb: 'Blocks and MicroPython on the Quark Kit.', lessons: 8 },
  { id: 'projects-class-6-to-8', name: 'Projects for class 6 to 8', blurb: 'First projects with batteries, LEDs and switches.', lessons: 6 },
  { id: 'projects-class-9-and-10', name: 'Projects for class 9 and 10', blurb: 'Sensor and exhibition projects.', lessons: 6 },
  { id: 'projects-class-11-and-12', name: 'Projects for class 11 and 12', blurb: 'Investigatory and IoT projects.', lessons: 6 },
  { id: 'science-fair-and-atl', name: 'Science fair and ATL', blurb: 'Science fair ideas and Atal Tinkering Lab projects.', lessons: 6 },
  { id: 'safety', name: 'Safety', blurb: 'Safe voltages, soldering and the before-power-on checklist.', lessons: 5 },
];

export function getUnit(id: UnitId): Unit {
  const u = units.find((x) => x.id === id);
  if (!u) throw new Error(`Unknown unit "${id}"`);
  return u;
}
