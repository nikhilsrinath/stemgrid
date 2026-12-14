import type { Guide } from './types.ts';

const guide: Guide = {
  slug: 'what-is-a-resistor',
  navLabel: 'What is a resistor?',
  blurb: 'What a resistor does, Ohm\'s law, the colour code and how to pick one for an LED.',
  title: 'What is a Resistor? Learn it in 4 minutes with Max',
  description:
    'A resistor limits how much current flows in a circuit. Learn how it works, Ohm\'s law, the colour code and how to pick one for an LED, with live circuits.',
  keywords: ['what is a resistor', 'resistor', 'resistor colour code', 'ohms law', 'resistor for led', 'unit of resistance'],
  h1: 'What is a resistor?',
  answer:
    'A resistor is a small part that **holds back how much electric current flows** in a circuit. Its resistance is measured in ohms (Ω): the more ohms, the less current. It protects parts such as LEDs from too much current.',
  label: 'Lesson · Resistors',
  datePublished: '2026-12-10',
  dateModified: '2026-12-14',
  readMinutes: 4,
  unit: 'resistors',
  lessonNumber: 1,
  unitTotal: 8,
  gradeBand: 'Classes 6 to 10 and beginners',
  ncertRef: 'NCERT Class 10 Science, Ch. 11 Electricity',
  facts: [
    { label: 'Unit', value: 'Ohm (Ω)' },
    { label: 'Main job', value: 'Limit current' },
    { label: 'Polarity', value: 'None' },
    { label: 'Found in', value: 'Almost everything' },
  ],
  hook: {
    puzzle: 'Hi, I\'m Max! Let\'s stop an LED going **POP**.',
    wins: [
      'What a resistor does, in one picture',
      'Ohm\'s law: V = I × R',
      'How to read the colour stripes',
      'Which resistor an LED needs',
    ],
  },
  quiz: [
    {
      question: 'What does a resistor do in a circuit?',
      options: [
        { text: 'It holds back the current', correct: true },
        { text: 'It stores charge for later' },
        { text: 'It lets current flow one way only' },
      ],
      explain: 'A resistor resists the flow: the more ohms it has, the less current gets through. Storing charge is a capacitor\'s job, and one-way flow is a diode\'s.',
    },
    {
      question: 'A red LED on a 9 V battery. Which resistor keeps it bright and safe?',
      options: [{ text: '10 Ω' }, { text: '470 Ω', correct: true }, { text: '100 kΩ' }],
      explain: '(9 V − 2 V) ÷ 470 Ω is about 15 mA: bright and safe. 10 Ω lets far too much through and the LED pops; 100 kΩ lets so little through that it hardly glows.',
    },
    {
      question: 'A resistor\'s stripes are red, red, brown. What is its value?',
      options: [{ text: '22 Ω' }, { text: '220 Ω', correct: true }, { text: '2,200 Ω' }],
      explain: 'Red is 2 and red is 2, so the digits are 22. The third stripe, brown, is 1: add one zero. That makes 220 Ω.',
    },
  ],
  sections: [
    {
      id: 'meet',
      stop: 'Stop 1 · Watch',
      title: 'What does a resistor do?',
      navLabel: 'What a resistor does',
      bigIdea: 'A resistor **holds current back**. More ohms, less flow.',
      blocks: [
        {
          type: 'p',
          text: 'Think of electricity as water in a pipe. The battery is the pump, the wires are pipes, and the **current** is how much water flows. A resistor is a narrow bit of pipe: it makes it harder to get through, so less flows.',
        },
        {
          type: 'tryCircuit',
          kind: 'Watch',
          title: 'Meet the resistor',
          preset: 'resistorHero',
          beats: [
            'Meet the resistor! Resist means hold back. It holds back the flow of charges.',
            'Without one, a 9 V battery pushes the charges round in a rushing flood.',
            'A resistor is like a narrow squeeze in a pipe. The charges squish through, so the whole flow slows down.',
            'How much a resistor holds back is measured in ohms. This sign means ohms: Ω.',
            'Some hold back a little, some a lot, but they look alike. Their stripes tell you the ohms!',
          ],
          text: 'Without a resistor, a 9 V battery pushes the charges round the loop in a rushing flood. A resistor is a narrow squeeze: the charges squish through it and the whole flow slows down. How much it holds back is measured in ohms (Ω), and resistors that look alike can hold back very different amounts, so their coloured stripes give the value.',
        },
        {
          type: 'p',
          text: 'That\'s all a resistor does: it **resists** the flow of current. The bigger its resistance, the less current gets through. Inside, most resistors are a thin layer of carbon or metal film. Charges bump into the material as they push through, and a little energy turns into heat. That\'s why resistors get warm.',
        },
        {
          type: 'p',
          text: 'You\'ll find resistors in almost every electronic device, from a phone charger to a TV remote. They\'re usually small tan or blue cylinders with coloured stripes and a wire leg at each end.',
        },
        { type: 'maxTip', text: 'A resistor has no plus or minus side. Put it in either way round and it works exactly the same.' },
        { type: 'h3', id: 'why', text: 'Why do circuits need resistors?' },
        {
          type: 'p',
          text: 'Some parts would grab far too much current if nothing stopped them. The classic example is an **LED**: it can\'t limit its own current, so straight onto a battery it overheats and burns out in a flash. Resistors have other jobs too:',
        },
        {
          type: 'list',
          items: [
            '**Protect parts:** they keep LEDs and chips at a safe current.',
            '**Split voltage:** two in a row turn 5 V into a smaller voltage a sensor can read.',
            '**Set timing:** with a capacitor, they decide how fast a light blinks.',
          ],
        },
      ],
    },
    {
      id: 'play',
      stop: 'Stop 2 · Play',
      title: 'The holder-back lab',
      intro: 'Your turn. Here\'s a 9 V battery, a red LED and four resistors to try. Put each one in the loop and watch the LED, the flow meter and the chart.',
      blocks: [
        {
          type: 'tryCircuit',
          kind: 'Lab',
          title: 'Try all four resistors',
          preset: 'dimLab',
          text: 'With a 9 V battery and a red LED, the current is (9 V minus 2 V) divided by the resistance. 470 Ω gives about 15 mA: bright and safe. 1 kΩ gives 7 mA, dimmer. 10 kΩ gives 0.7 mA, a faint glow. 100 kΩ gives 0.07 mA, barely glowing. The more ohms, the dimmer the light.',
        },
        { type: 'h3', id: 'ohm', text: 'Ohm\'s law: push, flow and holder-back' },
        {
          type: 'p',
          text: 'Ohm\'s law is the one formula you\'ll use all the time with resistors. Voltage is the **push**, current is the **flow** and resistance is the **holder-back**:',
        },
        { type: 'formula', formula: 'V = I × R', legend: 'Voltage (volts) = Current (amps) × Resistance (ohms)' },
        {
          type: 'p',
          text: 'Rearrange it to find what you need: **I = V ÷ R** for current, or **R = V ÷ I** for resistance. A 9 V battery across a 450 Ω resistor gives 9 ÷ 450 = 0.02 A, which is 20 mA. In the lab, the LED uses about 2 V of the push, so the resistor gets the other 7 V: that\'s the **7 V ÷ R** behind every reading.',
        },
        {
          type: 'table',
          head: ['Quantity', 'Symbol', 'Unit'],
          rows: [
            ['Voltage (push)', 'V', 'volt (V)'],
            ['Current (flow)', 'I', 'ampere (A); 1 mA = 0.001 A'],
            ['Resistance (holder-back)', 'R', 'ohm (Ω); 1 kΩ = 1,000 Ω; 1 MΩ = 1,000,000 Ω'],
          ],
        },
        { type: 'h3', id: 'symbol', text: 'The resistor symbol' },
        {
          type: 'p',
          text: 'In circuit diagrams a resistor is a **zig-zag line** (US style) or a **plain rectangle** (IEC style, used in Indian textbooks). Both mean the same thing. The value is written next to it, such as 220 Ω or 10k.',
        },
        {
          type: 'tryCircuit',
          kind: 'Watch',
          title: 'The two symbols',
          preset: 'resistorSymbol',
          beats: [
            'On circuit maps, the resistor has a symbol. Actually, it has two!',
            'In some countries it\'s a zigzag, like the bumpy path the charges squeeze along.',
            'In others it\'s a plain box. Both mean the same thing: a resistor.',
            'See? No arrow and no plus or minus. Charges can go through it either way.',
          ],
          text: 'A resistor is drawn as a zig-zag line in some countries and as a plain box in others, including in Indian textbooks. Both mean a resistor. Neither symbol has an arrow or a plus or minus, because charges can flow through a resistor either way.',
        },
        { type: 'h3', id: 'types-of-resistors', text: 'Types of resistors' },
        { type: 'p', text: 'Most resistors are **fixed**. A few change their resistance on purpose:' },
        {
          type: 'list',
          items: [
            '**Potentiometer:** turn a knob to change it. Volume knobs and dimmers.',
            '**LDR (light-dependent resistor):** less resistance in bright light. Automatic street lights.',
            '**Thermistor:** its resistance changes with heat. Thermometers and fire alarms.',
          ],
        },
      ],
    },
    {
      id: 'colour',
      stop: 'Stop 3 · Read the rings',
      title: 'The resistor colour code',
      navLabel: 'Colour code',
      blocks: [
        {
          type: 'p',
          text: 'Most resistors are too tiny to print numbers on, so they wear coloured rings. On a 4-band resistor, the **first two bands are digits**, the **third says how many zeros** to add, and the fourth (usually gold) is the tolerance. Hold it with the gold band on the right and read from the left.',
        },
        {
          type: 'colourCode',
          mode: 'build',
          title: 'Make these three resistors',
          text: '220 Ω is red, red, brown. 1 kΩ is brown, black, red. 47 kΩ is yellow, violet, orange. A gold fourth band means within 5% of that value.',
        },
        {
          type: 'table',
          head: ['Colour', 'Digit', 'Zeros to add'],
          rows: [
            ['Black', '0', 'none (×1)'],
            ['Brown', '1', '0 (×10)'],
            ['Red', '2', '00 (×100)'],
            ['Orange', '3', '000 (×1k)'],
            ['Yellow', '4', '0000 (×10k)'],
            ['Green', '5', '×100k'],
            ['Blue', '6', '×1M'],
            ['Violet', '7', '×10M'],
            ['Grey', '8', 'none'],
            ['White', '9', 'none'],
          ],
        },
        {
          type: 'maxTip',
          title: 'Memory trick',
          text: '"**B**ad **B**eetroots **R**ot **O**ur **Y**oung **G**reen **B**eans **V**ery **G**reatly, **W**ow!" gives Black, Brown, Red, Orange, Yellow, Green, Blue, Violet, Grey, White: 0 to 9.',
        },
        { type: 'inApp', text: 'In **Resistor Rock**, the rings come back as a speed run that gets a little faster every day.' },
      ],
    },
    {
      id: 'led',
      title: 'How to choose a resistor for an LED',
      navLabel: 'Resistor for an LED',
      blocks: [
        { type: 'formula', formula: 'R = (V supply − V LED) ÷ I', legend: 'I is the LED\'s current in amps, usually 0.015 to 0.02 A' },
        {
          type: 'p',
          text: '**Example:** 5 V and a red LED (about 2 V) at 20 mA gives R = (5 − 2) ÷ 0.02 = **150 Ω**. Not in your box? Go one step **higher**, never lower.',
        },
        {
          type: 'table',
          head: ['Supply', 'Red LED (~2 V)', 'Blue/white LED (~3 V)'],
          rows: [
            ['3.3 V', '68 to 100 Ω', '22 to 47 Ω'],
            ['5 V', '150 to 220 Ω', '100 to 150 Ω'],
            ['9 V', '390 to 470 Ω', '330 to 390 Ω'],
          ],
        },
        { type: 'p', text: 'It doesn\'t matter whether the resistor goes before or after the LED: in one loop, the same current flows through every part.' },
        { type: 'warning', title: 'Keep it low voltage', text: 'Everything here is for batteries and USB power. Never experiment with mains electricity from a wall socket.' },
        { type: 'h3', id: 'series', text: 'Series and parallel' },
        {
          type: 'p',
          text: '**Series** (one after another): resistances add, so two 100 Ω make 200 Ω. **Parallel** (side by side): the current gets two paths, so two 100 Ω make 50 Ω.',
        },
      ],
    },
    {
      id: 'finish',
      stop: 'Finish',
      title: 'Check what you know',
      navLabel: 'Quick quiz',
      intro: 'Three quick questions. Get them right to finish lesson 1.',
      blocks: [{ type: 'quiz' }],
    },
    {
      id: 'path',
      title: 'Keep going in Resistor Rock',
      navLabel: 'Lesson 2',
      blocks: [
        {
          type: 'unitPath',
          blurb: 'A ringed planet whose rings are colour bands. Each lesson lights one, then you build a lighthouse.',
          steps: [
            { title: 'Meet the resistor', note: 'The one on this page' },
            { title: 'More ohms, dimmer light', note: 'Three loops, three glows, and the dimmer lab' },
            { title: 'Bright but safe', note: 'Too few ohms, too many, and just right' },
            { title: 'Read the stripes', note: 'The colour code, band by band' },
          ],
          project: { title: 'Project: Light the Lighthouse', note: 'Pick resistors by their stripes alone' },
        },
        {
          type: 'appPreview',
          title: 'Continue in the app',
          text: 'Animated lessons, real circuits, a daily streak and Max.',
          screen: { label: 'Resistor Rock', lesson: 'Lesson 2 · More ohms, dimmer light' },
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What is a resistor in simple words?',
      a: 'A resistor is a small electronic part that slows down the flow of electric current, like a narrow section in a water pipe. It protects other parts, such as LEDs, from getting too much current.',
    },
    { q: 'What is the unit of resistance?', a: 'Resistance is measured in ohms, written with the symbol Ω. 1 kΩ is 1,000 ohms and 1 MΩ is 1,000,000 ohms.' },
    { q: 'Does a resistor have a positive and negative side?', a: 'No. A normal resistor has no polarity, so it works the same either way round.' },
    {
      q: 'Why does an LED need a resistor?',
      a: 'An LED cannot limit its own current. Without a resistor, too much current flows and the LED burns out. The resistor keeps the current at a safe level, usually 10 to 20 mA.',
    },
    {
      q: 'Does the resistor have to go before the LED?',
      a: 'No. In a single loop the same current flows through every part, so the resistor protects the LED before it or after it.',
    },
  ],
  sources: [
    { name: 'NCERT Class 10 Science, Chapter 11 "Electricity"', url: 'https://ncert.nic.in/textbook/pdf/jesc111.pdf' },
    { name: 'Electronic colour code (IEC 60062 marking), Wikipedia', url: 'https://en.wikipedia.org/wiki/Electronic_color_code' },
  ],
  author: { name: 'Nikhil Srinath S', role: 'CEO, StemGrid', linkedin: 'https://in.linkedin.com/in/nikhil-srinath' },
  image: {
    src: '/guides/assets/og-what-is-a-resistor.jpg',
    width: 1200,
    height: 630,
    alt: 'What is a resistor? A big resistor with brown, black, red and gold bands on an orange sunburst.',
  },
};

export default guide;
