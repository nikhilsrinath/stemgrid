import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import { fromRow, type ProgressRow } from '@/lib/learner';
import { LIVE } from '@/learn/course';
import Flow from '@/onboard/Flow';

export const metadata: Metadata = { title: 'Lesson · StemGrid' };

/* A lesson for a signed-in learner: the onboarding's lesson, build and rewards, saved to their account. */
export default async function LessonPage({ params }: PageProps<'/learn/[lesson]'>) {
  const { lesson } = await params;
  if (!LIVE.has(lesson)) notFound();
  const { supabase, user } = await getSession();
  if (!user) redirect(`/login?next=/learn/${lesson}`);
  const { data } = await supabase.from('learner_progress').select('*').eq('user_id', user.id).maybeSingle<ProgressRow>();
  return <Flow member={fromRow(data)} />;
}
