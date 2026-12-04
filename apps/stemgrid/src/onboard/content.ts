/* Everything the onboarding says and asks. Max speaks every line in the first person; options carry an icon so
   they are recognised, not read. */
import type { Age, Answers, Experience, Goal, Heard, PartName, Who } from '@/lib/learner';
import type { Mood } from './stage';

export type Option<T extends string> = { id: T; icon: string; label: string; note?: string };

export const GOALS: Option<Goal>[] = [
  { id: 'robots', icon: '🤖', label: 'Robots' },
  { id: 'lights', icon: '💡', label: 'Lights and colours' },
  { id: 'alarms', icon: '🚨', label: 'Alarms and sensors' },
  { id: 'games', icon: '🎮', label: 'Games' },
  { id: 'home', icon: '🏠', label: 'Gadgets for home' },
  { id: 'exploring', icon: '🧭', label: 'Just exploring' },
];

export const WHO: Option<Who>[] = [
  { id: 'student', icon: '🎒', label: 'I’m a student' },
  { id: 'parent', icon: '👪', label: 'I’m a parent' },
  { id: 'teacher', icon: '🍎', label: 'I’m a teacher' },
  { id: 'hobbyist', icon: '🛠️', label: 'I build for fun' },
];

export const AGES: Option<Age>[] = [
  { id: '8-10', icon: '🌱', label: '8 to 10' },
  { id: '11-13', icon: '🌿', label: '11 to 13' },
  { id: '14-17', icon: '🌳', label: '14 to 17' },
  { id: '18+', icon: '🎓', label: '18 or older' },
];

export const HEARD: Option<Heard>[] = [
  { id: 'school', icon: '🏫', label: 'School' },
  { id: 'friends', icon: '🧑‍🤝‍🧑', label: 'Friends or family' },
  { id: 'youtube', icon: '▶️', label: 'YouTube' },
  { id: 'instagram', icon: '📸', label: 'Instagram' },
  { id: 'lab', icon: '🚐', label: 'Lab on Wheels' },
  { id: 'search', icon: '🔎', label: 'Google search' },
  { id: 'other', icon: '✨', label: 'Somewhere else' },
];

export const EXPERIENCE: Option<Experience>[] = [
  { id: 'new', icon: '🐣', label: 'I’m brand new', note: 'Never built a circuit' },
  { id: 'some', icon: '🔋', label: 'I know a little', note: 'I know what an LED is' },
  { id: 'built', icon: '⚡', label: 'I’ve built circuits', note: 'Breadboards are my friends' },
];

export type ClassChoice = 'school' | 'me';
export const CLASS: Option<ClassChoice>[] = [
  { id: 'school', icon: '🏫', label: 'For my school or class', note: 'We’ll set up a call with you' },
  { id: 'me', icon: '🙋', label: 'Just for me, for now', note: 'Try the first lesson' },
];

const GOAL_WORDS: Record<Goal, string> = {
  robots: 'robots', lights: 'light shows', alarms: 'alarms and sensors', games: 'games', home: 'gadgets for home', exploring: 'all kinds of gadgets',
};

export const PROMISES = (a: Answers) => [
  { icon: '🔌', title: 'Build real circuits', note: 'With real parts, on a real breadboard, in 3D' },
  { icon: '🧠', title: 'Know how every part works', note: 'LEDs, resistors, buttons, sensors and more' },
  { icon: '🚀', title: `Make your own ${GOAL_WORDS[a.goal ?? 'exploring']}`, note: 'From your first LED to your own inventions' },
];

export const PLAN: Record<Experience, string> = {
  new: 'Since you’re new to electronics, we’ll start with the four parts every circuit needs. Then you’ll build one yourself!',
  some: 'You know a bit already! We’ll warm up with the four basic parts, then you’ll build a real circuit.',
  built: 'A builder! This first one is quick: four parts, then let’s see how fast you light up an LED.',
};

export const AGE_ASK: Partial<Record<Who, string>> = {
  student: 'How old are you?',
  parent: 'How old is your young builder?',
};

/* ---------------------------------------------------------------- the lesson */
export const PARTS: Record<PartName, { name: string; job: string; icon: string }> = {
  battery: { name: 'Battery', job: 'Gives power', icon: '🔋' },
  led: { name: 'LED', job: 'Makes light', icon: '💡' },
  resistor: { name: 'Resistor', job: 'Protects the LED', icon: '〰️' },
  wire: { name: 'Wire', job: 'Connects parts', icon: '➰' },
};

export type Exercise =
  | { kind: 'pick'; id: string; isNew: boolean; part: PartName; ask: string; options: PartName[] }
  | { kind: 'match'; id: string; ask: string; parts: PartName[] }
  | { kind: 'meaning'; id: string; part: PartName; ask: string; options: string[]; answer: number };

export const LESSON: Exercise[] = [
  { kind: 'pick', id: 'q-battery', isNew: true, part: 'battery', ask: 'Which one is the battery?', options: ['led', 'battery', 'wire'] },
  { kind: 'pick', id: 'q-led', isNew: true, part: 'led', ask: 'Which one is the LED?', options: ['led', 'battery', 'resistor'] },
  { kind: 'pick', id: 'q-resistor', isNew: true, part: 'resistor', ask: 'Which one is the resistor?', options: ['wire', 'led', 'resistor'] },
  { kind: 'match', id: 'q-match', ask: 'Match each part to its job', parts: ['battery', 'led', 'resistor', 'wire'] },
  { kind: 'meaning', id: 'q-meaning', part: 'resistor', ask: 'What does the resistor do?', options: ['Gives power to the circuit', 'Protects the LED from too much current', 'Makes light'], answer: 1 },
];

/** Max's line after each answer: what he says when it's right, and a nudge when it isn't. */
export const PRAISE = ['Nice!', 'Great job!', 'You got it!', 'Correct!', 'Awesome!'];
export const PRAISE_MOODS: Mood[] = ['happy', 'excited', 'love', 'winking', 'laughing'];

/* ---------------------------------------------------------------- the build */
export const BUILD_LINES = {
  intro: 'Time to build a real circuit! The battery, a wire and the resistor are already on the board. Drag the LED into the glowing holes.',
  grab: 'That’s it! Bring it to the glowing holes.',
  drop: 'Almost! Drop it right on the glowing holes.',
  placed: 'Perfect! The long leg is +. Now close the loop: tap the two glowing holes to add the black wire.',
  wireStart: 'Now tap the other glowing hole!',
  lit: 'It works! You built a circuit! Electricity flows from the battery, through the resistor and the LED, and back again.',
  ask: 'Want to see why the resistor matters?',
  pop: 'POP! Without the resistor, too much current rushed through the LED and burnt it out. That’s the resistor’s job!',
  fixed: 'Phew! New LED, resistor back in. Always protect your LEDs!',
};
