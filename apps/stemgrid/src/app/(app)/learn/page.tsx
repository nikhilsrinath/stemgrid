import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import { fromRow, type ProgressRow } from '@/lib/learner';
import { getCourse } from '@/learn/content';
import Learn from '@/learn/Learn';
import { needsParent, parentStatus, type ParentRow } from '@/lib/parent';

export const metadata: Metadata = { title: 'Learn · StemGrid' };

/* The learner's home: where sign-up, login and the onboarding all land. The course map comes from the database
   (src/learn/content.ts), fetched alongside the learner's progress. */
export default async function LearnPage({ searchParams }: PageProps<'/learn'>) {
  const coursing = getCourse();
  const { supabase, user, profile } = await getSession();
  if (!user) redirect('/login?next=/learn');
  const [{ data }, course] = await Promise.all([
    supabase.from('learner_progress').select('*').eq('user_id', user.id).maybeSingle<ProgressRow>(),
    coursing,
  ]);
  // under 18 and no parent's approval yet: a small reminder on top
  const parent = needsParent(profile?.age)
    ? parentStatus(profile?.age, (await supabase.from('parent_consents').select('parent_name, parent_email, parent_phone, sent_at, approved_at').eq('user_id', user.id).maybeSingle<ParentRow>()).data)
    : null;
  const outOfHearts = (await searchParams).hearts === '0';   // sent back from a lesson with no hearts left
  const name = profile?.display_name || profile?.username || user.email?.split('@')[0] || '';
  return <Learn learner={fromRow(data)} name={name} avatarUrl={profile?.avatar_url ?? null} course={course} outOfHearts={outOfHearts} parent={parent} />;
}
