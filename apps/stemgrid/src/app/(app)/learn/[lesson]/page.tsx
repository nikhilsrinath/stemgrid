import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import { FIRST_LESSON, fromRow, type ProgressRow } from '@/lib/learner';
import { LIVE } from '@/learn/course';
import { LESSONS } from '@/learn/lessons';
import Player from '@/learn/play/Player';
import Flow from '@/onboard/Flow';

export const metadata: Metadata = { title: 'Lesson · StemGrid' };

/* A lesson for a signed-in learner, saved to their account. The Prologue (first-circuit) is the onboarding's lesson,
   build and rewards; every universe lesson runs in the lesson player. */
export default async function LessonPage({ params }: PageProps<'/learn/[lesson]'>) {
  const { lesson } = await params;
  if (!LIVE.has(lesson) || (lesson !== FIRST_LESSON && !LESSONS[lesson])) notFound();
  const { supabase, user } = await getSession();
  if (!user) redirect(`/login?next=/learn/${lesson}`);
  const { data } = await supabase.from('learner_progress').select('*').eq('user_id', user.id).maybeSingle<ProgressRow>();
  if (lesson === FIRST_LESSON) return <Flow member={fromRow(data)} />;
  return <Player lesson={LESSONS[lesson]} member={fromRow(data)} />;
}
