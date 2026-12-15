import { notFound } from 'next/navigation';
import { fromRow } from '@/lib/learner';
import { getCourse } from '@/learn/content';
import Universes from '@/learn/Universes';

export const metadata = { title: 'Universes preview (dev)' };

/* The Universes map without signing in, to build and check its look and the way into a universe. Development only.
   ?done=<n> marks the Prologue and the first n lessons done (default 2), as /dev/learn does, and a tapped universe opens
   there with the same ?done; ?buddy=<id> shows that character. Nothing is saved. */
export default async function UniversesPreview({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  if (process.env.NODE_ENV === 'production') notFound();
  const { done, buddy } = await searchParams;
  const course = await getCourse();
  const n = Number(done ?? 2) || 0;
  const at = new Date().toISOString();
  const learner = fromRow(null);
  learner.lessons = Object.fromEntries(course.order.slice(0, 1 + n).map(id => [id, { xp: 15, accuracy: 1, at }]));
  if (typeof buddy === 'string') learner.buddy = buddy;
  const base = `/dev/learn?done=${n}${typeof buddy === 'string' ? `&buddy=${encodeURIComponent(buddy)}` : ''}`;
  return <Universes learner={learner} name="Max" avatarUrl={null} course={course} base={base} />;
}
