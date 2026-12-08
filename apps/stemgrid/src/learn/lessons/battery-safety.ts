/* Universe 1 (Battery Planet), lesson 4: flat, dead and dangerous. A battery goes flat because its chemicals get used
   up and its push fades; the charges are never used up (that's the big wrong idea this fixes). A short circuit, a wire
   straight from + to −, lets a huge current race round with nothing to slow it: the wire and battery get hot, which is
   dangerous, and it drains the battery fast. A short beside a bulb steals its current. Then the safety rules. */
import type { LessonDef } from './types';

export const BATTERY_SAFETY: LessonDef = {
  id: 'battery-safety',
  title: 'Flat, dead and dangerous',
  universe: 1,
  parts: ['battery'],
  ring: 'All four rings lit! Battery Planet is glowing. Only the big project is left: let’s power the station!',
  steps: [
    {
      kind: 'teach', phase: 'meet', scene: 'drain', task: true, mood: 'thinking',
      say: 'Why do batteries go flat? Let’s fast-forward this torch through 40 hours and watch inside the battery.',
      hint: 'Fast-forward the torch',
      after: 'The chemicals got used up, so the push faded away. But look: all 26 charges are still in the loop! Charges never get used up.',
      afterMood: 'present',
    },
    {
      kind: 'teach', phase: 'play', scene: 'short', task: true, mood: 'surprised',
      say: 'Now a danger. What if a bare wire joins + straight to −, with no bulb at all? Try it, then break the loop quick!',
      hint: 'Touch + to −, then break the loop',
      after: 'That’s a short circuit! With nothing to slow them, the charges race round, and the wire and battery get hot. It can burn, so never do it.',
      afterMood: 'surprised',
    },
    {
      kind: 'do', phase: 'do', scene: 'shortFind', mood: 'curious',
      say: 'This bulb won’t light. A sneaky wire is making a short circuit. Find it and tap it to take it out!',
      hint: 'Remove the short-circuit wire',
      after: 'Found it! The charges were taking the easy way and skipping the bulb. Now they go through it, and it shines.',
    },
    {
      kind: 'check', phase: 'check', ask: 'Fill the gap!', mood: 'curious', art: 'flatMeter',
      blank: 'A battery goes flat when its ___ are used up.',
      options: ['chemicals', 'charges', 'wires'], answer: 0,
      why: 'The chemicals make the push. The charges are never used up: they just go round and round.',
    },
    {
      kind: 'check', phase: 'check', ask: 'Which one is a short circuit?', mood: 'thinking',
      pics: ['bulbLoop', 'shorted', 'openLoop'],
      options: ['A bulb in the loop', 'A wire from + to −', 'A loop with a gap'], answer: 1,
      why: 'A wire straight from + to − skips the bulb. The charges race round and it gets hot.',
    },
    {
      kind: 'check', phase: 'check', ask: 'A torch’s battery has gone flat. What’s still all there in its loop?', mood: 'curious',
      options: ['The charges', 'The push', 'The chemicals'], answer: 0,
      why: 'Every charge is still there. What ran out was the chemicals, and with them the push.',
    },
    {
      kind: 'sort', phase: 'check', ask: 'Last one! Safe, or not safe? Sort each card.', mood: 'excited',
      bins: ['Safe', 'Not safe'],
      items: [
        { label: 'Recycle old batteries', bin: 0 },
        { label: 'Put a coin cell in your mouth', bin: 1 },
        { label: 'Join + straight to − with a wire', bin: 1 },
        { label: 'Take batteries out of toys you don’t use', bin: 0 },
        { label: 'Mix old and new batteries', bin: 1 },
        { label: 'Keep batteries cool and dry', bin: 0 },
      ],
      why: 'Never short a battery, never swallow one (coin cells are very dangerous), and don’t mix old with new. Store them cool and dry, and recycle them.',
    },
  ],
};
