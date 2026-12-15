import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildCourse, checkLesson, checkUniverse, maxXp, type Lesson, type Universe } from './index.ts';

const lesson = (): Lesson => ({
  id: 'volts-push', universe: 1, kind: 'lesson', title: 'Volts are the push', note: 'A bigger number is a stronger push',
  glyph: 'gauge', parts: ['battery'], ring: 'Two rings lit!',
  steps: [
    { kind: 'teach', phase: 'meet', scene: 'volts', props: { set: 'trio' }, task: true, say: 'Tap each battery.', after: 'Volts are the push!', hint: 'Test all three' },
    { kind: 'do', phase: 'do', scene: 'machines', say: 'Power the machines.', after: 'All running!' },
    { kind: 'check', phase: 'check', ask: 'Fill the gap!', blank: 'Volts tell you how hard a battery ___ the charges.', art: 'pump', options: ['pushes', 'fills'], answer: 0, why: 'Volts are the push.' },
    { kind: 'order', phase: 'check', ask: 'Weakest first', items: [{ label: '1.5 V' }, { label: '3 V' }, { label: '9 V' }], show: [1, 2, 0], low: 'Weakest', high: 'Strongest', why: 'Bigger is harder.' },
    { kind: 'sort', phase: 'check', ask: 'Safe or not?', bins: ['Safe', 'Not safe'], items: [{ label: 'A', bin: 0 }, { label: 'B', bin: 1 }], why: 'Because.' },
  ],
});
const errors = (raw: unknown) => checkLesson(raw).problems.filter(p => p.level === 'error');
const paths = (raw: unknown) => errors(raw).map(p => p.path);

test('a good lesson passes, with its XP cap', () => {
  const r = checkLesson(lesson());
  assert.deepEqual(r.problems, []);
  assert.ok(r.value);
  assert.equal(maxXp(r.value.steps), 14);
});

test('unknown fields and typos are errors', () => {
  const l = lesson() as unknown as Record<string, unknown>;
  (l.steps as Record<string, unknown>[])[0].sya = 'x';
  l.extra = 1;
  assert.deepEqual(paths(l).sort(), ['extra', 'steps[0].sya']);
});

test('scene settings are checked against the scene', () => {
  const l = lesson();
  l.steps[0] = { ...l.steps[0], props: { set: 'nope' } } as Lesson['steps'][0];
  assert.deepEqual(paths(l), ['steps[0].props.set']);
  l.steps[0] = { ...l.steps[0], scene: 'machines', props: { set: 'trio' } } as Lesson['steps'][0];
  assert.deepEqual(paths(l), ['steps[0].props.set']);
});

test('questions: the right answer, options, the gap and the ways to answer', () => {
  const l = lesson();
  const q = l.steps[2] as Extract<Lesson['steps'][0], { kind: 'check' }>;
  l.steps[2] = { ...q, answer: 2 };
  assert.deepEqual(paths(l), ['steps[2].answer']);
  l.steps[2] = { ...q, options: ['pushes', 'Pushes'] };
  assert.deepEqual(paths(l), ['steps[2].options[1]']);
  l.steps[2] = { ...q, blank: 'no gap here' };
  assert.deepEqual(paths(l), ['steps[2].blank']);
  l.steps[2] = { ...q, pics: ['pump', 'pour'] };
  assert.deepEqual(paths(l), ['steps[2]']);
  const { blank: _b, art: _a, ...plain } = q;
  l.steps[2] = { ...plain, tapScene: true, scene: 'machines' };
  assert.deepEqual(paths(l), ['steps[2].scene']);
  l.steps[2] = { ...plain, tapScene: true, scene: 'stack', props: { mode: 'quiz', start: '100' } };
  assert.deepEqual(paths(l), ['steps[2].props.start']);
});

test('order questions must start shuffled', () => {
  const l = lesson();
  l.steps[3] = { ...(l.steps[3] as Extract<Lesson['steps'][0], { kind: 'order' }>), show: [0, 1, 2] };
  assert.deepEqual(paths(l), ['steps[3].show']);
  l.steps[3] = { ...(l.steps[3] as Extract<Lesson['steps'][0], { kind: 'order' }>), show: [0, 0, 1] };
  assert.deepEqual(paths(l), ['steps[3].show']);
});

