import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import { FIRST_LESSON, fromRow, type ProgressRow } from '@/lib/learner';
import { getCourse, getLesson } from '@/learn/content';
import Player from '@/learn/play/Player';
import Flow from '@/onboard/Flow';

export const metadata: Metadata = { title: 'Lesson · StemGrid' };

/* A lesson for a signed-in learner, saved to their account. The Prologue (first-circuit) is the onboarding's lesson,
   build and rewards; every universe lesson comes from the database (only live ones) and runs in the lesson player. */
export default async function LessonPage({ params }: PageProps<'/learn/[lesson]'>) {
  const { lesson: id } = await params;
  const first = id === FIRST_LESSON;
  // the lesson and the map load while the session is checked
  const loading = first ? null : Promise.all([getLesson(id), getCourse()]);
  loading?.catch(() => {});
  const { supabase, user } = await getSession();
  if (!user) redirect(`/login?next=/learn/${encodeURIComponent(id)}`);
  const [{ data }, content] = await Promise.all([
    supabase.from('learner_progress').select('*').eq('user_id', user.id).maybeSingle<ProgressRow>(),
    loading,
  ]);
  if (first) return <Flow member={fromRow(data)} />;
  const [lesson, course] = content!;
  const universe = lesson && course.universes.find(u => u.n === lesson.universe);
  if (!lesson || !universe) notFound();
  const next = course.atlas.find(a => a.n > universe.n) ?? null;
  return <Player lesson={lesson} universe={universe} next={next} member={fromRow(data)} />;
}
