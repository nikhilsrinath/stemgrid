import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import { FIRST_LESSON, dayIn, fromRow, heartDue, liveHearts, type ProgressRow } from '@/lib/learner';
import { getCourse, getLesson } from '@/learn/content';
import Player from '@/learn/play/Player';
import Flow from '@/onboard/Flow';
import { toldBy } from '@/market/catalog';

export const metadata: Metadata = { title: 'Lesson' };

/* A lesson for a signed-in learner, saved to their account. The Prologue (first-circuit) is the onboarding's lesson,
   build and rewards; every universe lesson comes from the database (only live ones) and runs in the lesson player.
   A new lesson needs a heart for each attempt: Start on /learn pays it (start_lesson), or the player when it opens
   the attempt (open_attempt); someone who arrives here with none left and no paid attempt running goes back to
   /learn, which offers a heart from the store. */
export default async function LessonPage({ params }: PageProps<'/learn/[lesson]'>) {
  const { lesson: id } = await params;
  const first = id === FIRST_LESSON;
  // the lesson and the map load while the session is checked
  const loading = first ? null : Promise.all([getLesson(id), getCourse()]);
  loading?.catch(() => {});
  const { supabase, user } = await getSession();
  if (!user) redirect(`/login?next=/learn/${encodeURIComponent(id)}`);
  const [{ data: row }, content, { data: paid }] = await Promise.all([
    supabase.from('learner_progress').select('*').eq('user_id', user.id).maybeSingle<ProgressRow>(),
    loading,
    supabase.rpc('my_paid_lessons'),   // a heart pays for one attempt: these are still running
  ]);
  const data = row && Array.isArray(paid) ? { ...row, hearts_paid: paid as string[] } : row;
  if (first) return <Flow member={fromRow(data)} />;
  const member = fromRow(data);
  if (heartDue(member, id) && liveHearts(member, dayIn(data?.tz)).count < 1) redirect('/learn?hearts=0');
  const [lesson, course] = content!;
  const universe = lesson && course.universes.find(u => u.n === lesson.universe);
  if (!lesson || !universe) notFound();
  const next = course.atlas.find(a => a.n > universe.n) ?? null;
  return <Player lesson={toldBy(lesson, member.buddy)} universe={universe} next={next} member={member} />;
}
