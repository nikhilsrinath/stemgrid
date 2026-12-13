/* A learner's progress: XP, Maker level, Sparks, the daily streak, lessons done, parts learned and the onboarding answers.
   Guests keep it in localStorage['sg:learner'] (this module is the only thing that touches it). After sign-up,
   /start/saved hands it to claim_guest_progress() (supabase/migrations/20261204100000_learner_progress.sql), which
   merges it into the learner_progress row, and the guest copy is cleared. The rules here (XP per lesson, levels,
   Sparks, streak days) must stay in step with the server's (record_lesson and claim_guest_progress, migration
   20261209100000_sparks_and_levels.sql; freezes and goals: 20261210100000_streak_freeze.sql and
   20261225100000_streak_no_revive.sql; hearts: 20261218100000_hearts.sql). For a signed-in learner the server's numbers always win; a guest's Sparks are
   only shown, and are worked out again from their lessons when claimed. Days are the learner's own local dates (the
   server works out a signed-in learner's day itself, from their time zone, timeZone()). */

export type Goal = 'robots' | 'gadgets' | 'fun' | 'games' | 'home' | 'exploring';
export type Who = 'school' | 'college' | 'student' | 'working' | 'business' | 'teacher' | 'parent' | 'hobbyist';
/** Asked on /start until 13 Dec 2026 (now only on /onboarding); kept for progress saved before then. */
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
  /** Sparks, the one currency: earned in lessons, level-ups and streak milestones, spent in the marketplace */
  sparks: number;
  /** paid: streak milestones are paid up to this day count (a new streak starts again from 0).
      freezes: streak freezes held (at most FREEZE_MAX); frozen: the days a freeze covered.
      target: the streak count that completes the goal (null: worked out at the next lesson);
      floor: the last goal reached in this streak (the next one must be bigger). */
  streak: {
    count: number; best: number; last: string | null; goal: StreakGoal | null; days: string[]; paid: number;
    freezes: number; frozen: string[]; target: number | null; floor: number;
  };
  /** Hearts, the daily lesson limit (signed-in learners only; a guest plays only the Prologue, which is free).
      count: held now; day: the learner's day they were last topped up; bought: bought on that day;
      paid: new lessons with a paid attempt still running (opening them again carries it on for free; after Leave, or
      2 hours with nothing done, the next attempt costs another heart: lesson_attempts on the server). */
  hearts: { count: number; day: string | null; bought: number; paid: string[] };
  lessons: Record<string, LessonResult>;
  parts: PartName[];
  /** the guest onboarding is finished: /start shows progress, not the questions */
  finished: boolean;
  /** the character picked in the store (learner_progress.buddy): it guides them on /learn and in lessons. Missing: Max */
  buddy?: string;
  updatedAt: string;
};

export const KEY = 'sg:learner';
export const FIRST_LESSON = 'first-circuit';
/** XP for finishing a lesson, plus one for each exercise right first time (the first lesson: 10 + 5 = 15). */
export const LESSON_XP = 10;
export const STREAK_GOALS: StreakGoal[] = [3, 7, 14, 30];

/* Levels: the XP to go from level L to L + 1 is 20 + 20 × L, never more than 300. Level 2 at 40 XP, 3 at 100, 4 at 180. */
export const xpToNext = (level: number) => Math.min(20 + 20 * Math.max(1, level), 300);
/** The total XP a level starts at (level 1 at 0). */
export function xpAt(level: number) {
  let t = 0;
  for (let l = 1; l < level; l++) t += xpToNext(l);
  return t;
}
export function levelFor(xp: number) {
  if (xp <= 0) return 0;
  let level = 1, reach = xpToNext(1);
  while (xp >= reach) { level++; reach += xpToNext(level); }
  return level;
}

/* Sparks. A new lesson 10, +5 if perfect, a replay 0; reaching level L (2 and up) 10 × L, at most 100; streak
   milestones 3 / 7 / 14 / 30 days 15 / 50 / 100 / 250, then 250 every 30 days. Everyone starts with 50. */
