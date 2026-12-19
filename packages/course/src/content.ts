/* Course content kept in the repo (packages/course/content/*.json): one file per universe, holding the universe and
   its stops, in exactly the format the console edits. Writing a universe here first means it is checked like any
   console save, previewed in the learner app's /dev pages, and shipped as a migration (scripts/to-sql.ts). Once it is
   in the database, the console is where it lives: later edits there are never overwritten. */
import { checkLesson, checkUniverse, describe } from './check.ts';
import { LESSONS_PER_UNIVERSE, type Lesson, type Status, type UniverseInfo } from './schema.ts';

/** A stop as the content file holds it: a lesson plus whether it is on the map. */
export type ContentLesson = Lesson & { status: Status };
export type ContentFile = { universe: UniverseInfo; lessons: ContentLesson[] };

/** Checks a content file: the universe, every lesson, and that they fit together (one universe, at most four lessons
    that aren't drafts, one project, last). Returns the problems in plain words, empty when it is good. */
export function checkContent(raw: ContentFile): string[] {
  const out: string[] = [];
  const u = checkUniverse(raw.universe);
  if (!u.value) out.push(`universe: ${describe(u.problems)}`);
  const ids = new Set<string>();
  raw.lessons.forEach((l, i) => {
    const { status, ...lesson } = l;
    const c = checkLesson(lesson);
    if (!c.value) out.push(`lessons[${i}] ${l.id}: ${describe(c.problems)}`);
    if (!['draft', 'soon', 'live'].includes(status)) out.push(`lessons[${i}] ${l.id}: status must be draft, soon or live`);
    if (l.universe !== raw.universe.n) out.push(`lessons[${i}] ${l.id}: belongs to universe ${l.universe}, not ${raw.universe.n}`);
    if (ids.has(l.id)) out.push(`lessons[${i}] ${l.id}: the same id twice`);
    ids.add(l.id);
  });
  const shown = raw.lessons.filter(l => l.status !== 'draft');
  if (shown.filter(l => l.kind === 'lesson').length > LESSONS_PER_UNIVERSE) out.push(`more than ${LESSONS_PER_UNIVERSE} lessons that aren’t drafts (one per planet ring)`);
  const projects = raw.lessons.filter(l => l.kind === 'project');
  if (projects.length > 1) out.push('more than one project');
  if (projects.length && raw.lessons[raw.lessons.length - 1].kind !== 'project') out.push('the project must be the last stop');
  return out;
}
