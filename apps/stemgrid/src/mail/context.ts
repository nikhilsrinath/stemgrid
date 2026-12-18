import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import { xpAt, xpToNext } from '@/lib/learner';
import type { Audience } from './links';
import { learnedThisWeek, learningMs, minutesOf, WEEK_MS, type Attempt, type GuideNote, type Learned } from './week';

/* Everything an email needs to know about its learner, read with the secret key at send time (never from what was
   queued, so the numbers are the latest): who reads it, their progress, the course, this week. */

export type Theme = { c: string; c2: string; dk: string; ink: string; day?: boolean };
export type Stop = { id: string; title: string; kind: 'lesson' | 'project'; status: 'live' | 'soon' };
export type Universe = { n: number; world: string; part: string; hook?: string; guide?: GuideNote[]; theme: Theme; stops: Stop[] };
export type Done = Record<string, { xp: number; accuracy: number; at: string }>;
export type Day = 'on' | 'frz' | 'today' | '';

export type Ctx = {
  uid: string; aud: Audience; kind: string; data: Record<string, unknown>;
  to: string;               // the address this goes to
  first: string;            // the learner's first name
  parent?: string;          // the parent's name (parent emails and the approval)
  level: number; xpInto: number; xpNeed: number;
  streak: number; best: number; freezes: number; sparks: number; goal: number | null;
  lessons: Done; tz: string;
  week: Day[];              // this week, Monday to Sunday, in their time zone
  universes: Universe[];    // the published ones, in order
  here: Universe;           // the one they're in
  next?: Stop;              // their next live stop there
  doneIn: (u: Universe) => number;
  weekly: {
    lessons: number; xp: number; sparks: number; perDay: number[]; titles: string[]; best?: { title: string; accuracy: number };
    minutes: number; time: string; timeShort: string;   // real learning time, e.g. 12 / "12 min" / "12" ("under 1 min" / "<1")
    learned: Learned[];                                 // up to 4 lessons finished, each with its one-line idea
  };
};

export const firstName = (name: string | null | undefined, fallback = 'there') => (name ?? '').trim().split(/\s+/)[0] || fallback;

