import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import { fromRow, type ProgressRow } from '@/lib/learner';
import { getCourse } from '@/learn/content';
import Learn from '@/learn/Learn';
import { needsParent, parentStatus, type ParentRow } from '@/lib/parent';

export const metadata: Metadata = { title: 'Learn' };

/* The learner's home: where sign-up, login and the onboarding all land. The course map comes from the database
   (src/learn/content.ts), fetched alongside the learner's progress. */
export default async function LearnPage({ searchParams }: PageProps<'/learn'>) {
  const coursing = getCourse();
  const { supabase, user, profile } = await getSession();
  if (!user) redirect('/login?next=/learn');
  // onboarded before the age was asked (13 Dec 2026): answer it first, so an under-18 gets a parent's consent
  if (profile?.onboarded && profile.age == null) redirect('/onboarding?next=/learn');
  const [{ data }, course, { data: paid }] = await Promise.all([
    supabase.from('learner_progress').select('*').eq('user_id', user.id).maybeSingle<ProgressRow>(),
    coursing,
    supabase.rpc('my_paid_lessons'),   // hearts still paid for, as they stand now (an attempt left 2 hours ends)
  ]);
  const row = data && Array.isArray(paid) ? { ...data, hearts_paid: paid as string[] } : data;
  // under 18 and no parent's approval yet: a small reminder on top
  const parent = needsParent(profile?.age)
    ? parentStatus(profile?.age, (await supabase.from('parent_consents').select('parent_name, parent_email, parent_phone, sent_at, approved_at').eq('user_id', user.id).maybeSingle<ParentRow>()).data)
    : null;
  const sp = await searchParams;
  const outOfHearts = sp.hearts === '0';   // sent back from a lesson with no hearts left
  const look = Number(sp.u) || null;       // a universe tapped on the Universes map
  const name = profile?.display_name || profile?.username || user.email?.split('@')[0] || '';
  return <Learn learner={fromRow(row)} name={name} avatarUrl={profile?.avatar_url ?? null} course={course} outOfHearts={outOfHearts} parent={parent} look={look} />;
}
