/* Every universe lesson that can be played, by id. The Prologue (first-circuit) is the onboarding's own lesson and is
   not here. A lesson listed here also needs `live: true` in course.ts and its XP in guest_lesson_xp() (a migration). */
import { BATTERY_INSIDE } from './battery-inside';
import { VOLTS_PUSH } from './volts-push';
import { STACKING_CELLS } from './stacking-cells';
import { BATTERY_SAFETY } from './battery-safety';
import { POWER_STATION } from './power-station';
import type { LessonDef } from './types';

export const LESSONS: Record<string, LessonDef> = {
  [BATTERY_INSIDE.id]: BATTERY_INSIDE,
  [VOLTS_PUSH.id]: VOLTS_PUSH,
  [STACKING_CELLS.id]: STACKING_CELLS,
  [BATTERY_SAFETY.id]: BATTERY_SAFETY,
  [POWER_STATION.id]: POWER_STATION,
};
