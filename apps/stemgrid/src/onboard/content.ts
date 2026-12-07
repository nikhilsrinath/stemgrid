/* Everything the onboarding says and asks. Max speaks every line in the first person; options carry an icon (icons.tsx) so
   they are recognised, not read. */
import type { Age, Answers, Experience, Goal, Heard, PartName, Who } from '@/lib/learner';
import type { IconName } from './icons';
import type { Mood } from './stage';

export type Option<T extends string> = { id: T; icon: IconName; label: string; note?: string };

export const GOALS: Option<Goal>[] = [
  { id: 'robots', icon: 'robot', label: 'Robots' },
  { id: 'lights', icon: 'bulb', label: 'Lights and colours' },
  { id: 'alarms', icon: 'siren', label: 'Alarms and sensors' },
  { id: 'games', icon: 'gamepad', label: 'Games' },
  { id: 'home', icon: 'house', label: 'Gadgets for home' },
  { id: 'exploring', icon: 'compass', label: 'Just exploring' },
];

export const WHO: Option<Who>[] = [
  { id: 'student', icon: 'backpack', label: 'I’m a student' },
  { id: 'parent', icon: 'family', label: 'I’m a parent' },
  { id: 'teacher', icon: 'board', label: 'I’m a teacher' },
  { id: 'hobbyist', icon: 'tools', label: 'I build for fun' },
];

export const AGES: Option<Age>[] = [
  { id: '8-10', icon: 'seedling', label: '8 to 10' },
  { id: '11-13', icon: 'sprout', label: '11 to 13' },
  { id: '14-17', icon: 'tree', label: '14 to 17' },
  { id: '18+', icon: 'cap', label: '18 or older' },
];

export const HEARD: Option<Heard>[] = [
  { id: 'school', icon: 'school', label: 'School' },
  { id: 'friends', icon: 'chat', label: 'Friends or family' },
  { id: 'youtube', icon: 'video', label: 'YouTube' },
  { id: 'instagram', icon: 'camera', label: 'Instagram' },
  { id: 'lab', icon: 'van', label: 'Lab on Wheels' },
  { id: 'search', icon: 'search', label: 'Google search' },
  { id: 'other', icon: 'sparkles', label: 'Somewhere else' },
];

export const EXPERIENCE: Option<Experience>[] = [
  { id: 'new', icon: 'chick', label: 'I’m brand new', note: 'Never built a circuit' },
  { id: 'some', icon: 'battery', label: 'I know a little', note: 'I know what an LED is' },
  { id: 'built', icon: 'chip', label: 'I’ve built circuits', note: 'Breadboards are my friends' },
];

export type ClassChoice = 'school' | 'me';
export const CLASS: Option<ClassChoice>[] = [
  { id: 'school', icon: 'school', label: 'For my school or class', note: 'We’ll set up a call with you' },
  { id: 'me', icon: 'hand', label: 'Just for me, for now', note: 'Try the first lesson' },
];

const GOAL_WORDS: Record<Goal, string> = {
  robots: 'robots', lights: 'light shows', alarms: 'alarms and sensors', games: 'games', home: 'gadgets for home', exploring: 'all kinds of gadgets',
};

export const PROMISES = (a: Answers) => [
  { icon: 'led' as IconName, title: 'Build real circuits', note: 'With real parts, in 3D' },
  { icon: 'resistor' as IconName, title: 'Know how every part works', note: 'LEDs, resistors, buttons, sensors and more' },
  { icon: 'rocket' as IconName, title: `Make your own ${GOAL_WORDS[a.goal ?? 'exploring']}`, note: 'From your first LED to your own inventions' },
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
  /** Max gives a clue about what a part does; the names stay hidden until the learner answers. A wrong pick shows
      that part's name and why it isn't the one (wrong[part]), and the learner tries again. */
  | { kind: 'pick'; id: string; isNew: boolean; part: PartName; ask: string; options: PartName[]; wrong: Partial<Record<PartName, string>> }
  | { kind: 'match'; id: string; ask: string; parts: PartName[] }
  | { kind: 'meaning'; id: string; part: PartName; ask: string; options: string[]; answer: number };

export const LESSON: Exercise[] = [
  { kind: 'pick', id: 'q-battery', isNew: true, part: 'battery', options: ['led', 'battery', 'wire'],
    ask: 'Every circuit needs a push to get electricity moving. Which part gives the power?',
    wrong: { led: 'That’s an LED. It makes light, but only when power reaches it.', wire: 'That’s a wire. It carries electricity, but it can’t make any.' } },
  { kind: 'pick', id: 'q-led', isNew: true, part: 'led', options: ['led', 'battery', 'resistor'],
    ask: 'I want my circuit to glow! Which part turns electricity into light?',
    wrong: { battery: 'That’s the battery. It gives the power, but it doesn’t glow.', resistor: 'That’s a resistor. It slows the current down. No light from this one!' } },
  { kind: 'pick', id: 'q-resistor', isNew: true, part: 'resistor', options: ['wire', 'led', 'resistor'],
    ask: 'Too much current can burn out an LED. Which part slows the current down?',
    wrong: { wire: 'That’s a wire. It lets current rush through, it doesn’t slow it.', led: 'That’s the LED, the very part we need to protect!' } },
  { kind: 'match', id: 'q-match', ask: 'Drag each job to the part that does it!', parts: ['battery', 'led', 'resistor', 'wire'] },
  { kind: 'meaning', id: 'q-meaning', part: 'resistor', ask: 'What does the resistor do?', options: ['Gives power to the circuit', 'Protects the LED from too much current', 'Makes light'], answer: 1 },
];

/** Max's line after each answer: what he says when it's right, and a nudge when it isn't. */
export const PRAISE = ['Nice!', 'Great job!', 'You got it!', 'Correct!', 'Awesome!'];
export const PRAISE_MOODS: Mood[] = ['happy', 'excited', 'love', 'winking', 'laughing'];

/* ---------------------------------------------------------------- the build */
export const BUILD_LINES = {
  intro: 'Let’s build a circuit! It’s a loop: electricity leaves the battery, goes all the way round, and comes back. Drag each part onto its spot.',
  grab: {
    battery: 'The battery gives the power. Its spot is on the left!',
    resistor: 'The resistor protects the LED. Find its spot at the top!',
    led: 'The LED makes the light. Its spot is on the right!',
  },
  near: 'Yes, right there. Let go!',
  drop: 'Bring it onto its dashed spot.',
  wrong: {
    battery: 'Oops! That spot is for the battery. Try another one.',
    resistor: 'Oops! That spot is for the resistor. Try another one.',
    led: 'Oops! That spot is for the LED. Try another one.',
  },
  placed: {
    battery: 'Click! Power’s in.',
    resistor: 'Click! The resistor will keep the LED safe.',
    led: 'Click! The LED is in.',
  },
  next: {
    battery: 'Now the battery.',
    resistor: 'Now the resistor.',
    led: 'Now the LED.',
  },
  ready: 'Every part is in! But the switch is open, so there’s a gap in the loop. Flip the switch to close it!',
  lit: 'It works! You built your first circuit! Electricity flows from the battery, round the loop, through the LED and back again.',
  off: 'Switch open: there’s a gap in the loop, so no electricity flows and the light goes out. Close it again!',
  on: 'Loop closed, light on!',
  ask: 'Want to see why the resistor matters?',
  pop: 'POP! Without the resistor, too much current rushed through the LED and burnt it out. That’s the resistor’s job!',
  fixed: 'Phew! New LED, resistor back in. Always protect your LEDs!',
};
