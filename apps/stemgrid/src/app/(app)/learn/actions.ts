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

/* Start was pressed on a lesson: start_lesson() takes a heart if it is a new lesson not paid for yet (replays and the
   Prologue are free) and says how many are left. `hearts: false` means there was none to take. */
export type StartResult = { ok: true; hearts: number } | { ok: false; reason: 'hearts' | 'error' };
export async function startLesson(lesson: string, tz: string | null): Promise<StartResult> {
  const supabase = await supabaseServer();
  const { data, error } = await supabase.rpc('start_lesson', { p_lesson: lesson, p_tz: tz });
  if (error || !data) return { ok: false, reason: error?.message.includes('no hearts') ? 'hearts' : 'error' };
  revalidatePath('/learn');
  return { ok: true, hearts: (data as { hearts: number }).hearts };
}

export async function setStreakGoal(goal: StreakGoal): Promise<Result> {
  const supabase = await supabaseServer();
  const { data, error } = await supabase.rpc('set_streak_goal', { g: goal });
  if (error || !data) return { ok: false, error: error?.message ?? 'Could not save.' };
  revalidatePath('/learn');
  return { ok: true, row: data as ProgressRow };
}
