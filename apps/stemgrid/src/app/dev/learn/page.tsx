import { notFound } from 'next/navigation';
import { dayOf, fromRow, levelFor, streakSparks } from '@/lib/learner';
import { getCourse } from '@/learn/content';
import Learn from '@/learn/Learn';

export const metadata = { title: 'Learn preview (dev)' };

/* /learn without signing in, to build and check its look. Development only. ?done=<n> marks the Prologue and the
   first n lessons done (default 2); ?streak=<n> gives a streak of n days; ?hearts=<n> leaves n hearts today (0 opens
   the hearts sheet, as a lesson link with none left does); nothing is saved (Start and buying a heart call the real
   actions, which fail without an account); ?buddy=<id> shows that character as the guide; ?u=<n> opens on universe n, as the Universes map does. */
export default async function LearnPreview({ searchParams }: PageProps<'/dev/learn'>) {
  if (process.env.NODE_ENV === 'production') notFound();
  const { done, streak, hearts, buddy, u } = await searchParams;
  const course = await getCourse();
  const ids = course.order;
  const at = new Date().toISOString();
  const learner = fromRow(null);
  learner.lessons = Object.fromEntries(ids.slice(0, 1 + (Number(done ?? 2) || 0)).map(id => [id, { xp: 15, accuracy: 1, at }]));
  learner.xp = 140;
  learner.level = levelFor(learner.xp);
  // ?streak=<n>: a streak of n days ending today, practised today (for screenshots)
  const days = Math.max(0, Math.floor(Number(streak) || 0));
  if (days) {
    const list = Array.from({ length: days }, (_, i) => dayOf(new Date(Date.now() - (days - 1 - i) * 864e5)));
    learner.streak = { ...learner.streak, count: days, best: days, last: list[days - 1], days: list, paid: days, goal: 14, target: 14 };
  }
  // Sparks as the rules would pay them: the 50 to start, 10 a lesson, 10 x L per level reached, streak milestones
  learner.sparks = 50 + 10 * (Object.keys(learner.lessons).length - 1) + Array.from({ length: Math.max(0, learner.level - 1) }, (_, i) => Math.min(10 * (i + 2), 100)).reduce((a, b) => a + b, 0) + streakSparks(days);

  if (hearts !== undefined) learner.hearts = { count: Math.min(5, Math.max(0, Number(hearts) || 0)), day: dayOf(new Date()), bought: 0, paid: [] };

  if (typeof buddy === 'string') learner.buddy = buddy;
  return <Learn learner={learner} name="Max" avatarUrl={null} course={course} outOfHearts={hearts === '0'} look={Number(u) || null} />;
}
