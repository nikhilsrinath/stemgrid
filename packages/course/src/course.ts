/* The course as the learner app needs it: the universes you can enter (each with its stops, in order), the star map
   of every planned universe, the order of every stop and which ones can be played. Built from course_catalog()
   (one call; the database only returns published universes and stops that aren't drafts, never any steps). */
import { PROLOGUE, type AtlasEntry, type Stop, type Universe } from './schema.ts';

export type Course = {
  /** universes that can be entered, in order; each has at least one stop */
  universes: Universe[];
  /** every planned universe, in order, for the star map and "Universe N of 30" */
  atlas: AtlasEntry[];
  /** every stop in order, the Prologue first: the first playable one not done is "current" */
  order: string[];
  /** stops that can be played today, the Prologue included */
  live: string[];
};

/** What course_catalog() returns. */
export type CatalogRow = { universes: Universe[]; atlas: AtlasEntry[] };

export function buildCourse(raw: CatalogRow | null | undefined): Course {
  const universes = [...(raw?.universes ?? [])]
    .filter(u => Array.isArray(u.stops) && u.stops.length > 0)
    .sort((a, b) => a.n - b.n)
    .map(u => ({ ...u, stops: tidyStops(u.stops) }));
  const atlas = [...(raw?.atlas ?? [])].sort((a, b) => a.n - b.n);
  const stops = universes.flatMap(u => u.stops);
  return {
    universes,
    atlas,
    order: [PROLOGUE.id, ...stops.map(s => s.id)],
    live: [PROLOGUE.id, ...stops.filter(s => s.live).map(s => s.id)],
  };
}

/** The project always ends its universe, whatever order it was given in. */
const tidyStops = (stops: Stop[]) => [...stops.filter(s => s.kind !== 'project'), ...stops.filter(s => s.kind === 'project')];

/** The universe a stop belongs to. */
export const universeOf = (course: Course, id: string) => course.universes.find(u => u.stops.some(s => s.id === id)) ?? null;
