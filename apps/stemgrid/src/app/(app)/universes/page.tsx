import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import { fromRow, type ProgressRow } from '@/lib/learner';
import { getCourse } from '@/learn/content';
import Universes from '@/learn/Universes';

export const metadata: Metadata = { title: 'Universes' };

/* The Universes map: every universe as its planet (src/learn/Universes.tsx). The StemGrid logo and the nav's
   Universes open it; tapping a planet goes into that universe on /learn. */
export default async function UniversesPage() {
  const coursing = getCourse();
  const { supabase, user, profile } = await getSession();
  if (!user) redirect('/login?next=/universes');
  const [{ data }, course] = await Promise.all([
    supabase.from('learner_progress').select('*').eq('user_id', user.id).maybeSingle<ProgressRow>(),
    coursing,
  ]);
  const name = profile?.display_name || profile?.username || user.email?.split('@')[0] || '';
  return <Universes learner={fromRow(data)} name={name} avatarUrl={profile?.avatar_url ?? null} course={course} />;
}
