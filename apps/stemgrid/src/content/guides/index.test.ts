/* Release timing: a lesson goes live at exactly 00:00 India time (IST, UTC+5:30) on its datePublished. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isLive, todayIST } from './index.ts';

test('a lesson goes live at 00:00 IST on its date, not a second before', () => {
  const midnight = Date.parse('2026-12-15T18:30:00Z'); // 16 Dec 2026, 00:00 IST
  const g = { datePublished: '2026-12-16' };
  assert.equal(isLive(g, midnight - 1000), false);
  assert.equal(isLive(g, midnight), true);
  assert.equal(todayIST(midnight - 1000), '2026-12-15');
  assert.equal(todayIST(midnight), '2026-12-16');
});
