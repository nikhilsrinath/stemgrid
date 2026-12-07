/* Every universe lesson that can be played, by id. The Prologue (first-circuit) is the onboarding's own lesson and is
   not here. A lesson listed here also needs `live: true` in course.ts and its XP in guest_lesson_xp() (a migration). */
import { BATTERY_INSIDE } from './battery-inside';
import type { LessonDef } from './types';

export const LESSONS: Record<string, LessonDef> = {
  [BATTERY_INSIDE.id]: BATTERY_INSIDE,
};
