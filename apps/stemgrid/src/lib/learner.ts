/* A learner's progress: XP, Maker level, the daily streak, lessons done, parts learned and the onboarding answers.
   Guests keep it in localStorage['sg:learner'] (this module is the only thing that touches it). After sign-up,
   /start/saved hands it to claim_guest_progress() (supabase/migrations/20261204100000_learner_progress.sql), which
   merges it into the learner_progress row, and the guest copy is cleared. The rules here (XP per lesson, levels,
   streak days) must stay in step with that function. Days are the learner's own local dates, YYYY-MM-DD. */

export type Goal = 'robots' | 'lights' | 'alarms' | 'games' | 'home' | 'exploring';
export type Who = 'student' | 'teacher' | 'parent' | 'hobbyist';
export type Age = '8-10' | '11-13' | '14-17' | '18+';
export type Heard = 'school' | 'friends' | 'youtube' | 'instagram' | 'lab' | 'search' | 'other';
export type Experience = 'new' | 'some' | 'built';
export type PartName = 'battery' | 'led' | 'resistor' | 'wire';

export type Answers = { goal?: Goal; role?: Who; age?: Age; heard?: Heard; level?: Experience };
export type LessonResult = { xp: number; accuracy: number; at: string };
export type StreakGoal = 3 | 7 | 14 | 30;

export type Learner = {
  v: 1;
  answers: Answers;
  xp: number;
  level: number;
  streak: { count: number; best: number; last: string | null; goal: StreakGoal | null; days: string[] };
  lessons: Record<string, LessonResult>;
  parts: PartName[];
  /** the guest onboarding is finished: /start shows progress, not the questions */
  finished: boolean;
  updatedAt: string;
};

export const KEY = 'sg:learner';
export const FIRST_LESSON = 'first-circuit';
/** XP for finishing a lesson, plus one for each exercise right first time (the first lesson: 10 + 5 = 15). */
export const LESSON_XP = 10;
export const STREAK_GOALS: StreakGoal[] = [3, 7, 14, 30];

export const levelFor = (xp: number) => (xp > 0 ? 1 + Math.floor(xp / 120) : 0);

const pad = (n: number) => String(n).padStart(2, '0');
export const dayOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const today = () => dayOf(new Date());
export const daysBefore = (day: string, n: number) => { const [y, m, d] = day.split('-').map(Number); return dayOf(new Date(y, m - 1, d - n)); };

export const fresh = (): Learner => ({
  v: 1, answers: {}, xp: 0, level: 0,
  streak: { count: 0, best: 0, last: null, goal: null, days: [] },
  lessons: {}, parts: [], finished: false, updatedAt: new Date().toISOString(),
});

export function loadLearner(): Learner {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const l = JSON.parse(raw) as Learner;
    if (l?.v !== 1 || typeof l.xp !== 'number' || !l.streak) return fresh();
    return { ...fresh(), ...l, streak: { ...fresh().streak, ...l.streak } };
  } catch {
    return fresh();
  }
}

export function saveLearner(l: Learner) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...l, updatedAt: new Date().toISOString() })); } catch { /* private mode: progress lasts the visit */ }
}

export function clearLearner() {
  try { localStorage.removeItem(KEY); } catch { /* nothing to clear */ }
}

/** The streak as it stands today: a streak whose last day is before yesterday has gone out. */
export function liveStreak(l: Learner, day = today()) {
  const { last, count } = l.streak;
  return last === day || last === daysBefore(day, 1) ? count : 0;
}

/** Marks today as an active day. */
export function practise(l: Learner, day = today()): Learner {
  const s = l.streak;
  if (s.last === day) return l;
  const count = s.last === daysBefore(day, 1) ? s.count + 1 : 1;
  const days = [...s.days.filter(d => d >= daysBefore(day, 13) && d !== day), day].sort();
  return { ...l, streak: { ...s, count, best: Math.max(s.best, count), last: day, days } };
}

/** Records a finished lesson (counted once) and the day's practice. */
export function finishLesson(l: Learner, id: string, firstTry: number, total: number, parts: PartName[]) {
  const accuracy = total ? Math.round((firstTry / total) * 100) : 100;
  const gained = l.lessons[id] ? 0 : LESSON_XP + firstTry;
  const xp = l.xp + gained, before = l.level;
  const next = practise({
    ...l, xp, level: Math.max(l.level, levelFor(xp)),
    lessons: l.lessons[id] ? l.lessons : { ...l.lessons, [id]: { xp: gained, accuracy, at: new Date().toISOString() } },
    parts: [...new Set([...l.parts, ...parts])],
  });
  return { learner: next, gained, accuracy, levelUp: next.level > before };
}

/** The current week, Monday first, for the streak strip: each day's letter and whether it was active. */
export function week(l: Learner, day = today()) {
  const [y, m, d] = day.split('-').map(Number), now = new Date(y, m - 1, d), mon = (now.getDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, i) => {
    const date = dayOf(new Date(y, m - 1, d - mon + i));
    return { letter: 'MTWTFSS'[i], date, done: l.streak.days.includes(date), today: date === day, future: date > day };
  });
}

/** A learner_progress row, as the server returns it (dates are YYYY-MM-DD strings). */
export type ProgressRow = {
  xp: number; level: number; streak_count: number; streak_best: number; streak_last: string | null;
  streak_goal: number | null; active_days: string[]; lessons: Record<string, LessonResult>; parts: string[]; answers: Answers;
  updated_at?: string;
};

/** A signed-in learner's row, in the same shape as a guest's progress (a missing row is a fresh learner). */
export function fromRow(r: ProgressRow | null | undefined): Learner {
  if (!r) return { ...fresh(), finished: true };
  return {
    v: 1, answers: r.answers ?? {}, xp: r.xp, level: r.level,
    streak: { count: r.streak_count, best: r.streak_best, last: r.streak_last, goal: (r.streak_goal as StreakGoal | null) ?? null, days: r.active_days ?? [] },
    lessons: r.lessons ?? {}, parts: (r.parts ?? []) as PartName[], finished: true, updatedAt: r.updated_at ?? new Date().toISOString(),
  };
}