export const START_SPARKS = 50;
export const LESSON_SPARKS = 10;
export const PERFECT_SPARKS = 5;
export const levelSparks = (from: number, to: number) => {
  let n = 0;
  for (let l = Math.max(from + 1, 2); l <= to; l++) n += Math.min(100, 10 * l);
  return n;
};
export const streakSparks = (days: number) =>
  (days >= 3 ? 15 : 0) + (days >= 7 ? 50 : 0) + (days >= 14 ? 100 : 0) + Math.floor(Math.max(0, days) / 30) * 250;
export type SparksEarned = { lesson: number; perfect: number; level: number; streak: number; total: number };

/* Streak freezes. A missed day uses one when the learner next practises (one per missed day): the streak carries on,
   but a frozen day doesn't add to it. Reaching the chosen goal pays GOAL_FREEZES; then a bigger goal is picked, and
   after 30 it carries on at 30. The store sells them for FREEZE_PRICE Sparks. A streak that has already gone out
   (more days missed than freezes held) stays out: freezes got afterwards protect the next streak, never bring an
   old one back (buy_item() settles it first on the server, settleStreak() here). */
export const FREEZE_MAX = 5;
export const FREEZE_PRICE = 200;
export const GOAL_FREEZES: Record<StreakGoal, number> = { 3: 0, 7: 1, 14: 2, 30: 4 };
/** The streak count that completes a goal of g days, for a streak now at n: the next multiple of g above n. */
export const goalTarget = (g: number, n: number) => g * (Math.floor(Math.max(0, n) / g) + 1);
/** What a day's practice did to the streak: freezes used on missed days, freezes won and the goal reached. */
export type StreakNews = { used: number; won: number; reached: StreakGoal | null };

/* Hearts. 3 free a day (topped back up to 3 when the learner's day turns; bought ones on top are kept, up to
   HEARTS_MAX). A lesson not finished before costs 1 for each attempt, paid when Start is pressed (quitting it, or leaving it
   2 hours, ends the attempt); replays and the Prologue are
   free. The store sells one for HEART_PRICE Sparks, at most HEARTS_BUY_DAY a day. The server decides (start_lesson,
   record_lesson, buy_item); these are for showing them. */
export const HEARTS_DAY = 3;
export const HEARTS_MAX = 5;
export const HEART_PRICE = 100;
export const HEARTS_BUY_DAY = 2;

const pad = (n: number) => String(n).padStart(2, '0');
export const dayOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const today = () => dayOf(new Date());
export const daysBefore = (day: string, n: number) => { const [y, m, d] = day.split('-').map(Number); return dayOf(new Date(y, m - 1, d - n)); };
/** Whole days from a to b (YYYY-MM-DD). */
export const daysBetween = (a: string, b: string) => {
  const t = (s: string) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((t(b) - t(a)) / 864e5);
};
/** The device's time zone (e.g. Asia/Kolkata), which the server uses to work out the learner's day. */
export const timeZone = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || null; } catch { return null; } };

export const fresh = (): Learner => ({
  v: 1, answers: {}, xp: 0, level: 0, sparks: START_SPARKS,
  streak: { count: 0, best: 0, last: null, goal: null, days: [], paid: 0, freezes: 0, frozen: [], target: null, floor: 0 },
  hearts: { count: HEARTS_DAY, day: null, bought: 0, paid: [] },
  lessons: {}, parts: [], finished: false, updatedAt: new Date().toISOString(),
});

