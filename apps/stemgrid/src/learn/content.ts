import 'server-only';

/* Reads the course from Supabase (migration 20261211100000_course_content.sql): the map through course_catalog() and
   one lesson through course_lesson(). Both are public content, so they use a plain client with no session: they can
   run alongside the learner's own queries, and each is fetched once per request. Nothing is cached between requests,
   so whatever the team saves on the console is what the next page load shows. */
import { createClient } from '@supabase/supabase-js';
import { cache } from 'react';
import { buildCourse, checkLesson, describe, type CatalogRow, type Course, type Lesson } from '@stemgrid/course';

const db = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
  auth: { persistSession: false, autoRefreshToken: false },
});

/** The course map. Throws if the database can't be reached, so the page shows its error rather than an empty map. */
export const getCourse = cache(async (): Promise<Course> => {
  const { data, error } = await db().rpc('course_catalog');
  if (error) throw new Error(`Could not load the course: ${error.message}`);
  return buildCourse(data as CatalogRow);
});

/** A live lesson, or null when there is no such lesson (or it isn't live). A stored lesson that fails the format's
    checks is treated as missing (and logged), so a learner never opens a broken one. */
export const getLesson = cache(async (id: string): Promise<Lesson | null> => {
  const { data, error } = await db().rpc('course_lesson', { p_id: id });
  if (error) throw new Error(`Could not load the lesson: ${error.message}`);
  if (!data) return null;
  const { value, problems } = checkLesson(data);
  if (!value) console.error(`[course] lesson ${id} fails its checks: ${describe(problems)}`);
  return value;
});
