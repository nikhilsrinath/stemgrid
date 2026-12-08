/* Universe 1 (Battery Planet), lesson 2: volts are the push. The number on a battery, in volts, is how hard it pushes
   the charges: on the same bulb more volts send the charges round faster, carrying more energy, and the bulb shines
   brighter, until too much push burns it out. It fixes the wrong idea that a bigger battery pushes harder: a giant D
   and a tiny AAA are both 1.5 V (the D just lasts longer), and a small coin cell pushes twice as hard as either. */
import type { LessonDef } from './types';

export const VOLTS_PUSH: LessonDef = {
  id: 'volts-push',
  title: 'Volts are the push',
  universe: 1,
  parts: ['battery'],
  ring: 'Two rings lit! The station’s gauges are waking up. Two more, and it’s fully powered.',
  steps: [
    {
      kind: 'teach', phase: 'meet', scene: 'volts', props: { set: 'trio' }, task: true, mood: 'curious',
      say: 'Every battery has a number on it, with a V. Tap each battery to test its push on the meter.',
      hint: 'Test all three batteries',
      after: 'V is for volts. Volts are the push! The bigger the number, the harder the battery pushes the charges.',
      afterMood: 'present',
    },
    {
      kind: 'teach', phase: 'play', scene: 'pushLab', task: true, mood: 'thinking',
      say: 'Here’s our loop again, with a 3 V bulb. Snap in each battery and watch the charges.',
      hint: 'Try both batteries',
      after: 'More volts, more push! The charges race round faster and carry more energy, so the bulb shines brighter.',
      afterMood: 'excited',
    },
    {
      kind: 'teach', phase: 'play', scene: 'pushLab', props: { nine: true }, task: true, mood: 'curious',
      say: 'This bulb is made for 3 V. What happens if we push with 9 V? Try it!',
      hint: 'Snap in the 9 V',
      after: 'Pop! Too much push burnt out the bulb, and every charge stopped. Each part needs the right volts: not too few, not too many.',
      afterMood: 'surprised',
    },
    {
      kind: 'teach', phase: 'play', scene: 'volts', props: { set: 'sizes' }, task: true, mood: 'thinking',
      say: 'Big battery, big push? Test the giant D battery and the tiny AAA.',
      hint: 'Test both batteries',
      after: 'Same push, 1.5 V! A big battery has more chemicals inside, so it lasts longer. Only the volts tell you the push.',
      afterMood: 'cool',
    },
    {
      kind: 'do', phase: 'do', scene: 'machines', mood: 'curious',
      say: 'The station’s machines need power! Each one shows the volts it needs. Drag the right battery to each machine.',
      hint: 'Power all three machines',
      after: 'Every machine is running! You matched the volts perfectly.',
    },
    {
      kind: 'check', phase: 'check', ask: 'Fill the gap!', mood: 'curious', art: 'pump',
      blank: 'Volts tell you how hard a battery ___ the charges.',
      options: ['pushes', 'fills', 'paints'], answer: 0,
      why: 'Volts are the push. The wire is already full of charges, and the battery pushes them round.',
    },
    {
      kind: 'check', phase: 'check', ask: 'Which battery pushes the hardest?', mood: 'thinking',
      pics: ['bigD', 'aaCell', 'nineCell'],
      options: ['Giant D, 1.5 V', 'AA, 1.5 V', 'Small 9 V'], answer: 2,
      why: 'Read the volts, not the size. 9 V is the biggest push of the three.',
    },
    {
      kind: 'check', phase: 'check', ask: 'A 3 V bulb meets a 9 V battery. What happens?', mood: 'curious',
      pics: ['blown', 'dim', 'justRight'],
      options: ['It burns out', 'It glows dimmer', 'It works just right'], answer: 0,
      why: '9 V is three times the push this bulb is made for, so it burns out.',
    },
    {
      kind: 'order', phase: 'check', ask: 'Last one! Put them in order, weakest push first.', mood: 'excited',
      items: [{ label: '1.5 V', pic: 'aaCell' }, { label: '3 V', pic: 'coinCell' }, { label: '9 V', pic: 'nineCell' }],
      show: [1, 2, 0], low: 'Weakest push', high: 'Strongest push',
      why: '1.5 V, then 3 V, then 9 V. A bigger number means a harder push.',
    },
  ],
};
