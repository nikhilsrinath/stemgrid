import 'server-only';

/* Reads the course from Supabase (migration 20261211100000_course_content.sql): the map through course_catalog() and
   one lesson through course_lesson(). Both are public content, so they use a plain client with no session: they can
   run alongside the learner's own queries, and each is fetched once per request. Nothing is cached between requests,
   so whatever the team saves on the console is what the next page load shows. */
import { createClient } from '@supabase/supabase-js';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { cache } from 'react';
import { buildCourse, checkContent, checkLesson, describe, type CatalogRow, type ContentFile, type Course, type Lesson } from '@stemgrid/course';

const db = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
  auth: { persistSession: false, autoRefreshToken: false },
});

/** The course map. Throws if the database can't be reached, so the page shows its error rather than an empty map. */
export const getCourse = cache(async (): Promise<Course> => {
  const { data, error } = await db().rpc('course_catalog');
  if (error) throw new Error(`Could not load the course: ${error.message}`);
  return buildCourse(withLocal(data as CatalogRow));
});

/** A live lesson, or null when there is no such lesson (or it isn't live). A stored lesson that fails the format's
    checks is treated as missing (and logged), so a learner never opens a broken one. */
export const getLesson = cache(async (id: string, files = false): Promise<Lesson | null> => {
  // `files` (development only, /dev/lesson/<id>?files=1): a content file's version of the lesson wins over the
  // database's, to try a rewrite of a live lesson before its migration is pushed
  const first = LOCAL && files ? localLesson(id) : null;
  const { data: stored, error } = first ? { data: null, error: null } : await db().rpc('course_lesson', { p_id: id, p_recap: true });
  if (error) throw new Error(`Could not load the lesson: ${error.message}`);
  const data = first ?? stored ?? localLesson(id);
  if (!data) return null;
  const { value, problems } = checkLesson(data);
  if (!value) console.error(`[course] lesson ${id} fails its checks: ${describe(problems)}`);
  return value;
});

/* ---------------------------------------------------------------- in development: content not in the database yet */
/* A universe written in packages/course/content/*.json (the way new universes are made, see that package) plays in
   development before its migration is pushed: whatever the database doesn't have yet is filled in from the files.
   The database always wins, and production never reads the files. */
const LOCAL = process.env.NODE_ENV !== 'production';

function localFiles(): ContentFile[] {
  if (!LOCAL) return [];
  const dir = path.join(process.cwd(), '../../packages/course/content');
  try {
    return readdirSync(dir).filter(f => f.endsWith('.json')).flatMap(f => {
      const raw = JSON.parse(readFileSync(path.join(dir, f), 'utf8')) as ContentFile;
      const problems = checkContent(raw);
      if (problems.length) { console.error(`[course] content/${f} fails its checks: ${problems.join(' · ')}`); return []; }
      return [raw];
    });
  } catch { return []; }
}

function withLocal(row: CatalogRow): CatalogRow {
  const files = localFiles().filter(f => f.universe.published && !row?.universes?.some(u => u.n === f.universe.n));
  if (!files.length) return row;
  return {
    atlas: row?.atlas ?? [],
    universes: [...(row?.universes ?? []), ...files.map(({ universe: { published: _p, ...u }, lessons }) => ({
      ...u,
      stops: lessons.filter(l => l.status !== 'draft').map(l => ({ kind: l.kind, id: l.id, title: l.title, note: l.note, glyph: l.glyph, live: l.status === 'live' })),
    }))],
  };
}

function localLesson(id: string): Lesson | null {
  for (const f of localFiles()) {
    const l = f.lessons.find(x => x.id === id && x.status === 'live');
    if (l && f.universe.published) { const { status: _, ...lesson } = l; return lesson; }
  }
  return null;
}
