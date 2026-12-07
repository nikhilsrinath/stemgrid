import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import { fromRow, type ProgressRow } from '@/lib/learner';
import Learn from '@/learn/Learn';

export const metadata: Metadata = { title: 'Learn · StemGrid' };

/* The learner's home: where sign-up, login and the onboarding all land. */
export default async function LearnPage() {
  const { supabase, user, profile } = await getSession();
  if (!user) redirect('/login?next=/learn');
  const { data } = await supabase.from('learner_progress').select('*').eq('user_id', user.id).maybeSingle<ProgressRow>();
  const name = profile?.display_name || profile?.username || user.email?.split('@')[0] || '';
  return <Learn learner={fromRow(data)} name={name} avatarUrl={profile?.avatar_url ?? null} />;
}
