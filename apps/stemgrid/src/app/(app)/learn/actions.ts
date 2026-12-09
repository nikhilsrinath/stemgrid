'use server';

import { revalidatePath } from 'next/cache';
import { supabaseServer } from '@/lib/supabase/server';
import type { ProgressRow, StreakGoal } from '@/lib/learner';

type Result = { ok: true; row: ProgressRow } | { ok: false; error: string };

/* A signed-in learner finished a lesson. record_lesson() checks everything (known lesson, XP once) and works out the
   learner's day itself from their time zone (`tz`, the device's; a change is only taken when it can't move the day). */
export async function recordLesson(lesson: string, firstTry: number, total: number, tz: string | null): Promise<Result> {
  const supabase = await supabaseServer();
  const { data, error } = await supabase.rpc('record_lesson', { p_lesson: lesson, p_first_try: firstTry, p_total: total, p_tz: tz });
  if (error || !data) return { ok: false, error: error?.message ?? 'Could not save.' };
  revalidatePath('/learn');
  return { ok: true, row: data as ProgressRow };
}

export async function setStreakGoal(goal: StreakGoal): Promise<Result> {
  const supabase = await supabaseServer();
  const { data, error } = await supabase.rpc('set_streak_goal', { g: goal });
  if (error || !data) return { ok: false, error: error?.message ?? 'Could not save.' };
  revalidatePath('/learn');
  return { ok: true, row: data as ProgressRow };
}
