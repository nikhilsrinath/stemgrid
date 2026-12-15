'use client';

/* Where the learner stands in the course, shared by /learn and the Universes map (/universes): every stop's state and
   the universe they are in ("home"). */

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

export function useStanding(course: CourseMap, lessons: Learner['lessons']) {
  const { universes: UNIVERSES, order: ORDER } = course;
  const LIVE = useMemo(() => new Set(course.live), [course.live]);

  // every stop's state: lessons done, the first playable one not done is "current", everything else locked
  const states = useMemo(() => {
    const m = new Map<string, State>();
    let current: string | null = null;
    for (const id of ORDER) {
      if (lessons[id]) m.set(id, 'done');
      else if (!current && LIVE.has(id)) { current = id; m.set(id, 'current'); }
      else m.set(id, 'locked');
    }
    return m;
  }, [lessons, ORDER, LIVE]);
  const current = ORDER.find(id => states.get(id) === 'current') ?? null;

  // the universe with the current lesson, else the last one you've done anything in, else the first
  const ahead = useMemo(() => UNIVERSES.find(v => v.stops.some(st => st.id === current))
    ?? [...UNIVERSES].reverse().find(v => v.stops.some(st => states.get(st.id) === 'done')) ?? UNIVERSES[0] ?? placeholder(course), [UNIVERSES, course, current, states]);
  const finished = (v: Universe) => v.stops.length > 0 && v.stops.every(st => states.get(st.id) === 'done');
  // A finished universe stays on screen, complete, until the learner presses Next universe (and Max skates there):
  // the one before `ahead` when nothing in `ahead` is done yet and it hasn't been entered on this device, or `ahead`
  // itself when it is finished and there's nothing playable after it.
  const entered = useEntered();
  const before = UNIVERSES[UNIVERSES.indexOf(ahead) - 1];
  const fresh = !ahead.stops.some(st => states.get(st.id) === 'done');
  const done = before && fresh && finished(before) && entered.n < ahead.n ? before : finished(ahead) && !current ? ahead : null;
  const home = done ?? ahead;
  return { LIVE, states, current, ahead, before, done, home, finished, entered };
}

const ENTERED = 'sg:entered';
/** The furthest universe the learner has skated into on this device (Next universe), kept in localStorage. */
export function useEntered() {
  const [n, setN] = useState(0);
  useEffect(() => { setN(Number(localStorage.getItem(ENTERED)) || 0); }, []);
  const set = (v: number) => { setN(v); try { localStorage.setItem(ENTERED, String(v)); } catch { /* private mode: this visit only */ } };
  return { n, set };
}
