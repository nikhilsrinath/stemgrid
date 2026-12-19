'use client';

/* Where the learner stands in the course, shared by /learn and the Universes map (/universes): every stop's state, the
   universe they are in ("home"), and in every universe the stop to carry on from (`resume`). All of it is worked out
   from the lessons they have finished (learner_progress.lessons, saved by record_lesson()), so it is the same after a
   refresh, after signing in again and on any device. */

import { useEffect, useMemo, useState } from 'react';
import type { Learner } from '@/lib/learner';
import type { Course as CourseMap, Universe } from './course';

export type State = 'done' | 'current' | 'locked';

/** Shown only if no universe is published yet: the Prologue alone, under the first planned universe's name. */
export const placeholder = (course: CourseMap): Universe => ({
  n: course.atlas[0]?.n ?? 1, part: course.atlas[0]?.part ?? '', world: course.atlas[0]?.world ?? 'StemGrid', hook: '',
  theme: { c: course.atlas[0]?.c ?? '#f7c948', dk: '#9a6b00', c2: '#ff9f1c', ink: '#2b1d00' },
  guide: [], myth: { wrong: '', right: '' }, stops: [],
});

/** The standing itself, without React: `entered` is the furthest universe skated into on this device (useEntered). */
export function stand(course: CourseMap, lessons: Learner['lessons'], entered: number) {
  const { universes: UNIVERSES, order: ORDER } = course;
  const LIVE = new Set(course.live);
  const prologue = ORDER[0];
  const isDone = (id: string) => !!lessons[id];
  // every stop that can be played is done (stops still coming soon don't hold the next universe back)
  const cleared = (v: Universe) => v.stops.every(st => isDone(st.id) || !LIVE.has(st.id));
  const started = (v: Universe) => v.stops.some(st => isDone(st.id));
  // A universe can be played in once every universe before it is cleared, or once the learner has started it: a
  // universe they have lessons done in always carries on from where they stopped, even if an earlier one got a new
  // lesson since. Before the Prologue is done, nothing else can be played.
  const prologueDone = !prologue || isDone(prologue) || !LIVE.has(prologue);
  const open = new Set<number>();
  UNIVERSES.forEach((v, i) => { if (started(v) || UNIVERSES.slice(0, i).every(cleared)) open.add(v.n); });

  // every stop's state: done; "current", the first playable stop not done in each open universe (or the Prologue);
  // everything else locked
  const states = new Map<string, State>();
  if (prologue) states.set(prologue, isDone(prologue) ? 'done' : LIVE.has(prologue) ? 'current' : 'locked');
  for (const v of UNIVERSES) {
    let found = false;
    for (const st of v.stops) {
      if (isDone(st.id)) states.set(st.id, 'done');
      else if (!found && prologueDone && open.has(v.n) && LIVE.has(st.id)) { found = true; states.set(st.id, 'current'); }
      else states.set(st.id, 'locked');
    }
  }
  // the one to play next: the Prologue, else the first universe's current stop
  const current = ORDER.find(id => states.get(id) === 'current') ?? null;
  // where a universe carries on from: its current stop, else its first stop not done (locked, or coming soon), else
  // (all done) its first stop, to practise again. Never the first stop while one is left to do.
  const resume = (v: Universe) =>
    v.stops.find(st => states.get(st.id) === 'current')?.id ?? v.stops.find(st => !isDone(st.id))?.id ?? v.stops[0]?.id ?? null;

  // the universe with the current lesson, else the last one you've done anything in, else the first
  const ahead = UNIVERSES.find(v => v.stops.some(st => st.id === current))
    ?? [...UNIVERSES].reverse().find(v => v.stops.some(st => states.get(st.id) === 'done')) ?? UNIVERSES[0] ?? placeholder(course);
  const finished = (v: Universe) => v.stops.length > 0 && v.stops.every(st => states.get(st.id) === 'done');
  // A finished universe stays on screen, complete, until the learner presses Next universe (and Max skates there):
  // the one before `ahead` when nothing in `ahead` is done yet and it hasn't been entered on this device, or `ahead`
  // itself when it is finished and there's nothing playable after it.
  const before = UNIVERSES[UNIVERSES.indexOf(ahead) - 1];
  const fresh = !ahead.stops.some(st => states.get(st.id) === 'done');
  const done = before && fresh && finished(before) && entered < ahead.n ? before : finished(ahead) && !current ? ahead : null;
  const home = done ?? ahead;
  return { LIVE, states, current, resume, open, ahead, before, done, home, finished };
}

export function useStanding(course: CourseMap, lessons: Learner['lessons']) {
  const entered = useEntered();
  const standing = useMemo(() => stand(course, lessons, entered.n), [course, lessons, entered.n]);
  return { ...standing, entered };
}

const ENTERED = 'sg:entered';
/** The furthest universe the learner has skated into on this device (Next universe), kept in localStorage. */
export function useEntered() {
  const [n, setN] = useState(0);
  useEffect(() => { setN(Number(localStorage.getItem(ENTERED)) || 0); }, []);
  const set = (v: number) => { setN(v); try { localStorage.setItem(ENTERED, String(v)); } catch { /* private mode: this visit only */ } };
  return { n, set };
}
