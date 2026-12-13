import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { emailParent } from '@/lib/parent-consent';
import { loadCtx } from './context';
import { deliver } from './deliver';
import type { Audience } from './links';
import { PRIORITY, TEMPLATES } from './templates';

/* Sends Max's queued emails (mail_outbox; supabase/migrations/20261224100000_mail.sql). Called every hour by
   /api/cron/mail (pg_cron), and right away after a welcome is queued. Rules from the approved plan:
     - at most one of these emails a day per inbox: when several are due, the most important goes and the rest are
       skipped (they'd be stale by tomorrow);
     - the reader can turn them off (mail_settings), and an email that no longer fits is skipped (e.g. a streak alert
       when the lesson is already done);
     - account emails (the parent reminder) don't count and can't be turned off. */

const ACCOUNT = new Set(['parent_reminder']);

type Row = { id: number; user_id: string; kind: string; audience: Audience; data: Record<string, unknown>; attempts: number; created_at: string };
const CAPPED = 'one a day: already emailed today';

/** Sends what's due (or only one learner's, for the welcome right after onboarding). Returns what happened. */
export async function sendDue(only?: { userId: string }) {
  const db = supabaseAdmin();
  if (!db) return { error: 'SUPABASE_SECRET_KEY not set' };
  let q = db.from('mail_outbox').select('id, user_id, kind, audience, data, attempts, created_at').eq('status', 'queued')
    .lte('send_after', new Date().toISOString()).order('send_after').limit(200);
  if (only) q = q.eq('user_id', only.userId);
  const { data: rows, error } = await q;
  if (error) return { error: error.message };

  const done = (id: number, status: 'sent' | 'skipped' | 'failed' | 'queued', note?: string, attempts?: number) =>
    db.from('mail_outbox').update({ status, note: note ?? null, ...(status === 'sent' ? { sent_at: new Date().toISOString() } : {}), ...(attempts != null ? { attempts } : {}) }).eq('id', id);

  // group by reader: one email each
  const groups = new Map<string, Row[]>();
  for (const r of (rows ?? []) as Row[]) {
    const k = ACCOUNT.has(r.kind) ? `acct:${r.id}` : `${r.user_id}:${r.audience}`;
    groups.set(k, [...(groups.get(k) ?? []), r]);
  }

  const out = { sent: 0, skipped: 0, failed: 0 };
  for (const [k, list] of groups) {
    list.sort((a, b) => PRIORITY.indexOf(a.kind) - PRIORITY.indexOf(b.kind));
    const [row, ...rest] = list;
    for (const r of rest) { await done(r.id, 'skipped', `one a day: ${row.kind} went instead`); out.skipped++; }

    // the parent reminder is the approval email again, with a fresh link
    if (row.kind === 'parent_reminder') {
      const { data: prof } = await db.from('profiles').select('display_name').eq('id', row.user_id).maybeSingle();
      const ok = (await emailParent(row.user_id, prof?.display_name ?? '', { reminder: true })) === 'sent';
      await done(row.id, ok ? 'sent' : 'skipped', ok ? undefined : 'already approved or not sendable');
      ok ? out.sent++ : out.skipped++;
      continue;
    }

    const why = await stale(db, row, k);
    if (why === CAPPED && Date.now() - Date.parse(row.created_at) < 48 * 3600e3) {
      // already emailed today: try again tomorrow, same time
      await db.from('mail_outbox').update({ send_after: new Date(Date.now() + 22 * 3600e3).toISOString(), note: 'waiting: one a day' }).eq('id', row.id);
      out.skipped++; continue;
    }
    if (why) { await done(row.id, 'skipped', why); out.skipped++; continue; }
    const make = TEMPLATES[row.kind];
    if (!make) { await done(row.id, 'failed', 'no template'); out.failed++; continue; }
    const ctx = await loadCtx(db, row);
    if ('skip' in ctx) { await done(row.id, 'skipped', ctx.skip); out.skipped++; continue; }

    const res = await deliver(ctx.to, make(ctx), { uid: row.user_id, aud: row.audience });
    if (res.ok) { await done(row.id, 'sent', res.id); out.sent++; }
    else if (row.attempts + 1 >= 3) { await done(row.id, 'failed', res.error, row.attempts + 1); out.failed++; }
    else { await done(row.id, 'queued', res.error, row.attempts + 1); out.failed++; }
  }
  return out;
}

/** Why a queued email shouldn't go any more, or null. */
async function stale(db: NonNullable<ReturnType<typeof supabaseAdmin>>, row: Row, groupKey: string): Promise<string | null> {
  const [{ data: set }, { data: lp }, { count }] = await Promise.all([
    db.from('mail_settings').select('learner_on, parent_on').eq('user_id', row.user_id).maybeSingle(),
    db.from('learner_progress').select('streak_last, tz').eq('user_id', row.user_id).maybeSingle(),
    db.from('mail_outbox').select('id', { count: 'exact', head: true }).eq('user_id', row.user_id).eq('audience', row.audience)
      .eq('status', 'sent').neq('kind', 'parent_reminder').gt('sent_at', new Date(Date.now() - 20 * 3600e3).toISOString()),
  ]);
  if (set && (row.audience === 'learner' ? !set.learner_on : !set.parent_on)) return 'turned off';
  if ((count ?? 0) > 0 && !groupKey.startsWith('acct:')) return CAPPED;
  const last = row.data?.last as string | undefined;
  if (last && lp?.streak_last && lp.streak_last !== last) return 'they came back';
  if (row.kind === 'streak_danger' && lp?.streak_last) {
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: lp.tz || 'Asia/Kolkata' }).format(new Date());
    if (lp.streak_last >= today) return 'lesson already done today';
  }
  return null;
}
