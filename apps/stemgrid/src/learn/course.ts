/* The course map on /learn: units of lessons, with a parts crate and a unit badge along the way. Only lessons with
   `live: true` can be played (they have a route under /learn/<id> and XP in guest_lesson_xp() on the server);
   everything else shows as locked and "coming soon" until it is built. */
import { FIRST_LESSON } from '@/lib/learner';

export type Glyph = 'led' | 'button' | 'knob' | 'loop' | 'wrench' | 'sun' | 'buzzer' | 'tilt' | 'chip' | 'code' | 'wave' | 'motor';
export type Stop =
  | { kind: 'lesson'; id: string; title: string; note: string; glyph: Glyph; live?: boolean }
  | { kind: 'chest'; id: string; title: string }
  | { kind: 'trophy'; id: string; title: string };

export type Unit = { n: number; title: string; blurb: string; tone: 'red' | 'blue' | 'green'; stops: Stop[] };

export const COURSE: Unit[] = [
  {
    n: 1, title: 'Your first circuits', blurb: 'Light up an LED and take control of it', tone: 'red',
    stops: [
      { kind: 'lesson', id: FIRST_LESSON, title: 'Your first circuit', note: 'Battery, resistor, LED and wire', glyph: 'led', live: true },
      { kind: 'lesson', id: 'push-button', title: 'Push the button', note: 'Make your LED light only when you press', glyph: 'button' },
      { kind: 'chest', id: 'u1-crate', title: 'Parts crate' },
      { kind: 'lesson', id: 'brighter-dimmer', title: 'Brighter and dimmer', note: 'What different resistors do', glyph: 'knob' },
      { kind: 'lesson', id: 'two-leds', title: 'Two LEDs at once', note: 'Series and parallel, side by side', glyph: 'loop' },
      { kind: 'lesson', id: 'fix-it', title: 'Fix the broken circuit', note: 'Find what stops the current', glyph: 'wrench' },
      { kind: 'trophy', id: 'u1-badge', title: 'Unit 1 badge' },
    ],
  },
  {
    n: 2, title: 'Switches and sensors', blurb: 'Circuits that notice the world around them', tone: 'blue',
    stops: [
      { kind: 'lesson', id: 'night-light', title: 'A night light', note: 'An LED that turns on in the dark', glyph: 'sun' },
      { kind: 'lesson', id: 'doorbell', title: 'Ding dong!', note: 'Wire up a buzzer doorbell', glyph: 'buzzer' },
      { kind: 'chest', id: 'u2-crate', title: 'Parts crate' },
      { kind: 'lesson', id: 'tilt-alarm', title: 'Tilt alarm', note: 'Catch anyone moving your things', glyph: 'tilt' },
      { kind: 'trophy', id: 'u2-badge', title: 'Unit 2 badge' },
    ],
  },
  {
    n: 3, title: 'Meet the microcontroller', blurb: 'Give your circuits a brain with an Arduino', tone: 'green',
    stops: [
      { kind: 'lesson', id: 'hello-arduino', title: 'Hello, Arduino', note: 'What a microcontroller does', glyph: 'chip' },
      { kind: 'lesson', id: 'blink', title: 'Blink by code', note: 'Your first program turns an LED on and off', glyph: 'code' },
      { kind: 'chest', id: 'u3-crate', title: 'Parts crate' },
      { kind: 'lesson', id: 'read-knob', title: 'Read a knob', note: 'Turn a dial, watch the number change', glyph: 'wave' },
      { kind: 'lesson', id: 'servo', title: 'Make it move', note: 'Point a servo wherever you like', glyph: 'motor' },
      { kind: 'trophy', id: 'u3-badge', title: 'Unit 3 badge' },
    ],
  },
];

/** Lessons that can be played today. */
export const LIVE = new Set(COURSE.flatMap(u => u.stops).filter(s => s.kind === 'lesson' && s.live).map(s => s.id));

/** How far each stop sits from the centre line: the path snakes left and right. */
const SWAY = [0, 46, 72, 46, 0, -46, -72, -46];
export const sway = (i: number) => SWAY[i % SWAY.length];
