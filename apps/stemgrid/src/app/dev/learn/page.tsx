import { notFound } from 'next/navigation';
import { fromRow, FIRST_LESSON } from '@/lib/learner';
import Learn from '@/learn/Learn';

export const metadata = { title: 'Learn preview · StemGrid (dev)' };

/* /learn without signing in, to build and check its look. Development only. ?done=<n> marks the Prologue and the
   first n lessons done (default 2); nothing is saved. */
export default async function LearnPreview({ searchParams }: PageProps<'/dev/learn'>) {
  if (process.env.NODE_ENV === 'production') notFound();
  const { done } = await searchParams;
  const ids = [FIRST_LESSON, 'battery-inside', 'volts-push', 'stacking-cells', 'battery-safety', 'power-station'];
  const at = new Date().toISOString();
  const learner = fromRow(null);
  learner.lessons = Object.fromEntries(ids.slice(0, 1 + (Number(done ?? 2) || 0)).map(id => [id, { xp: 15, accuracy: 1, at }]));
  learner.xp = 140;
  return <Learn learner={learner} name="Max" avatarUrl={null} />;
}
