import { notFound } from 'next/navigation';
import { fromRow } from '@/lib/learner';
import { LESSONS } from '@/learn/lessons';
import Player from '@/learn/play/Player';

export const metadata = { title: 'Lesson preview · StemGrid (dev)' };

/* Any universe lesson in the lesson player, without signing in and whether or not it is live yet, as a brand-new
   learner. Development only, to build and check lessons; nothing is saved (record_lesson needs a session).
   ?at=<n> opens it at step n (counted from 0). */
export default async function LessonPreview({ params, searchParams }: PageProps<'/dev/lesson/[lesson]'>) {
  if (process.env.NODE_ENV === 'production') notFound();
  const { lesson } = await params;
  const { at } = await searchParams;
  if (!LESSONS[lesson]) notFound();
  return <Player lesson={LESSONS[lesson]} member={fromRow(null)} start={Number(at) || 0} />;
}
