import { notFound } from 'next/navigation';
import { fromRow } from '@/lib/learner';
import { getCourse, getLesson } from '@/learn/content';
import Player from '@/learn/play/Player';
import { toldBy } from '@/market/catalog';

export const metadata = { title: 'Lesson preview (dev)' };

/* Any live universe lesson in the lesson player, without signing in, as a brand-new learner. Development only;
   nothing is saved (record_lesson needs a session). ?at=<n> opens it at step n (counted from 0); ?buddy=<id> plays it
   with that character as the guide (as if picked in the store); ?files=1 plays the lesson from packages/course/content
   rather than the database (a rewrite not pushed yet). Drafts are previewed
   from the console's lesson editor instead (its Preview button opens /preview/lesson with the unsaved lesson). */
export default async function LessonPreview({ params, searchParams }: PageProps<'/dev/lesson/[lesson]'>) {
  if (process.env.NODE_ENV === 'production') notFound();
  const { lesson: id } = await params;
  const { at, buddy, files } = await searchParams;
  const member = { ...fromRow(null), buddy: typeof buddy === 'string' ? buddy : undefined };
  const [lesson, course] = await Promise.all([getLesson(id, files === '1'), getCourse()]);
  const universe = lesson && course.universes.find(u => u.n === lesson.universe);
  if (!lesson || !universe) notFound();
  const next = course.atlas.find(a => a.n > universe.n) ?? null;
  return <Player lesson={toldBy(lesson, member.buddy)} universe={universe} next={next} member={member} start={Number(at) || 0} />;
}