/** YYYY-MM-DD of a moment in a time zone */
export const localDay = (d: Date, tz: string) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const addDays = (day: string, n: number) => { const d = new Date(`${day}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

export async function loadCourse(db: SupabaseClient): Promise<Universe[]> {
  const [{ data: us }, { data: ls }] = await Promise.all([
    db.from('course_universes').select('n, world, part, hook, theme, guide').eq('published', true).order('n'),
    db.from('course_lessons').select('id, universe, title, kind, status, position').in('status', ['live', 'soon']).order('position'),
  ]);
  return (us ?? []).map(u => ({
    n: u.n, world: u.world, part: u.part, hook: u.hook ?? undefined, theme: u.theme as Theme,
    guide: (Array.isArray(u.guide) ? u.guide : []).filter((g: GuideNote) => g?.title && g?.note).map((g: GuideNote) => ({ title: g.title, note: g.note })),
    stops: (ls ?? []).filter(l => l.universe === u.n).map(l => ({ id: l.id, title: l.title, kind: l.kind, status: l.status })),
  }));
}

export async function loadCtx(db: SupabaseClient, row: { user_id: string; audience: Audience; kind: string; data: Record<string, unknown> }): Promise<Ctx | { skip: string }> {
  const uid = row.user_id;
  const [{ data: prof }, { data: lp }, { data: pc }, { data: au }, universes, { data: ledger }, { data: runs }] = await Promise.all([
    db.from('profiles').select('display_name, age').eq('id', uid).maybeSingle(),
    db.from('learner_progress').select('xp, level, streak_count, streak_last, streak_best, streak_goal, freezes, sparks, lessons, tz, active_days, frozen_days').eq('user_id', uid).maybeSingle(),
    db.from('parent_consents').select('parent_name, parent_email, approved_at').eq('user_id', uid).maybeSingle(),
    db.auth.admin.getUserById(uid),
    loadCourse(db),
    db.from('sparks_ledger').select('amount').eq('user_id', uid).gt('amount', 0).gt('created_at', new Date(Date.now() - 7 * 864e5).toISOString()),
    // this learner's attempts of the last 7 days (started or finished in it): finishes, replays included, and time
    weekAttempts(db, uid),
  ]);
  if (!prof) return { skip: 'no profile' };
  const minor = prof.age != null && prof.age < 18;
  let to: string | undefined;
  if (row.audience === 'parent') {
    if (!minor) return { skip: 'parent email for an adult' };
    if (!pc?.parent_email || (!pc.approved_at && row.kind !== 'parent_reminder')) return { skip: 'parent not approved' };
    to = pc.parent_email;
  } else {
    if (minor) return { skip: 'learner email for an under-18' };
    to = au?.user?.email;
  }
  if (!to) return { skip: 'no address' };

  const tz = lp?.tz || 'Asia/Kolkata';
  const lessons = (lp?.lessons ?? {}) as Done;
  const today = localDay(new Date(), tz);
  const dow = (new Date(`${today}T12:00:00Z`).getUTCDay() + 6) % 7;          // Monday 0
  const monday = addDays(today, -dow);
  const active = new Set<string>(lp?.active_days ?? []), frozen = new Set<string>(lp?.frozen_days ?? []);
  const week: Day[] = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(monday, i);
    return active.has(d) ? 'on' : frozen.has(d) ? 'frz' : d === today ? 'today' : '';
  });

  const doneIn = (u: Universe) => u.stops.filter(s => lessons[s.id]).length;
  const here = universes.find(u => u.stops.some(s => s.status === 'live' && !lessons[s.id])) ?? universes[universes.length - 1];
  const next = here?.stops.find(s => s.status === 'live' && !lessons[s.id]);

  // this week: every lesson finished in the last 7 days, replays too, by day (Mon..Sun); XP and the best run come from
  // the new lessons among them (a replay earns no XP)
  const since = Date.now() - 7 * 864e5;
  const recent = Object.entries(lessons).filter(([, v]) => v?.at && Date.parse(v.at) > since);
  const finishes: { lesson_id: string; finished_at: string }[] = runs
    ? runs.filter(a => a.finished_at && Date.parse(a.finished_at) > since).map(a => ({ lesson_id: a.lesson_id, finished_at: a.finished_at! }))
    : recent.map(([id, v]) => ({ lesson_id: id, finished_at: v.at }));
  const time = minutesOf(runs ? learningMs(runs) : 0);
  const title = (id: string) => universes.flatMap(u => u.stops).find(s => s.id === id)?.title ?? (id === 'first-circuit' ? 'Your first circuit' : id);
  const perDay = Array(7).fill(0);
  for (const f of finishes) { const d = localDay(new Date(f.finished_at), tz); const i = (new Date(`${d}T12:00:00Z`).getUTCDay() + 6) % 7; perDay[i]++; }
  const bestRun = [...recent].sort((a, b) => (b[1].accuracy ?? 0) - (a[1].accuracy ?? 0))[0];

  const level = lp?.level ?? 0;
  // the streak as it stands today (as liveStreak() in learner.ts): out once more days were missed than freezes cover
  const last: string | null = lp?.streak_last ?? null;
  const missed = last ? Math.round((Date.parse(`${today}T12:00:00Z`) - Date.parse(`${last}T12:00:00Z`)) / 864e5) - 1 : Infinity;
  const liveCount = missed <= (lp?.freezes ?? 0) ? lp?.streak_count ?? 0 : 0;
  return {
    uid, aud: row.audience, kind: row.kind, data: row.data ?? {}, to,
    first: firstName(prof.display_name), parent: pc?.parent_name ? firstName(pc.parent_name) : undefined,
    level, xpInto: Math.max(0, (lp?.xp ?? 0) - xpAt(Math.max(1, level))), xpNeed: xpToNext(level),
    streak: liveCount, best: lp?.streak_best ?? 0, freezes: lp?.freezes ?? 0, sparks: lp?.sparks ?? 0, goal: lp?.streak_goal ?? null,
    lessons, tz, week, universes, here, next, doneIn,
    weekly: {
      lessons: finishes.length, xp: recent.reduce((a, [, v]) => a + (v.xp ?? 0), 0),
      sparks: (ledger ?? []).reduce((a, r) => a + r.amount, 0), perDay,
      titles: finishes.map(f => title(f.lesson_id)),
      best: bestRun ? { title: title(bestRun[0]), accuracy: bestRun[1].accuracy } : undefined,
      minutes: time.minutes, time: time.text, timeShort: time.short,
      learned: learnedThisWeek(universes, finishes),
    },
  };
}

/** One learner's lesson attempts started or finished in the last 7 days. Only ever called with the id of the reader's
    own learner (a verified email link or queued row), with the secret key, so no other learner's rows are read. */
export async function weekAttempts(db: SupabaseClient, uid: string): Promise<{ data: Attempt[] | null }> {
  const since = new Date(Date.now() - WEEK_MS).toISOString();
  const { data, error } = await db.from('lesson_attempts').select('lesson_id, source, started_at, finished_at, quit_at, seen_at')
    .eq('user_id', uid).or(`started_at.gt.${since},finished_at.gt.${since}`).limit(1000);
  return { data: error ? null : (data as Attempt[]) };
}
