/* A universe lesson, as data: a list of steps that the lesson player (src/learn/play/Player.tsx) runs in order.
   Every lesson teaches before it asks, in four phases: Meet (what it is), Play (try it in a live scene), Do (a small
   task) and Check (questions only on what was shown). Scenes are the animated pictures in src/learn/play/scenes.tsx,
   named here by id so a scene can be reused by many lessons. */
import type { PartName } from '@/lib/learner';
import type { Mood } from '@/onboard/stage';

export type Phase = 'meet' | 'play' | 'do' | 'check';
export type SceneId = 'cutaway' | 'loop' | 'terminals';
export type SceneProps = Record<string, string | number | boolean>;
/** Small animated pictures that check options can be drawn as (src/learn/play/scenes.tsx Pic). */
export type PicId = 'pump' | 'pour' | 'shine' | 'near' | 'all' | 'atBulb' | 'gone' | 'back';

export type Step =
  /** Max explains, over a scene. With `task`, the scene has something to do first (open it, close the switch); then
      Max says `after`. */
  | { kind: 'teach'; phase: Phase; say: string; mood?: Mood; scene?: SceneId; props?: SceneProps; task?: boolean; after?: string; afterMood?: Mood }
  /** a task in a scene that counts as an exercise: right first time if there was no wrong move */
  | { kind: 'do'; phase: 'do'; say: string; mood?: Mood; scene: SceneId; props?: SceneProps; after: string }
  /** a question, asked by Max: one right option, and why (shown either way). Answered by tapping an option, drawn as
      a picture when `pics` gives one per option; or, with `tapScene`, by tapping the scene itself (the scene maps what
      was tapped to an option). */
  | { kind: 'check'; phase: 'check'; ask: string; options: string[]; answer: number; why: string; mood?: Mood;
      pics?: PicId[]; scene?: SceneId; props?: SceneProps; tapScene?: boolean };

export type LessonDef = {
  id: string;
  title: string;
  /** the universe it belongs to (course.ts) */
  universe: number;
  /** parts the learner meets, added to their progress */
  parts: PartName[];
  steps: Step[];
  /** what Max says when the lesson's ring lights on the planet */
  ring: string;
};

/** The exercises in a lesson: its Do and Check steps. XP is 10 plus one for each right first time, and
    guest_lesson_xp() on the server must allow that much. */
export const exercises = (l: LessonDef) => l.steps.filter(s => s.kind !== 'teach').length;
