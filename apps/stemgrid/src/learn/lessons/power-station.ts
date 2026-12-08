/* Universe 1 (Battery Planet), the ending project: power the station. Everything from the universe in one job: each of
   three machines needs its own push (3 V, 4.5 V, 9 V), and the learner builds it from 1.5 V cells, + to −, turning
   round any that are backwards; for the 9 V beacon, six cells or a 9 V battery both work. Then the main lever, and the
   universe is complete: Max's send-off show (Player's Finale). */
import type { LessonDef } from './types';

export const POWER_STATION: LessonDef = {
  id: 'power-station',
  title: 'Power the Station',
  universe: 1,
  parts: ['battery'],
  project: true,
  ring: 'You powered the whole station! Battery Planet is complete. You know where the push comes from now. Next stop: Wire World!',
  steps: [
    {
      kind: 'teach', phase: 'meet', scene: 'station', mood: 'excited',
      say: 'Final project! The station has three machines, and each one needs its own push. Let’s build the right battery for each.',
    },
    {
      kind: 'do', phase: 'do', scene: 'stack', props: { mode: 'build', target: 'lamp', start: '0', slots: 4, live: true }, mood: 'curious',
      say: 'The lamp tower needs 3 V. Build the battery and get its gauge into the green!',
      hint: 'Power the lamp tower',
      after: 'The lamp tower is shining! Two cells, + to −, make 3 V.',
    },
    {
      kind: 'do', phase: 'do', scene: 'stack', props: { mode: 'build', target: 'dish', start: '0100', slots: 4, live: true }, mood: 'thinking',
      say: 'The radio dish needs 4.5 V. Careful: someone packed these cells in a hurry!',
      hint: 'Power the radio dish',
      after: 'The dish is sending! Three cells, all the same way round, make 4.5 V.',
    },
    {
      kind: 'do', phase: 'do', scene: 'stack', props: { mode: 'build', target: 'beacon', slots: 6, nine: true, live: true }, mood: 'curious',
      say: 'The beacon needs a big 9 V push. You could stack cells, or use a 9 V battery. Your choice!',
      hint: 'Power the beacon',
      after: 'Beacon ready! Six cells or one 9 V battery: both push with 9 V.',
    },
    {
      kind: 'check', phase: 'check', ask: 'The lamp tower needs 3 V. Which stack powers it?', mood: 'thinking',
      pics: ['stack2', 'stack3', 'stackFlip'],
      options: ['Two cells', 'Three cells', 'Three cells, one backwards'], answer: 0,
      why: 'Two cells make 3 V. Three would push too hard, and the backwards one leaves just 1.5 V.',
    },
    {
      kind: 'check', phase: 'check', ask: 'Fill the gap!', mood: 'curious', art: 'stack3',
      blank: 'Cells joined + to − ___ their pushes.',
      options: ['add up', 'cancel out', 'use up'], answer: 0,
      why: 'End to end, + to −, every cell adds its push. Only a backwards cell cancels one out.',
    },
    {
      kind: 'teach', phase: 'check', scene: 'station', props: { finale: true }, task: true, mood: 'excited',
      say: 'Every machine has its battery. Time for the big moment: pull the main power lever!',
      hint: 'Pull the lever',
      after: 'The whole station is running! You did it!',
      afterMood: 'celebrating',
    },
  ],
};
