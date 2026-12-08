/* A universe lesson, as data: a list of steps that the lesson player (src/learn/play/Player.tsx) runs in order.
   Every lesson teaches before it asks, in four phases: Meet (what it is), Play (try it in a live scene), Do (a small
   task) and Check (questions only on what was shown). Scenes are the animated pictures in src/learn/play/scenes.tsx,
   named here by id so a scene can be reused by many lessons. */
import type { PartName } from '@/lib/learner';
import type { Mood } from '@/onboard/stage';

export type Phase = 'meet' | 'play' | 'do' | 'check';
export type SceneId = 'cutaway' | 'loop' | 'terminals' | 'volts' | 'pushLab' | 'machines'
  | 'stack' | 'nineInside' | 'drain' | 'short' | 'shortFind' | 'station';
export type SceneProps = Record<string, string | number | boolean>;
/** Small animated pictures that check options can be drawn as (src/learn/play/scenes.tsx Pic). */
export type PicId = 'pump' | 'pour' | 'shine' | 'near' | 'all' | 'atBulb' | 'gone' | 'back'
  | 'bigD' | 'aaCell' | 'coinCell' | 'nineCell' | 'blown' | 'dim' | 'justRight'
  | 'stack2' | 'stack3' | 'stackFlip' | 'shorted' | 'bulbLoop' | 'openLoop' | 'flatMeter';

export type Step =
  /** Max explains, over a scene. With `task`, the scene has something to do first (open it, close the switch); then
      Max says `after`. `hint` is the footer's nudge while the task waits. */
  | { kind: 'teach'; phase: Phase; say: string; mood?: Mood; scene?: SceneId; props?: SceneProps; task?: boolean; after?: string; afterMood?: Mood; hint?: string }
  /** a task in a scene that counts as an exercise: right first time if there was no wrong move */
  | { kind: 'do'; phase: 'do'; say: string; mood?: Mood; scene: SceneId; props?: SceneProps; after: string; hint?: string }
  /** a question, asked by Max: one right option, and why (shown either way). Answered by tapping an option, drawn as
      a picture when `pics` gives one per option; or, with `tapScene`, by tapping the scene itself (the scene maps what
      was tapped to an option). With `blank`, a sentence with a gap (___) that the picked option fills, beside the
      picture `art`. */
  | { kind: 'check'; phase: 'check'; ask: string; options: string[]; answer: number; why: string; mood?: Mood;
      pics?: PicId[]; scene?: SceneId; props?: SceneProps; tapScene?: boolean; blank?: string; art?: PicId }
  /** a question answered by putting things in order: `items` are listed in the right order and shown in the order
      `show` gives (indexes into items); `low` and `high` name the two ends of the scale. */
  | { kind: 'order'; phase: 'check'; ask: string; items: { label: string; pic?: PicId }[]; show: number[]; low: string; high: string;
      why: string; mood?: Mood }
  /** a question answered by sorting cards into two bins, one card at a time: `bins` are the two names, each item says
      which bin (0 or 1) it belongs in */
  | { kind: 'sort'; phase: 'check'; ask: string; bins: [string, string]; items: { label: string; bin: 0 | 1 }[]; why: string; mood?: Mood };

export type LessonDef = {
  id: string;
  title: string;
  /** the universe it belongs to (course.ts) */
  universe: number;
  /** parts the learner meets, added to their progress */
  parts: PartName[];
  steps: Step[];
  /** what Max says when the lesson's ring lights on the planet (for the project: when the universe is complete) */
  ring: string;
  /** the universe's ending project: finishing it completes the universe (Max's send-off show, not a ring) */
  project?: boolean;
};

/** The exercises in a lesson: its Do and Check steps. XP is 10 plus one for each right first time, and
    guest_lesson_xp() on the server must allow that much. */
export const exercises = (l: LessonDef) => l.steps.filter(s => s.kind !== 'teach').length;
