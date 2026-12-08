/* Universe 1 (Battery Planet), lesson 1: what's inside a battery. It fixes the most common wrong idea about batteries: that a
   battery is a tank of electricity that pours into empty wires. The wire is already full of charges, the battery pushes
   them round like a pump, they all start moving at once, and none get used up (the bulb takes their energy). */
import type { LessonDef } from './types';

export const BATTERY_INSIDE: LessonDef = {
  id: 'battery-inside',
  title: 'What’s inside a battery',
  universe: 1,
  parts: ['battery'],
  ring: 'You lit Battery Planet’s first ring! Three more, and the station gets its power back.',
  steps: [
    {
      kind: 'teach', phase: 'meet', scene: 'cutaway', task: true, mood: 'curious',
      say: 'Welcome to Battery Planet! Every machine here runs on batteries. Tap the battery to open it up and see what’s inside.',
      after: 'Inside are two different chemicals, kept apart by a thin wall. Together they store energy. And every battery has two ends: + and −.',
      afterMood: 'present',
    },
    {
      kind: 'teach', phase: 'meet', scene: 'loop', mood: 'thinking',
      say: 'Here’s a battery in a loop of wire, with a bulb and a switch. The grey dots are charges. The wire is already full of them, before anything happens.',
    },
    {
      kind: 'teach', phase: 'play', scene: 'loop', props: { interactive: true }, task: true, mood: 'curious',
      say: 'Tap the switch to close the loop, and watch the charges.',
      after: 'Did you see? Every charge started moving at the same moment, all the way round, and the bulb lit straight away. The battery pushes them, like a pump.',
      afterMood: 'excited',
    },
    {
      kind: 'teach', phase: 'play', scene: 'loop', props: { closed: true, tracer: true }, task: true, mood: 'thinking',
      say: 'Follow the shiny charge. Does it get used up in the bulb?',
      after: 'It came back! Charges never get used up. They give their energy to the bulb, then the battery pushes them round again.',
      afterMood: 'happy',
    },
    {
      kind: 'do', phase: 'do', scene: 'terminals', mood: 'curious',
      say: 'On an AA, + is the end with the bump. On a 9 V, + is the small round snap. Tap the + end on each battery.',
      hint: 'Find all three + ends',
      after: 'You found every + end. Now you’ll always put batteries in the right way round.',
    },
    {
      kind: 'check', phase: 'check', ask: 'Quick one! Which picture shows what a battery really does?', mood: 'curious',
      pics: ['pump', 'pour', 'shine'],
      options: ['Pushes charges round the loop', 'Fills empty wires with electricity', 'Makes light all by itself'], answer: 0,
      why: 'The wire is already full of charges. The battery pushes them round, like a pump.',
    },
    {
      kind: 'check', phase: 'check', ask: 'You close the switch. Which charges start moving?', mood: 'thinking',
      pics: ['near', 'all', 'atBulb'],
      options: ['Only the ones by the battery', 'All of them, at once', 'Only the ones by the bulb'], answer: 1,
      why: 'The whole loop is full of charges, and they all start moving together.',
    },
    {
      kind: 'check', phase: 'check', ask: 'What happens to the charges after the bulb?', mood: 'curious',
      pics: ['gone', 'back'],
      options: ['They get used up', 'They come back round'], answer: 1,
      why: 'Charges always come back. The bulb takes their energy. A battery goes flat when its chemicals are used up.',
    },
    {
      kind: 'check', phase: 'check', ask: 'Last one: tap the + end of this battery.', mood: 'excited',
      scene: 'cutaway', props: { still: true, plus: 0, minus: 1 }, tapScene: true,
      options: ['The end with the bump', 'The flat end'], answer: 0,
      why: 'The + end of an AA is the one with the little bump.',
    },
  ],
};
