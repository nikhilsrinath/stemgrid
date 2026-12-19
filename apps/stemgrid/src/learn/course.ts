/* The course map on /learn: a Prologue (the onboarding's first circuit), then Universes. Each universe is one part of
   electronics (Battery, Wire, LED…) with four lessons and an ending project, its own world and colours (the full plan
   of 30 is docs/universe-plan.html).

   The content is data, not code: universes and lessons live in Supabase and the StemGrid team edits them on the console
   (apps/portal, Course). The format, and the checks both sides run, are the shared package @stemgrid/course
   (packages/course). This app reads it through src/learn/content.ts. What stays in code is what is drawn: Max's moods,
   the scenes, the pictures, the stop glyphs and the guide icons. The checks below make sure the package's lists and
   the drawings here name exactly the same things, so a lesson can never ask for something that isn't drawn. */
import type { GuideIcon, Mood as CourseMood, PartName as CoursePart, SceneId } from '@stemgrid/course';
import { PROLOGUE } from '@stemgrid/course';
import type { IconName } from '@/onboard/icons';
import type { Mood } from '@/onboard/stage';
import { FIRST_LESSON, type PartName } from '@/lib/learner';

export type { AtlasEntry, Glyph, Lesson, Stop, Theme, Universe } from '@stemgrid/course';
export type { Course } from '@stemgrid/course';
export { PROLOGUE, GALAXIES, galaxyOf, counted } from '@stemgrid/course';

/* ---- compile-time: the package's vocabularies match what this app draws (a mismatch fails the build) */
type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
const sync: {
  moods: Same<Mood, CourseMood>;
  parts: Same<PartName, CoursePart>;
  icons: Same<IconName, GuideIcon>;
} = { moods: true, parts: true, icons: true };
void sync;
// the onboarding's lesson id is the Prologue's
const prologueId: typeof PROLOGUE.id = FIRST_LESSON;
void prologueId;
// Glyphs, pictures and scenes are checked where they are drawn: GlyphIcon (art.tsx) and Pic (play/scenes.tsx) are
// Records over every id, and Scene (play/scenes.tsx) handles every SceneId.
export type { SceneId };
