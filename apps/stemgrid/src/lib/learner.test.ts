/* The streak and freeze rules (advance, liveStreak, settleStreak). The server's record_lesson() / buy_item() follow the
   same rules (migrations 20261210100000_streak_freeze.sql, 20261225100000_streak_no_revive.sql). */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { advance, fresh, liveStreak, settleStreak, type Learner } from './learner.ts';

const with_ = (streak: Partial<Learner['streak']>): Learner => { const l = fresh(); return { ...l, streak: { ...l.streak, ...streak } }; };
const buyFreezes = (l: Learner, n: number, day: string) => { const s = settleStreak(l, day); return { ...s, streak: { ...s.streak, freezes: s.streak.freezes + n } }; };

test('a day after the last keeps the streak going', () => {
  const { learner } = advance(with_({ count: 4, last: '2026-12-12' }), '2026-12-13');
  assert.equal(learner.streak.count, 5);
});

test('missed days are covered by freezes, one each, and add nothing', () => {
  const { learner, news } = advance(with_({ count: 10, last: '2026-12-10', freezes: 3 }), '2026-12-13');
  assert.equal(news.used, 2);
  assert.equal(learner.streak.freezes, 1);
  assert.equal(learner.streak.count, 11);
  assert.deepEqual(learner.streak.frozen, ['2026-12-11', '2026-12-12']);
});

test('more missed days than freezes: a new streak, freezes kept', () => {
  const { learner, news } = advance(with_({ count: 10, last: '2026-12-09', freezes: 2 }), '2026-12-13');
  assert.equal(news.used, 0);
  assert.equal(learner.streak.count, 1);
  assert.equal(learner.streak.freezes, 2);
});

test('freezes bought after the streak went out do not bring it back', () => {
  const dead = with_({ count: 20, best: 20, last: '2026-12-09', freezes: 0, paid: 20 });
  assert.equal(liveStreak(dead, '2026-12-13'), 0);
  const bought = buyFreezes(dead, 3, '2026-12-13');
  assert.equal(liveStreak(bought, '2026-12-13'), 0);
  assert.equal(bought.streak.freezes, 3);
  const { learner, news } = advance(bought, '2026-12-13');
  assert.equal(news.used, 0);
  assert.equal(learner.streak.count, 1);
  assert.equal(learner.streak.freezes, 3);
  assert.equal(learner.streak.best, 20);
});

test('a freeze bought while the streak is still alive protects it', () => {
  const alive = with_({ count: 8, last: '2026-12-12', freezes: 0 });   // yesterday done, today still to do
  const bought = buyFreezes(alive, 1, '2026-12-13');
  assert.equal(bought.streak.count, 8);
  const { learner, news } = advance(bought, '2026-12-15');               // missed the 13th and 14th? only one freeze
  assert.equal(news.used, 0);
  assert.equal(learner.streak.count, 1);
  const ok = advance(bought, '2026-12-14');                              // missed the 13th: the freeze covers it
  assert.equal(ok.news.used, 1);
  assert.equal(ok.learner.streak.count, 9);
});

test('settleStreak leaves a live streak alone', () => {
  const l = with_({ count: 5, last: '2026-12-11', freezes: 1 });
  assert.equal(settleStreak(l, '2026-12-13'), l);
});

test('reaching a goal pays its freezes, never past 5', () => {
  const { learner, news } = advance(with_({ count: 6, last: '2026-12-12', goal: 7, target: 7, freezes: 5 }), '2026-12-13');
  assert.equal(news.reached, 7);
  assert.equal(news.won, 0);
  assert.equal(learner.streak.freezes, 5);
  const paid = advance(with_({ count: 13, last: '2026-12-12', goal: 14, target: 14, freezes: 1 }), '2026-12-13');
  assert.equal(paid.news.won, 2);
  assert.equal(paid.learner.streak.freezes, 3);
  assert.equal(paid.learner.streak.goal, null);
  assert.equal(paid.learner.streak.floor, 14);
});
