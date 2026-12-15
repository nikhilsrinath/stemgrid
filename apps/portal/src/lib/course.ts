/* The course (universes and lessons the learner app plays), edited on the console. Tables course_universes,
   course_lessons and course_revisions: apps/stemgrid/supabase/migrations/20261211100000_course_content.sql. The format
   and its checks are the shared package @stemgrid/course, the same code the learner app uses. */
import type { AtlasEntry, Lesson, Status, Stop, Universe, UniverseInfo } from '@stemgrid/course';

export type UniverseRow = UniverseInfo & { updated_by: string | null; created_at: string; updated_at: string };
export type LessonRow = Lesson & {
  position: number; exercises: number; status: Status; updated_by: string | null; created_at: string; updated_at: string;
};
/** A lesson without its steps, for lists. */
export type LessonCard = Pick<LessonRow, 'id' | 'universe' | 'position' | 'kind' | 'title' | 'note' | 'glyph' | 'status' | 'exercises' | 'updated_at' | 'updated_by'>;
export type Revision = { id: number; at: string; action: 'update' | 'delete'; data: Record<string, unknown> };

export const UNIVERSE_COLUMNS = 'n, part, world, hook, theme, guide, myth, published, updated_by, created_at, updated_at';
export const LESSON_CARD_COLUMNS = 'id, universe, position, kind, title, note, glyph, status, exercises, updated_at, updated_by';
export const LESSON_COLUMNS = `${LESSON_CARD_COLUMNS}, parts, ring, steps, recap, created_at`;

export const STATUS_LABEL: Record<Status, string> = { draft: 'Draft', soon: 'Coming soon', live: 'Live' };
export const STATUS_ABOUT: Record<Status, string> = {
  draft: 'Only on the console. Learners don’t see it.',
  soon: 'On the map, locked, marked coming soon.',
  live: 'Learners can play it.',
};

/** The parts of a stored row that make up the lesson itself. */
export const lessonOf = (r: LessonRow | Record<string, unknown>): Lesson => {
  const x = r as LessonRow;
  return { id: x.id, universe: x.universe, kind: x.kind, title: x.title, note: x.note, glyph: x.glyph, parts: x.parts ?? [], ring: x.ring, steps: x.steps ?? [],
    ...(x.recap?.length ? { recap: x.recap } : {}) };
};
export const universeOf = (r: UniverseRow | Record<string, unknown>): UniverseInfo => {
  const x = r as UniverseRow;
  return { n: x.n, part: x.part, world: x.world, hook: x.hook, theme: x.theme, guide: x.guide ?? [], myth: x.myth ?? { wrong: '', right: '' }, published: x.published };
};

/** What the lesson preview needs besides the lesson: its universe with the stops as they'd be with this lesson in it. */
export type PreviewContext = { universe: Omit<Universe, 'stops'>; stops: Stop[]; next: AtlasEntry | null };
