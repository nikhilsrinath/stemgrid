/* The weekly report's numbers (week.ts): learning time and what was learned. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { firstSentence, learnedOf, learnedThisWeek, learningMs, minutesOf, type Attempt, type CourseU } from './week.ts';

const now = Date.parse('2026-12-20T12:00:00Z');
const at = (minAgo: number) => new Date(now - minAgo * 60e3).toISOString();
const run = (start: number, o: Partial<Attempt> = {}): Attempt => ({ lesson_id: 'x', started_at: at(start), finished_at: null, quit_at: null, seen_at: null, ...o });

test('time runs to the first of finished, quit or last seen', () => {
  assert.equal(learningMs([run(100, { finished_at: at(95), seen_at: at(95) })], now), 5 * 60e3);
  assert.equal(learningMs([run(100, { quit_at: at(97), seen_at: at(90) })], now), 3 * 60e3);
  assert.equal(learningMs([run(100, { seen_at: at(98) })], now), 2 * 60e3);
});

test('an attempt counts for at most 30 minutes', () => {
  assert.equal(learningMs([run(600, { seen_at: at(10) })], now), 30 * 60e3);
});

test('only this week, and never backfilled rows', () => {
  assert.equal(learningMs([run(8 * 24 * 60, { finished_at: at(8 * 24 * 60 - 5) })], now), 0);
  assert.equal(learningMs([run(100, { finished_at: at(95), source: 'backfill' })], now), 0);
  assert.equal(learningMs([run(100)], now), 0);   // no end at all
});

test('minutes round, and tiny totals say under 1 min', () => {
  assert.deepEqual(minutesOf(0), { minutes: 0, under: false, text: '0 min', short: '0' });
  assert.equal(minutesOf(20e3).text, 'under 1 min');
  assert.equal(minutesOf(12.6 * 60e3).text, '13 min');
});

const course: CourseU[] = [{
  world: 'LED Land', hook: 'Light that only flows one way',
  guide: [{ title: 'Meet the LED', note: 'A tiny light that stays cool.' }, { title: 'No short cuts', note: 'The long leg goes to +. Backwards, it stays dark.' }],
  stops: [{ id: 'a', title: 'Meet the LED', kind: 'lesson' }, { id: 'b', title: 'Long leg to plus', kind: 'lesson' }, { id: 'p', title: 'Glow badge', kind: 'project' }],
}];

test('the idea is the field-guide note, one sentence, matched by title or place', () => {
  assert.equal(firstSentence('The long leg goes to +. Backwards, it stays dark.'), 'The long leg goes to +.');
  assert.deepEqual(learnedOf(course, 'a'), { title: 'Meet the LED', idea: 'A tiny light that stays cool.' });
  assert.deepEqual(learnedOf(course, 'b'), { title: 'Long leg to plus', idea: 'The long leg goes to +.' });
  assert.equal(learnedOf(course, 'p')?.idea, 'LED Land: Light that only flows one way.');
  assert.equal(learnedOf(course, 'zzz'), null);
});

test('what was learned: newest first, each lesson once, at most 4', () => {
  const f = (id: string, m: number) => ({ lesson_id: id, finished_at: at(m) });
  assert.deepEqual(learnedThisWeek(course, [f('a', 50), f('b', 10), f('a', 5)]).map(l => l.title), ['Meet the LED', 'Long leg to plus']);
  assert.equal(learnedThisWeek(course, [f('a', 1), f('b', 2), f('p', 3), f('first-circuit', 4), f('a', 5)], 4).length, 4);
});
