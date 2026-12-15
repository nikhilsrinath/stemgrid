'use server';

/* The course on the console: save, reorder and delete universes and lessons. Staff only, service role. Every save is
   checked with the same rules the learner app uses (@stemgrid/course), refuses to overwrite a newer version someone
   else saved meanwhile, and is logged as course.*. The database keeps every old version (course_revisions). */
import { revalidatePath } from 'next/cache';
import { unstable_rethrow } from 'next/navigation';
import { checkLesson, checkUniverse, LESSONS_PER_UNIVERSE, STATUSES, type Problem, type Status } from '@stemgrid/course';
import { requireStaff, UserError } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { logActivity } from '@/lib/activity';
import { STATUS_LABEL } from '@/lib/course';

export type SaveResult =
  | { ok: true; message: string; updatedAt: string; id: string }
  | { ok: false; error: string; problems?: Problem[]; conflict?: boolean };

async function run(fn: () => Promise<SaveResult>): Promise<SaveResult> {
  try {
    return await fn();
  } catch (e) {
    unstable_rethrow(e);
    if (e instanceof UserError) return { ok: false, error: e.message };
    console.error('[course]', e);
    return { ok: false, error: 'Something went wrong. Please try again.' };
  }
}
const stale = (): SaveResult => ({
  ok: false, conflict: true,
  error: 'Someone saved a newer version while you were editing. Copy anything you need, then reload to see theirs.',
});
const refresh = () => { revalidatePath('/console/course', 'layout'); revalidatePath('/course', 'layout'); };

/** Learners who have done this lesson (their progress is keyed by its id). */
async function learnersWho(id: string) {
  const { count, error } = await supabaseAdmin().from('learner_progress').select('user_id', { count: 'exact', head: true }).contains('lessons', { [id]: {} });
  if (error) throw error;
  return count ?? 0;
}

/* ---------------------------------------------------------------- lessons */

/** Creates (`base` null) or updates a lesson. `base` is the updated_at the editor opened, for the overwrite check. */
export async function saveLesson(input: { lesson: unknown; status: Status; base: string | null }): Promise<SaveResult> {
  return run(async () => {
    const { actor, staff } = await requireStaff();
    const db = supabaseAdmin();
    const { value: l, problems } = checkLesson(input.lesson);
    if (!l) return { ok: false, error: 'Fix the problems marked in red, then save.', problems };
    if (!(STATUSES as readonly string[]).includes(input.status)) throw new UserError('Choose a status.');
    const isNew = input.base === null;

    const { data: universe } = await db.from('course_universes').select('n, world, published').eq('n', l.universe).maybeSingle();
    if (!universe) throw new UserError(`There is no universe ${l.universe}.`);
    const { data: old } = await db.from('course_lessons').select('universe, position, status, updated_at').eq('id', l.id).maybeSingle();
    if (isNew && old) throw new UserError(`Another lesson already uses the address “${l.id}”. Choose another.`);
    if (!isNew && !old) throw new UserError('This lesson has been deleted. Reload the page.');
    if (isNew && await learnersWho(l.id)) throw new UserError(`Learners have progress saved under “${l.id}” from an old lesson. Choose another address.`);
    if (l.kind === 'project') {
      const { data: other } = await db.from('course_lessons').select('id, title').eq('universe', l.universe).eq('kind', 'project').neq('id', l.id).maybeSingle();
      if (other) throw new UserError(`${universe.world} already has its ending project, “${other.title}”. A universe has one.`);
    }

    if (l.kind === 'lesson' && input.status !== 'draft') {
      const { count } = await db.from('course_lessons').select('id', { count: 'exact', head: true })
        .eq('universe', l.universe).eq('kind', 'lesson').neq('status', 'draft').neq('id', l.id);
      if ((count ?? 0) >= LESSONS_PER_UNIVERSE)
        throw new UserError(`${universe.world} already has ${LESSONS_PER_UNIVERSE} lessons on its map, one per planet ring. Save this one as a draft, or set another to draft first.`);
    }

    // a new lesson, or one moved to another universe, goes last in its universe
    let position = old?.position ?? 0;
    if (isNew || old!.universe !== l.universe) {
      const { data: last } = await db.from('course_lessons').select('position').eq('universe', l.universe).order('position', { ascending: false }).limit(1).maybeSingle();
      position = last ? last.position + 1 : 0;
    }
    // a lesson saved with no recap clears any it had
    const row = { ...l, recap: l.recap ?? [], position, status: input.status, updated_by: staff.name };

    let saved: { updated_at: string } | null;
    if (isNew) {
      const { data, error } = await db.from('course_lessons').insert(row).select('updated_at').single();
      if (error) throw dbError(error);
      saved = data;
    } else {
      const { data, error } = await db.from('course_lessons').update(row).eq('id', l.id).eq('updated_at', input.base!).select('updated_at').maybeSingle();
      if (error) throw dbError(error);
      if (!data) return stale();
      saved = data;
    }
    await logActivity({ actor, action: isNew ? 'course.lesson.create' : 'course.lesson.update', targetType: 'course_lesson', targetId: l.id,
      before: old ? { status: old.status, universe: old.universe } : undefined, after: { title: l.title, status: input.status, universe: l.universe } });
    refresh();
    const where = input.status === 'draft' ? 'Only the console can see it.'
      : !universe.published ? `It will show once ${universe.world} is published.`
      : input.status === 'live' ? 'Learners can play it now.' : 'It’s on the map as coming soon.';
    return { ok: true, id: l.id, updatedAt: saved!.updated_at, message: `Saved as ${STATUS_LABEL[input.status].toLowerCase()}. ${where}` };
  });
}

