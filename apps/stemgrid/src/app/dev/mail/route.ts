import { notFound } from 'next/navigation';
import type { NextRequest } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { loadCourse, type Ctx, type Universe } from '@/mail/context';
import { deliver } from '@/mail/deliver';
import type { Audience } from '@/mail/links';
import { TEMPLATES } from '@/mail/templates';
import { learnedOf } from '@/mail/week';
import { approvalMail } from '@/lib/parent-consent';
import { AUTH_SUBJECTS, confirmTemplate, recoveryTemplate } from '@/mail/auth';

/* Development only. /dev/mail lists Max's emails; /dev/mail?k=<kind>&a=learner|parent shows one with the mock
   learners of the approved designs (Aarav, 19; Diya, 12, and her mum Priya); add &send=1 to email it to MAIL_TEST_TO
   (k=all sends every one). The weekly emails take &w=busy (default), quiet (0 lessons) or one (1 lesson).
   Links in it point at the app but carry a pretend learner id. */
export const dynamic = 'force-dynamic';

const PARENT_KINDS = ['parent_welcome', 'streak_milestone', 'level_up', 'universe_complete', 'parent_weekly', 'comeback_3', 'comeback_7', 'farewell'];
const LEARNER_KINDS = ['welcome', 'streak_danger', 'streak_milestone', 'level_up', 'universe_complete', 'afford', 'weekly', 'comeback_3', 'comeback_7', 'farewell'];
const DATA: Record<string, Record<string, unknown>> = { streak_milestone: { days: 7 }, level_up: { level: 6 }, universe_complete: { universe: 3 }, afford: { item: 'nikolas' } };

type WeekKind = 'busy' | 'quiet' | 'one';
function mock(kind: string, aud: Audience, universes: Universe[], wk: WeekKind = 'busy'): Ctx {
  const lit = universes.slice(0, 2).flatMap(u => u.stops).concat(universes[2]?.stops.slice(0, 3) ?? []);
  const lessons = Object.fromEntries(lit.map((s, i) => [s.id, { xp: 15, accuracy: i % 3 ? 88 : 100, at: new Date(Date.now() - (i % 6) * 864e5).toISOString() }]));
  const here = universes[2] ?? universes[0];
  return {
    uid: '00000000-0000-4000-8000-000000000000', aud, kind, data: DATA[kind] ?? {}, to: '',
    first: aud === 'parent' ? 'Diya' : 'Aarav', parent: aud === 'parent' ? 'Priya' : undefined,
    level: 5, xpInto: 60, xpNeed: 120, streak: 12, best: 12, freezes: 1, sparks: 1560, goal: 14,
    lessons, tz: 'Asia/Kolkata', week: ['on', 'on', 'on', 'on', 'on', 'today', ''], universes, here,
    next: here.stops.find(s => !lessons[s.id]),
    doneIn: u => u.stops.filter(s => lessons[s.id]).length,
    weekly: mockWeek(wk, here),
    ...(wk === 'quiet' ? { streak: 0, week: ['', '', '', '', '', 'today', ''] as Ctx['week'] } : wk === 'one' ? { streak: 1, week: ['', '', 'on', '', '', 'today', ''] as Ctx['week'] } : {}),
  };
}

function mockWeek(wk: WeekKind, here: Universe): Ctx['weekly'] {
  const learned = (n: number) => here.stops.slice(0, n).map(s => learnedOf([here], s.id)!).filter(Boolean);
  if (wk === 'quiet') return { lessons: 0, xp: 0, sparks: 0, perDay: [0, 0, 0, 0, 0, 0, 0], titles: [], minutes: 0, time: '0 min', timeShort: '0', learned: [] };
  if (wk === 'one') return { lessons: 1, xp: 15, sparks: 10, perDay: [0, 0, 1, 0, 0, 0, 0], titles: [here.stops[0]?.title ?? 'Meet the LED'], minutes: 4, time: '4 min', timeShort: '4', learned: learned(1), best: { title: here.stops[0]?.title ?? 'Meet the LED', accuracy: 88 } };
  return { lessons: 5, xp: 140, sparks: 85, perDay: [1, 2, 0, 1, 1, 0, 0], titles: here.stops.slice(0, 3).map(s => s.title), minutes: 38, time: '38 min', timeShort: '38', learned: learned(4), best: { title: here.stops[2]?.title ?? 'Meet the LED', accuracy: 100 } };
}

