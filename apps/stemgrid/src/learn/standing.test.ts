/* Where a universe carries on from (standing.ts `stand`). The course here is shaped like the live one: the Prologue,
   then four universes of four lessons and a project each. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stand } from './standing.ts';
import type { Course } from './course';
import type { Learner } from '@/lib/learner';

const ids = (u: string) => [`${u}1`, `${u}2`, `${u}3`, `${u}4`, `${u}-project`];
function course(soon: string[] = []): Course {
  const universes = ['b', 'w', 'l', 'r'].map((u, i) => ({
    n: i + 1, world: u, part: u, hook: '', guide: [], myth: { wrong: '', right: '' },
    theme: { c: '#000', dk: '#000', c2: '#000', ink: '#000' },
    stops: ids(u).map(id => ({ id, kind: id.endsWith('project') ? 'project' : 'lesson', title: id, note: '', glyph: 'led', live: !soon.includes(id) })),
  })) as unknown as Course['universes'];
  const stops = universes.flatMap(u => u.stops);
  return { universes, atlas: [], order: ['first-circuit', ...stops.map(s => s.id)], live: ['first-circuit', ...stops.filter(s => s.live).map(s => s.id)] };
}
const done = (...list: string[]): Learner['lessons'] => Object.fromEntries(list.map(id => [id, { xp: 15, accuracy: 100, at: '2026-12-19T10:00:00Z' }]));
const U = (c: Course, n: number) => c.universes.find(u => u.n === n)!;

test('three lessons done: the universe carries on from lesson 4', () => {
  const c = course();
  const s = stand(c, done('first-circuit', 'b1', 'b2', 'b3'), 0);
  assert.equal(s.resume(U(c, 1)), 'b4');
  assert.equal(s.states.get('b4'), 'current');
  assert.equal(s.states.get('b1'), 'done');
  assert.equal(s.home.n, 1);
});

test('a universe that is not "home" carries on from its own next lesson, not lesson 1', () => {
  // Resistor Rock lessons 1 to 3 done while LED Land still has a lesson to do (LED Land's last lessons went live after
  // the learner had moved on). Before the fix, opening Resistor Rock showed lesson 1.
  const c = course();
  const s = stand(c, done('first-circuit', ...ids('b'), ...ids('w'), 'l1', 'r1', 'r2', 'r3'), 0);
  assert.equal(s.home.n, 3);
  assert.equal(s.resume(U(c, 4)), 'r4');
  assert.equal(s.states.get('r4'), 'current');     // they can carry on there
  assert.equal(s.resume(U(c, 3)), 'l2');
  assert.equal(s.current, 'l2');                    // their own universe is still the earliest one with a lesson to do
});

test('a lesson skipped inside a universe is where it carries on from', () => {
  const c = course();
  const s = stand(c, done('first-circuit', 'b1', 'b3'), 0);
  assert.equal(s.resume(U(c, 1)), 'b2');
});

test('a lesson still coming soon is passed over for the next playable one', () => {
  const c = course(['b2']);
  const s = stand(c, done('first-circuit', 'b1'), 0);
  assert.equal(s.resume(U(c, 1)), 'b3');
  assert.equal(s.states.get('b2'), 'locked');
});

test('a finished universe opens on its first stop, to practise again', () => {
  const c = course();
  const s = stand(c, done('first-circuit', ...ids('b'), 'w1'), 0);
  assert.equal(s.resume(U(c, 1)), 'b1');
  assert.equal(s.states.get('b1'), 'done');
});

test('a universe not started, past an unfinished one, stays locked on its first lesson', () => {
  const c = course();
  const s = stand(c, done('first-circuit', 'b1'), 0);
  assert.equal(s.resume(U(c, 3)), 'l1');
  assert.equal(s.states.get('l1'), 'locked');
  assert.equal(s.open.has(3), false);
});

test('before the Prologue is done, only the Prologue can be played', () => {
  const c = course();
  const s = stand(c, done('b1'), 0);
  assert.equal(s.current, 'first-circuit');
  assert.equal(s.states.get('b2'), 'locked');
});

test('the same lessons give the same answer on every device (only the complete card waits for Next universe)', () => {
  const c = course();
  const lessons = done('first-circuit', ...ids('b'), 'w1', 'w2', 'w3');
  for (const entered of [0, 2, 4]) assert.equal(stand(c, lessons, entered).resume(U(c, 2)), 'w4');
  const finished = done('first-circuit', ...ids('b'));
  assert.equal(stand(c, finished, 0).home.n, 1);    // Battery Planet complete, until Next universe on this device
  assert.equal(stand(c, finished, 2).home.n, 2);
});

/* The rule before resume per universe: the first playable stop not done in the whole course is the only one that
   can be played. For a learner who has played in order (everyone who only used the app), nothing changes. */
function before(c: Course, lessons: Learner['lessons']) {
  const live = new Set(c.live);
  let current: string | null = null;
  return new Map(c.order.map(id => [id, lessons[id] ? 'done' : !current && live.has(id) ? ((current = id), 'current') : 'locked']));
}
test('a learner who played in order sees every stop as before', () => {
  for (const soon of [[], ['b4'], ['w2', 'l-project']]) {
    const c = course(soon);
    for (let n = 0; n <= c.order.length; n++) {
      const lessons = done(...c.order.slice(0, n));
      assert.deepEqual(stand(c, lessons, 0).states, before(c, lessons), `soon ${soon.join()} · first ${n} done`);
    }
  }
});
