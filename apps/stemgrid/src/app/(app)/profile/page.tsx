import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import { fromRow, levelFor, liveStreak, type ProgressRow } from '@/lib/learner';
import { getCourse } from '@/learn/content';
import Shell from '@/learn/Shell';
import type { ParentRow } from '@/lib/parent';
import Profile, { type PlanetRow } from './Profile';

export const metadata: Metadata = { title: 'Profile · StemGrid' };

/* The learner's profile, in the learner app's frame and in the colours of the universe they're in (like /learn):
   a player card, their numbers, the planets they've lit, and the account settings folded away underneath. */
export default async function ProfilePage() {
  const coursing = getCourse();
  const { supabase, user, profile } = await getSession();
  if (!user) redirect('/login?next=/profile');
  if (!profile) redirect('/onboarding');
  const [{ data: { user: full } }, { data: row }, course, { data: parent }] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from('learner_progress').select('*').eq('user_id', user.id).maybeSingle<ProgressRow>(),
    coursing,
    supabase.from('parent_consents').select('parent_name, parent_email, parent_phone, sent_at, approved_at').eq('user_id', user.id).maybeSingle<ParentRow>(),
  ]);
  const usesPassword = (full?.identities ?? []).some(i => i.provider === 'email');
  const name = profile.display_name || profile.username || user.email?.split('@')[0] || '';
  const learner = fromRow(row);

  // every published universe as a planet, a ring lit per lesson done; the one they're in is the first not finished
  const planets: PlanetRow[] = course.universes.map(u => {
    const lessons = u.stops.filter(st => st.kind === 'lesson');
    const project = u.stops.find(st => st.kind === 'project');
    return {
      n: u.n, world: u.world, theme: u.theme,
      lit: lessons.filter(st => learner.lessons[st.id]).length, total: lessons.length,
      done: lessons.every(st => learner.lessons[st.id]) && (!project || !!learner.lessons[project.id]),
    };
  });
  const here = planets.find(p => !p.done) ?? planets[planets.length - 1];
  const lessonsDone = Object.keys(learner.lessons).length;

  return (
    <Shell name={name} avatarUrl={profile.avatar_url} active="/profile" space
      where={here && { n: here.n, world: here.world, part: course.universes.find(u => u.n === here.n)?.part ?? '', theme: here.theme, lit: here.lit, total: here.total }}>
      <Profile
        profile={profile} parent={parent ?? null} name={name} usesPassword={usesPassword} planets={planets} here={here?.n ?? null}
        stats={{ streak: liveStreak(learner), best: learner.streak.best, level: Math.max(1, levelFor(learner.xp)), xp: learner.xp, sparks: learner.sparks, lessons: lessonsDone, universes: planets.filter(p => p.done).length }}
      />
    </Shell>
  );
}