export function loadLearner(): Learner {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const l = JSON.parse(raw) as Learner;
    if (l?.v !== 1 || typeof l.xp !== 'number' || !l.streak) return fresh();
    // progress saved before Sparks: start at 50, count streak milestones already reached as paid, new level curve
    const sparks = typeof l.sparks === 'number' ? Math.max(0, Math.floor(l.sparks)) : START_SPARKS;
    const paid = typeof l.streak.paid === 'number' ? l.streak.paid : l.streak.count ?? 0;
    return { ...fresh(), ...l, sparks, level: Math.max(l.level ?? 0, levelFor(l.xp)), streak: { ...fresh().streak, ...l.streak, paid } };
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

/** The streak as it stands today: it goes out once more days were missed than freezes can cover. */
export function liveStreak(l: Learner, day = today()) {
  const { last, count, freezes } = l.streak;
  return last && daysBetween(last, day) - 1 <= freezes ? count : 0;
}

/** Ends a streak that has already gone out (as the server's settle_streak() does before a freeze is bought), so
    freezes got afterwards can't bring it back. The last day is kept. */
export function settleStreak(l: Learner, day = today()): Learner {
  const s = l.streak;
  if (s.count === 0 || !s.last || liveStreak(l, day) > 0) return l;
  return { ...l, streak: { ...s, count: 0, paid: 0, floor: 0, target: null } };
}

/** The hearts as they stand today: a new day tops them up to HEARTS_DAY and clears the day's purchases. */
export function liveHearts(l: Learner, day = today()) {
  const h = l.hearts ?? fresh().hearts;
  return !h.day || day > h.day ? { ...h, count: Math.max(h.count, HEARTS_DAY), bought: 0, day } : h;
}
/** Today's date (YYYY-MM-DD) in a time zone, for the server, which has no local date of its own. */
export const dayIn = (tz: string | undefined) => {
  try { return new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'Asia/Kolkata' }).format(new Date()); } catch { return today(); }
};
/** Does opening this lesson cost a heart? A lesson not finished before and not paid for yet (the Prologue is free). */
export const heartDue = (l: Learner, id: string) => id !== FIRST_LESSON && !l.lessons[id] && !(l.hearts?.paid ?? []).includes(id);

/** Marks today as an active day: moves the streak on, uses freezes on missed days and pays a reached goal. */
export function advance(l: Learner, day = today()): { learner: Learner; news: StreakNews } {
  const s = { ...l.streak }, news: StreakNews = { used: 0, won: 0, reached: null };
  if (s.last === day) return { learner: l, news };
  const gap = s.last ? daysBetween(s.last, day) - 1 : -1;
  if (gap === 0 && s.count > 0) s.count += 1;
  else if (gap >= 1 && gap <= s.freezes && s.count > 0) {   // frozen: only a streak still running
    s.freezes -= gap; news.used = gap;
    s.frozen = [...s.frozen, ...Array.from({ length: gap }, (_, i) => daysBefore(day, gap - i))];
    s.count += 1;
  } else { s.count = 1; s.paid = 0; s.floor = 0; s.target = null; }
  if (s.goal && s.target == null) s.target = goalTarget(s.goal, s.count - 1);
  if (s.goal && s.target != null && s.count >= s.target) {
    news.won = Math.min(FREEZE_MAX - s.freezes, GOAL_FREEZES[s.goal]); news.reached = s.goal;
    s.freezes += news.won;
    if (s.goal === 30) s.target = goalTarget(30, s.count);
    else { s.floor = s.goal; s.goal = null; s.target = null; }
  }
  const keep = (d: string) => d >= daysBefore(day, 13);
  s.days = [...s.days.filter(d => keep(d) && d !== day), day].sort();
  s.frozen = s.frozen.filter(keep);
  s.best = Math.max(s.best, s.count); s.last = day;
  return { learner: { ...l, streak: s }, news };
}
export const practise = (l: Learner, day = today()) => advance(l, day).learner;

/** Sets a streak goal (one bigger than the last reached; the server checks the same). */
export function chooseGoal(l: Learner, g: StreakGoal, day = today()): Learner {
  return { ...l, streak: { ...l.streak, goal: g, target: goalTarget(g, liveStreak(l, day)) } };
}
/** The goals a learner may pick now: bigger than the last goal reached in this streak (30 always). */
export const goalChoices = (l: Learner, day = today()) => {
  const floor = liveStreak(l, day) ? l.streak.floor : 0;
  return STREAK_GOALS.filter(g => g > floor || g === 30);
};

