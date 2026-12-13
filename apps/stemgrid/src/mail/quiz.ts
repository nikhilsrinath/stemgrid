/* The 10-second quizzes in Max's emails (weekly recap, the day-7 comeback) and the parents' dinner-table question.
   One per universe for now; each answer is a link to /mail/quiz, which says right or wrong and why. */

export type Quiz = { id: string; universe: number; q: string; answers: string[]; right: number; why: string; parent: string };

export const QUIZZES: Quiz[] = [
  { id: 'battery-push', universe: 1, q: 'What does a battery give a circuit?', answers: ['a push for the charges', 'the charges themselves', 'light'], right: 0,
    why: 'The charges are already in the wire. A battery pushes them round the loop. That push is its volts.',
    parent: 'What does a battery actually do in a circuit?' },
  { id: 'wire-loop', universe: 2, q: 'A bulb stays dark. What is the circuit missing?', answers: ['a closed loop', 'a thicker wire', 'more bulbs'], right: 0,
    why: 'Charges only flow round a complete loop. One gap anywhere and everything stops.',
    parent: 'Why does a circuit have to be a full loop?' },
  { id: 'led-leg', universe: 3, q: 'Which LED leg goes to + ?', answers: ['the long one', 'the short one', 'vibes decide'], right: 0,
    why: 'Long leg to plus. An LED is a one-way door, so the wrong way round it stays dark.',
    parent: 'Why does an LED need a resistor?' },
  { id: 'resistor-job', universe: 4, q: 'What does a resistor do?', answers: ['makes electricity', 'slows the flow down', 'stores light for later'], right: 1,
    why: 'A resistor squeezes the flow, so an LED gets just enough and doesn’t pop.',
    parent: 'How can you tell a resistor’s value just from its stripes?' },
];

export const quizFor = (universe: number) => QUIZZES.find(q => q.universe === universe) ?? QUIZZES[0];
export const quizById = (id: string | undefined) => QUIZZES.find(q => q.id === id);