export async function GET(req: NextRequest) {
  if (process.env.NODE_ENV === 'production') notFound();
  const db = supabaseAdmin();
  if (!db) return new Response('SUPABASE_SECRET_KEY is needed to read the course', { status: 500 });
  const universes = await loadCourse(db);
  const q = req.nextUrl.searchParams, k = q.get('k'), aud = (q.get('a') === 'parent' || (!q.get('a') && k?.startsWith('parent_')) ? 'parent' : 'learner') as Audience;
  const wk = (['quiet', 'one'].includes(q.get('w') ?? '') ? q.get('w') : 'busy') as WeekKind;

  if (!k) {
    const row = (kinds: string[], a: Audience) => kinds.map(x => `<li><a href="?k=${x}&a=${a}">${x}</a> · <a href="?k=${x}&a=${a}&send=1">send</a></li>`).join('');
    return new Response(`<body style="font:16px system-ui;padding:30px"><h1>Max’s emails</h1><h2>Account</h2><ul>${['auth_confirm', 'auth_recovery', 'approval', 'approval_reminder'].map(x => `<li><a href="?k=${x}">${x}</a> · <a href="?k=${x}&send=1">send</a></li>`).join('')}</ul><h2>Learner (18+)</h2><ul>${row(LEARNER_KINDS, 'learner')}</ul><h2>Parent</h2><ul>${row(PARENT_KINDS, 'parent')}</ul><p><a href="?k=all&send=1">send all</a> to MAIL_TEST_TO</p>`, { headers: { 'content-type': 'text/html; charset=utf-8' } });
  }
  // the account emails: 03 the parent approval (and its reminder), 01 / 02 the Supabase templates
  const extra: Record<string, () => { subject: string; html: string; text: string; preview: string }> = {
    approval: () => approvalMail({ first: 'Diya', age: 12, link: `${req.nextUrl.origin}/parent/approve?t=test`, origin: req.nextUrl.origin, reminder: false }),
    approval_reminder: () => approvalMail({ first: 'Diya', age: 12, link: `${req.nextUrl.origin}/parent/approve?t=test`, origin: req.nextUrl.origin, reminder: true }),
    auth_confirm: () => ({ subject: AUTH_SUBJECTS.confirmation, html: confirmTemplate(), text: '', preview: '' }),
    auth_recovery: () => ({ subject: AUTH_SUBJECTS.recovery, html: recoveryTemplate(), text: '', preview: '' }),
  };
  // ?k=auth_write: writes 01 / 02 into supabase/templates for `supabase config push`, pictures on the live host
  if (k === 'auth_write') {
    const { writeFile, mkdir } = await import('node:fs/promises');
    const live = (h: string) => h.replaceAll(`${process.env.MAIL_ASSET_URL ?? ''}/mail/`, 'https://www.stemgrid.in/mail/');
    await mkdir('supabase/templates', { recursive: true });
    await writeFile('supabase/templates/confirmation.html', live(confirmTemplate()));
    await writeFile('supabase/templates/recovery.html', live(recoveryTemplate()));
    return Response.json({ written: ['supabase/templates/confirmation.html', 'supabase/templates/recovery.html'] });
  }
  if (extra[k]) {
    const m = extra[k]();
    if (q.get('send') && process.env.MAIL_TEST_TO) return Response.json(await deliver(process.env.MAIL_TEST_TO, { ...m, subject: `[test] ${m.subject}`, text: m.text || m.subject }));
    return new Response(m.html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
  }
  const list: [string, Audience][] = k === 'all' ? [...LEARNER_KINDS.map(x => [x, 'learner'] as [string, Audience]), ...PARENT_KINDS.map(x => [x, 'parent'] as [string, Audience])] : [[k, aud]];
  if (q.get('send')) {
    const to = process.env.MAIL_TEST_TO;
    if (!to) return new Response('Set MAIL_TEST_TO in .env.local', { status: 400 });
    const out = [];
    for (const [kind, a] of list) {
      const mail = TEMPLATES[kind]?.(mock(kind, a, universes, wk));
      if (mail) out.push({ kind, a, ...(await deliver(to, { ...mail, subject: `[test${q.get("tag") ? ` ${q.get("tag")}` : ""}] ${mail.subject}` }, { uid: '00000000-0000-4000-8000-000000000000', aud: a })) });
      await new Promise(r => setTimeout(r, 600));   // Resend allows a few a second
    }
    return Response.json(out);
  }
  const make = TEMPLATES[k];
  if (!make) notFound();
  return new Response(make(mock(k, aud, universes, wk)).html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
}