/** Records a finished lesson (counted once: a replay earns no XP and no Sparks), the day's practice and the Sparks earned. */
export function finishLesson(l: Learner, id: string, firstTry: number, total: number, parts: PartName[]) {
  const accuracy = total ? Math.round((firstTry / total) * 100) : 100;
  const isNew = !l.lessons[id];
  const gained = isNew ? LESSON_XP + firstTry : 0;
  const xp = l.xp + gained, before = l.level, level = Math.max(l.level, levelFor(xp));
  const { learner: practised, news } = advance({
    ...l, xp, level,
    lessons: isNew ? { ...l.lessons, [id]: { xp: gained, accuracy, at: new Date().toISOString() } } : l.lessons,
    parts: [...new Set([...l.parts, ...parts])],
  });
  const s = practised.streak;
  const earned = {
    lesson: isNew ? LESSON_SPARKS : 0,
    perfect: isNew && firstTry === total ? PERFECT_SPARKS : 0,
    level: levelSparks(before, level),
    streak: Math.max(0, streakSparks(s.count) - streakSparks(s.paid)),
  };
  const sparks: SparksEarned = { ...earned, total: earned.lesson + earned.perfect + earned.level + earned.streak };
  const next = { ...practised, sparks: l.sparks + sparks.total, streak: { ...s, paid: Math.max(s.paid, s.count) } };
  return { learner: next, gained, accuracy, levelUp: level > before, sparks, news };
}

/** The current week, Monday first, for the streak strip: each day's letter and whether it was active. */
export function week(l: Learner, day = today()) {
  const [y, m, d] = day.split('-').map(Number), now = new Date(y, m - 1, d), mon = (now.getDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, i) => {
    const date = dayOf(new Date(y, m - 1, d - mon + i));
    const done = l.streak.days.includes(date);
    return { letter: 'MTWTFSS'[i], date, done, frozen: !done && l.streak.frozen.includes(date), today: date === day, future: date > day };
  });
}

/** A learner_progress row, as the server returns it (dates are YYYY-MM-DD strings). */
export type ProgressRow = {
  xp: number; level: number; sparks?: number; streak_count: number; streak_best: number; streak_last: string | null;
  streak_goal: number | null; streak_paid?: number; freezes?: number; frozen_days?: string[]; goal_target?: number | null;
  goal_floor?: number; hearts?: number; hearts_day?: string | null; hearts_bought?: number; hearts_paid?: string[];
  tz?: string; buddy?: string; active_days: string[]; lessons: Record<string, LessonResult>; parts: string[]; answers: Answers;
  updated_at?: string;
};

/** A signed-in learner's row, in the same shape as a guest's progress (a missing row is a fresh learner). */
export function fromRow(r: ProgressRow | null | undefined): Learner {
  if (!r) return { ...fresh(), finished: true };
  return {
    v: 1, answers: r.answers ?? {}, xp: r.xp, level: r.level, sparks: r.sparks ?? START_SPARKS,
    streak: { count: r.streak_count, best: r.streak_best, last: r.streak_last, goal: (r.streak_goal as StreakGoal | null) ?? null, days: r.active_days ?? [], paid: r.streak_paid ?? 0,
      freezes: r.freezes ?? 0, frozen: r.frozen_days ?? [], target: r.goal_target ?? null, floor: r.goal_floor ?? 0 },
    hearts: { count: r.hearts ?? HEARTS_DAY, day: r.hearts_day ?? null, bought: r.hearts_bought ?? 0, paid: r.hearts_paid ?? [] },
    lessons: r.lessons ?? {}, parts: (r.parts ?? []) as PartName[], finished: true, updatedAt: r.updated_at ?? new Date().toISOString(),
    buddy: r.buddy ?? undefined,
  };
}
