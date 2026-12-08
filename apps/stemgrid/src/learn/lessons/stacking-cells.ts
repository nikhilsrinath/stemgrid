/* Universe 1 (Battery Planet), lesson 3: stacking batteries. Cells joined end to end, + to −, add up their pushes:
   two 1.5 V cells make 3 V, three make 4.5 V. A cell put in backwards pushes the other way and cancels one out, which
   is why battery boxes show which way round each cell goes. And a 9 V battery is just six 1.5 V cells stacked inside
   one case. */
import type { LessonDef } from './types';

export const STACKING_CELLS: LessonDef = {
  id: 'stacking-cells',
  title: 'Stacking batteries',
  universe: 1,
  parts: ['battery'],
  ring: 'Three rings lit! You can build any push you need now. One more ring, and then the big project.',
  steps: [
    {
      kind: 'teach', phase: 'meet', scene: 'stack', props: { mode: 'add' }, task: true, mood: 'curious',
      say: 'One cell gives 1.5 V of push. What if we join cells end to end, + to −? Add cells and watch the meter.',
      hint: 'Add three cells',
      after: 'The pushes add up! 1.5 + 1.5 + 1.5 = 4.5 V. Every cell pushes the charges along, one after another.',
      afterMood: 'excited',
    },
    {
      kind: 'teach', phase: 'play', scene: 'stack', props: { mode: 'flip', start: '010' }, task: true, mood: 'surprised',
      say: 'Uh oh, only 1.5 V! One cell is in backwards, pushing the wrong way. Tap it to turn it round.',
      hint: 'Turn the backwards cell round',
      after: 'All pushing the same way: 4.5 V! A backwards cell cancels out a good one. That’s why battery boxes show which way each cell goes.',
      afterMood: 'cool',
    },
    {
      kind: 'teach', phase: 'play', scene: 'nineInside', task: true, mood: 'thinking',
      say: 'Here’s a secret about the 9 V battery. Tap it to look inside!',
      hint: 'Open the 9 V battery',
      after: 'Six little 1.5 V cells, stacked + to −! 6 × 1.5 = 9 V. A 9 V battery is a ready-made stack.',
      afterMood: 'present',
    },
    {
      kind: 'do', phase: 'do', scene: 'stack', props: { mode: 'build', target: 'robot', start: '01', slots: 4 }, mood: 'curious',
      say: 'This robot needs exactly 4.5 V. Build the right stack, then switch it on!',
      hint: 'Power the robot',
      after: 'The robot is dancing! Three cells, all the same way round, make 4.5 V.',
    },
    {
      kind: 'check', phase: 'check', ask: 'Fill the gap!', mood: 'curious', art: 'stack2',
      blank: 'Two 1.5 V cells, joined + to −, push with ___.',
      options: ['3 V', '1.5 V', '0 V'], answer: 0,
      why: 'Joined + to −, their pushes add up: 1.5 + 1.5 = 3 V.',
    },
    {
      kind: 'check', phase: 'check', ask: 'Which stack makes 4.5 V?', mood: 'thinking',
      pics: ['stack2', 'stackFlip', 'stack3'],
      options: ['Two cells', 'Three cells, one backwards', 'Three cells'], answer: 2,
      why: 'Three cells all the same way: 1.5 + 1.5 + 1.5 = 4.5 V. A backwards one would cancel a good one out.',
    },
    {
      kind: 'check', phase: 'check', ask: 'The meter says 1.5 V. Tap the backwards cell!', mood: 'curious',
      scene: 'stack', props: { mode: 'quiz', start: '100' }, tapScene: true,
      options: ['The first cell', 'The middle cell', 'The last cell'], answer: 0,
      why: 'Its bump, the + end, points the wrong way, so its push cancels one good cell: −1.5 + 1.5 + 1.5 = 1.5 V.',
    },
    {
      kind: 'check', phase: 'check', ask: 'Last one! How many 1.5 V cells are stacked inside a 9 V battery?', mood: 'excited',
      options: ['3', '6', '9'], answer: 1,
      why: 'Six cells: 6 × 1.5 V = 9 V.',
    },
  ],
};