test('a lesson needs an exercise, a real id and steps in phase order (a warning)', () => {
  const l = lesson();
  l.steps = [l.steps[0]];
  assert.deepEqual(paths(l), ['steps']);
  assert.deepEqual(paths({ ...lesson(), id: 'first-circuit' }), ['id']);
  assert.deepEqual(paths({ ...lesson(), id: 'Bad Id' }), ['id']);
  const m = lesson();
  m.steps = [m.steps[2], m.steps[0], m.steps[1]];
  const r = checkLesson(m);
  assert.ok(r.value);
  assert.ok(r.problems.some(p => p.level === 'warn' && p.path === 'steps[1].phase'));
});

test('universes: a planned one needs little, a published one its guide and myth', () => {
  const u = { n: 2, part: 'Wire', world: 'Wire World', hook: '', theme: { c: '#e8833a', dk: '#bb5b16', c2: '#f3462f', ink: '#1f0e03' }, guide: [], myth: { wrong: '', right: '' }, published: false };
  assert.deepEqual(checkUniverse(u).problems.filter(p => p.level === 'error'), []);
  const pub = checkUniverse({ ...u, published: true }).problems.filter(p => p.level === 'error').map(p => p.path).sort();
  assert.deepEqual(pub, ['guide', 'hook', 'myth.right', 'myth.wrong']);
  assert.deepEqual(checkUniverse({ ...u, theme: { ...u.theme, c: 'red' } }).problems.filter(p => p.level === 'error').map(p => p.path), ['theme.c']);
});

test('the course: order, live stops, empty universes left out, the project last', () => {
  const theme = { c: '#f7c948', dk: '#c9921a', c2: '#ff9f1c', ink: '#2b1d00' };
  const base = { part: 'P', world: 'W', hook: '', theme, guide: [], myth: { wrong: '', right: '' } };
  const universes: Universe[] = [
    { ...base, n: 2, stops: [] },
    { ...base, n: 1, stops: [
      { kind: 'project', id: 'proj', title: 'P', note: '', glyph: 'station', live: false },
      { kind: 'lesson', id: 'a', title: 'A', note: '', glyph: 'battery', live: true },
      { kind: 'lesson', id: 'b', title: 'B', note: '', glyph: 'gauge', live: false },
    ] },
  ];
  const c = buildCourse({ universes, atlas: [{ n: 2, part: 'P', world: 'W2', c: '#000000' }, { n: 1, part: 'P', world: 'W1', c: '#000000' }] });
  assert.deepEqual(c.universes.map(u => u.n), [1]);
  assert.deepEqual(c.order, ['first-circuit', 'a', 'b', 'proj']);
  assert.deepEqual(c.live, ['first-circuit', 'a']);
  assert.deepEqual(c.atlas.map(a => a.n), [1, 2]);
  assert.deepEqual(buildCourse(null).order, ['first-circuit']);
});

test('a told scene: beats need a scene, and each beat its words', () => {
  const l = lesson();
  l.steps[0] = { kind: 'teach', phase: 'meet', say: 'Look.', beats: [{ say: 'One.' }, { say: 'Two.', mood: 'happy' }] } as Lesson['steps'][0];
  assert.deepEqual(paths(l), ['steps[0].scene']);
  l.steps[0] = { ...l.steps[0], scene: 'ledSymbol' } as Lesson['steps'][0];
  assert.deepEqual(paths(l), []);
  l.steps[0] = { ...l.steps[0], beats: [{ say: '' }, { say: 'x', mood: 'nope' }] } as unknown as Lesson['steps'][0];
  assert.deepEqual(paths(l).sort(), ['steps[0].beats[0].say', 'steps[0].beats[1].mood']);
  l.steps[0] = { ...l.steps[0], beats: [] } as unknown as Lesson['steps'][0];
  assert.deepEqual(paths(l), ['steps[0].beats']);
});

test('a recap: two to four points, one short sentence and a picture each', () => {
  const good = { ...lesson(), recap: [{ say: 'Volts are the push.', pic: 'pump' }, { say: '9 V pushes harder than 1.5 V.', pic: 'nineCell' }] };
  assert.deepEqual(errors(good), []);
  assert.deepEqual(errors({ ...lesson(), recap: [] }), []);
  assert.deepEqual(paths({ ...lesson(), recap: [good.recap[0]] }), ['recap']);
  assert.deepEqual(paths({ ...lesson(), recap: [good.recap[0], { say: 'One. Two. Three.', pic: 'pump' }] }), ['recap[1].say']);
  assert.deepEqual(paths({ ...lesson(), recap: [good.recap[0], { say: 'Fine.', pic: 'nope' }] }), ['recap[1].pic']);
  assert.deepEqual(paths({ ...lesson(), recap: [good.recap[0], { say: 'Fine.', pic: 'pump', extra: 1 }] }), ['recap[1].extra']);
});
