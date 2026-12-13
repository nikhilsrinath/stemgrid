import 'server-only';

/* The shapes analytics_overview() and analytics_lesson() return (migration 20261227100000_lesson_attempts.sql in
   apps/stemgrid), and the console's words for them. Counts only: nothing names a learner. */

export const RANGES = [7, 30, 90, 365] as const;
export const pickDays = (v: string | string[] | undefined) => {
  const n = Number(Array.isArray(v) ? v[0] : v);
  return (RANGES as readonly number[]).includes(n) ? n : 30;
};

export type LessonRow = {
  id: string; universe: number; world: string; title: string; kind: 'lesson' | 'project'; status: string;
  done: number; accuracy: number | null; started: number; completed: number; finished: number; quit: number;
  abandoned: number; open: number; replays: number; minutes: number | null;
};
export type Overview = {
  days: number; from: string; to: string;
  totals: { accounts: number; joined: number; onboarded: number; learners: number; under18: number; under18_approved: number };
  active: { today: number; week: number; month: number };
  series: { day: string; joined: number; active: number; finished: number; quit: number }[];
  retention: { after: number; eligible: number; returned: number }[] | null;
  lessons: LessonRow[];
  sparks: { reason: string; earned: number; spent: number }[];
  hearts: { used: number; bought: number; emptied: number };
  freezes: { won: number; bought: number; used: number };
  store: { item: string; sold: number; sparks: number }[];
  streaks: { label: string; learners: number }[];
  levels: { label: string; learners: number }[];
  ages: { label: string; people: number }[];
  occupations: { label: string; people: number }[];
  mail: { kind: string; sent: number }[];
};
export type LessonDetail = {
  id: string; title: string; world: string; universe: number; kind: string; days: number;
  started: number; finished: number; quit: number; abandoned: number; replays: number; paid: number; minutes: number | null;
  /** stopped before the player saw them (Start pressed but the lesson never opened, or from before attempts were kept) */
  unseen?: number;
  steps: { i: number; kind: string; label: string; reached: number; stopped: number; answered: number; clean: number }[];
};

/** of the attempts that ended, the share finished (null when none ended) */
export const completion = (done: number, quit: number, away: number) => (done + quit + away ? Math.round((100 * done) / (done + quit + away)) : null);
export const pct = (a: number, b: number) => (b ? `${Math.round((100 * a) / b)}%` : '–');
export const num = (n: number | null | undefined) => (n == null ? '–' : n.toLocaleString('en-IN'));
export const shortDay = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
export const longDay = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', timeZone: 'UTC' });

export const SPARK_REASON: Record<string, string> = {
  start: 'Starting balance', lesson: 'New lessons', perfect: 'Perfect lessons', level: 'Level-ups', streak: 'Streak milestones',
  buy: 'Store', claim: 'Guest progress',
};
export const MAIL_KIND: Record<string, string> = {
  welcome: 'Welcome', parent_welcome: 'Parent welcome', parent_reminder: 'Parent reminder', streak_danger: 'Streak on the line',
  streak_milestone: 'Streak milestone', level_up: 'Level up', universe_complete: 'Universe complete', weekly: 'Weekly',
  parent_weekly: 'Parent weekly', afford: 'Can afford a character', comeback_3: 'Comeback, 3 days', comeback_7: 'Comeback, 7 days',
  farewell: 'Comeback, 30 days',
};
export const STEP_KIND: Record<string, string> = { teach: 'Teach', do: 'Task', check: 'Question', order: 'Order', sort: 'Sort' };
export const label = (s: string) => (s ? s[0].toUpperCase() + s.slice(1).replace(/_/g, ' ') : s);
