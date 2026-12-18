/* A learner's last 7 days, worked out from their lesson attempts (lesson_attempts, migration
   20261227100000_lesson_attempts.sql). Shared by the weekly emails (context.ts) and the parent's page
   (/mail/settings), so the email and the page it links to always show the same numbers. Pure: no database here. */

export type Attempt = {
  lesson_id: string; source?: string | null;
  started_at: string; finished_at: string | null; quit_at: string | null; seen_at: string | null;
};
export type GuideNote = { title: string; note: string };
export type CourseU = { world: string; hook?: string; guide?: GuideNote[]; stops: { id: string; title: string; kind: string }[] };
export type Learned = { title: string; idea: string };

export const WEEK_MS = 7 * 864e5;
/** one attempt counts for at most this long, so a tab left open doesn't fill the week */
export const ATTEMPT_CAP_MS = 30 * 60e3;

/** Real learning time in milliseconds: each attempt from its start to the first of finished, quit or last seen,
    capped at 30 minutes. Only attempts started in the window count; the time before it is cut off. */
export function learningMs(attempts: Attempt[], now = Date.now()): number {
  const since = now - WEEK_MS;
  let total = 0;
  for (const a of attempts) {
    if (a.source === 'backfill') continue;          // made from old finishes: no real start time
    const start = Date.parse(a.started_at);
    if (!(start > since)) continue;
    const ends = [a.finished_at, a.quit_at, a.seen_at].filter(Boolean).map(t => Date.parse(t!)).filter(t => !Number.isNaN(t));
    if (!ends.length) continue;
    const ms = Math.min(...ends) - start;
    if (ms > 0) total += Math.min(ms, ATTEMPT_CAP_MS);
  }
  return total;
}

/** Whole minutes, with a small non-zero time shown as under a minute. */
export function minutesOf(ms: number) {
  const minutes = Math.round(ms / 60e3);
  const under = ms > 0 && minutes < 1;
  return { minutes, under, text: under ? 'under 1 min' : `${minutes} min`, short: under ? '<1' : String(minutes) };
}

/** The first sentence of a field-guide note: the owner's plain-words rule is one short sentence a line. */
export const firstSentence = (s: string) => (s.trim().match(/^.*?[.!?](?=\s|$)/)?.[0] ?? s.trim());

const PROLOGUE: Learned = { title: 'Your first circuit', idea: 'A battery, a wire and an LED make a loop of light.' };

/** A lesson's title and its one-line idea: the universe's field-guide note for it (by title, else by its place among
    the universe's lessons). A project's idea is its universe's hook. */
export function learnedOf(universes: CourseU[], id: string): Learned | null {
  if (id === 'first-circuit') return PROLOGUE;
  for (const u of universes) {
    const stop = u.stops.find(s => s.id === id);
    if (!stop) continue;
    const guide = u.guide ?? [];
    if (stop.kind === 'project') return { title: stop.title, idea: u.hook ? `${u.world}: ${firstSentence(u.hook).replace(/[.!?]?$/, '.')}` : `Finished all of ${u.world}.` };
    const lessons = u.stops.filter(s => s.kind !== 'project');
    const g = guide.find(x => x.title.toLowerCase() === stop.title.toLowerCase()) ?? guide[lessons.indexOf(stop)];
    return { title: stop.title, idea: g?.note ? firstSentence(g.note) : '' };
  }
  return null;
}

/** The lessons finished in the window, newest first, each once, at most `max`. */
export function learnedThisWeek(universes: CourseU[], finishes: { lesson_id: string; finished_at: string }[], max = 4): Learned[] {
  const seen = new Set<string>(), out: Learned[] = [];
  for (const f of [...finishes].sort((a, b) => Date.parse(b.finished_at) - Date.parse(a.finished_at))) {
    if (seen.has(f.lesson_id)) continue;
    seen.add(f.lesson_id);
    const l = learnedOf(universes, f.lesson_id);
    if (l) out.push(l);
    if (out.length >= max) break;
  }
  return out;
}