/** Deletes a lesson, only if no learner has done it (their progress is kept by its id). */
export async function deleteLesson(id: string): Promise<SaveResult> {
  return run(async () => {
    const { actor } = await requireStaff();
    const db = supabaseAdmin();
    const { data: l } = await db.from('course_lessons').select('id, title, universe, status').eq('id', id).maybeSingle();
    if (!l) throw new UserError('That lesson is already gone.');
    const done = await learnersWho(id);
    if (done) throw new UserError(`${done} learner${done === 1 ? ' has' : 's have'} done this lesson, so it can’t be deleted. Set it to draft to hide it instead.`);
    const { error } = await db.from('course_lessons').delete().eq('id', id);
    if (error) throw dbError(error);
    await logActivity({ actor, action: 'course.lesson.delete', targetType: 'course_lesson', targetId: id, before: l });
    refresh();
    return { ok: true, id, updatedAt: '', message: 'Deleted. Its last version is kept in the history.' };
  });
}

/** Puts a universe's lessons in this order (every one of them). */
export async function reorderLessons(universe: number, ids: string[]): Promise<SaveResult> {
  return run(async () => {
    const { actor } = await requireStaff();
    const { error } = await supabaseAdmin().rpc('course_reorder', { p_universe: universe, p_ids: ids });
    if (error) throw dbError(error);
    await logActivity({ actor, action: 'course.lesson.reorder', targetType: 'course_universe', targetId: String(universe), after: { ids } });
    refresh();
    return { ok: true, id: String(universe), updatedAt: '', message: 'New order saved.' };
  });
}

/* ---------------------------------------------------------------- universes */

export async function saveUniverse(input: { universe: unknown; base: string | null }): Promise<SaveResult> {
  return run(async () => {
    const { actor, staff } = await requireStaff();
    const db = supabaseAdmin();
    const { value: u, problems } = checkUniverse(input.universe);
    if (!u) return { ok: false, error: 'Fix the problems marked in red, then save.', problems };
    const isNew = input.base === null;
    const { data: old } = await db.from('course_universes').select('n, published').eq('n', u.n).maybeSingle();
    if (isNew && old) throw new UserError(`Universe ${u.n} already exists.`);
    if (!isNew && !old) throw new UserError('This universe has been deleted. Reload the page.');
    const row = { ...u, updated_by: staff.name };

    let saved: { updated_at: string } | null;
    if (isNew) {
      const { data, error } = await db.from('course_universes').insert(row).select('updated_at').single();
      if (error) throw dbError(error);
      saved = data;
    } else {
      const { data, error } = await db.from('course_universes').update(row).eq('n', u.n).eq('updated_at', input.base!).select('updated_at').maybeSingle();
      if (error) throw dbError(error);
      if (!data) return stale();
      saved = data;
    }
    await logActivity({ actor, action: isNew ? 'course.universe.create' : 'course.universe.update', targetType: 'course_universe', targetId: String(u.n),
      after: { world: u.world, published: u.published } });
    refresh();
    return { ok: true, id: String(u.n), updatedAt: saved!.updated_at,
      message: u.published ? 'Saved. It’s published: its lessons that aren’t drafts are on the map.' : 'Saved. It’s planned: learners only see its name on the star map.' };
  });
}

/** Deletes a universe that has no lessons. */
export async function deleteUniverse(n: number): Promise<SaveResult> {
  return run(async () => {
    const { actor } = await requireStaff();
    const db = supabaseAdmin();
    const { count } = await db.from('course_lessons').select('id', { count: 'exact', head: true }).eq('universe', n);
    if (count) throw new UserError('Move or delete its lessons first.');
    const { data: u } = await db.from('course_universes').select('n, world').eq('n', n).maybeSingle();
    if (!u) throw new UserError('That universe is already gone.');
    const { error } = await db.from('course_universes').delete().eq('n', n);
    if (error) throw dbError(error);
    await logActivity({ actor, action: 'course.universe.delete', targetType: 'course_universe', targetId: String(n), before: u });
    refresh();
    return { ok: true, id: String(n), updatedAt: '', message: 'Deleted.' };
  });
}

/** Database refusals in plain words. */
function dbError(e: { code?: string; message: string }) {
  if (e.code === '23505' && e.message.includes('course_universes_world')) return new UserError('Another universe already has that name.');
  if (e.code === '23505' && e.message.includes('one_project')) return new UserError('This universe already has its ending project.');
  if (e.code === '23514') return new UserError(e.message.replace(/^.*?: /, ''));
  if (e.code === '23503') return new UserError('That universe doesn’t exist.');
  return new Error(e.message);
}
