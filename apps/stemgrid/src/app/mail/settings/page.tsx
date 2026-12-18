import { dayIn, daysBetween } from '@/lib/learner';
import type { Metadata } from 'next';
import { HOME_HREF } from '@/lib/hosts';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { firstName, loadCourse, weekAttempts } from '@/mail/context';
import { learnedThisWeek, learningMs, minutesOf, WEEK_MS } from '@/mail/week';
import { verify } from '@/mail/links';
import { AuthCard, MaxSays } from '@/ui/AuthCard';
import o from '@/onboard/onboard.module.css';
import s from '@/ui/signin.module.css';
import { changeMail } from './actions';

export const metadata: Metadata = { title: 'Email settings', robots: { index: false } };
export const dynamic = 'force-dynamic';

type Q = Promise<Record<string, string | string[] | undefined>>;
const HOURS: [number, string][] = [[8, '8 AM'], [13, '1 PM'], [18, '6 PM'], [20, '8 PM']];

/* Where the "Email settings" and "Unsubscribe" links in Max's emails land, signed so no sign-in is needed. A learner
   turns Max's emails on or off; a parent also sees how their child is doing and picks when their updates come. */
export default async function MailSettings({ searchParams }: { searchParams: Q }) {
  const q = await searchParams;
  const one = (k: string) => { const v = q[k]; return Array.isArray(v) ? v[0] : v; };
  const uid = one('u'), aud = one('a'), sig = one('s');
  const db = supabaseAdmin();
  if (!verify(uid, aud, sig) || !db) return (
    <AuthCard close={HOME_HREF}>
      <MaxSays mood="thinking" oops text="This link doesn’t look right." />
      <h1 className={s.h1}>Link not valid</h1>
      <p className={s.sub}>Open the settings from the bottom of one of our emails, or write to info@stemgrid.in.</p>
    </AuthCard>
  );

  const parent = aud === 'parent';
  const [{ data: set }, { data: prof }, { data: pc }] = await Promise.all([
    db.from('mail_settings').select('learner_on, parent_on, remind_hour').eq('user_id', uid!).maybeSingle(),
    db.from('profiles').select('display_name, age').eq('id', uid!).maybeSingle(),
    parent ? db.from('parent_consents').select('approved_at').eq('user_id', uid!).maybeSingle() : Promise.resolve({ data: null }),
  ]);
  // the child's progress only for the reader mail_audience() picks: an approved parent of an under-18
  const shows = parent && prof?.age != null && prof.age < 18 && !!pc?.approved_at;
  const [{ data: lp }, course, { data: attempts }] = await Promise.all([
    shows ? db.from('learner_progress').select('level, streak_count, streak_last, freezes, tz, lessons').eq('user_id', uid!).maybeSingle() : Promise.resolve({ data: null }),
    shows ? loadCourse(db) : Promise.resolve([]),
    shows ? weekAttempts(db, uid!) : Promise.resolve({ data: null }),
  ]);
  const on = parent ? set?.parent_on ?? true : set?.learner_on ?? true;
  const child = firstName(prof?.display_name, 'your child');
  const asked = one('off') === '1' && on, saved = one('saved');
  const hidden = (<><input type="hidden" name="u" value={uid} /><input type="hidden" name="a" value={aud} /><input type="hidden" name="s" value={sig} /></>);
  const lessons = (lp?.lessons ?? {}) as Record<string, unknown>;
  // the streak as it stands today in the child's time zone (out once more days were missed than freezes cover)
  const streak = lp?.streak_last && daysBetween(lp.streak_last, dayIn(lp.tz)) - 1 <= (lp.freezes ?? 0) ? lp.streak_count : 0;
  const here = course.find(u => u.stops.some(st => st.status === 'live' && !lessons[st.id])) ?? course[course.length - 1];
  // this week, the same numbers as the Sunday report (src/mail/week.ts)
  const since = Date.now() - WEEK_MS;
  const finishes = (attempts ?? []).filter(a => a.finished_at && Date.parse(a.finished_at) > since).map(a => ({ lesson_id: a.lesson_id, finished_at: a.finished_at! }));
  const time = minutesOf(learningMs(attempts ?? []));
  const learned = learnedThisWeek(course, finishes);

  const say = saved === 'off' ? 'Done. I’ll stay quiet. 🤫' : saved === 'on' ? 'Yay, I’m back! ⚡' : saved === 'hour' ? 'Got it. Updates at your time.'
    : asked ? 'Leaving already? One tap and I’ll stop.' : shows ? `Here’s how ${child} is doing.` : 'Your email settings.';
  return (
    <AuthCard close={HOME_HREF}>
      <MaxSays mood={saved === 'off' ? 'winking' : asked ? 'sad' : 'happy'} text={say} />
      <h1 className={s.h1}>{parent ? `${child} on StemGrid` : 'Emails from Max'}</h1>

      {shows && lp && (<>
        <p className={s.note} style={{ margin: '4px 0 8px', fontWeight: 800 }}>This week</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(70px,1fr))', gap: 8, margin: '0 0 12px' }}>
          {([['📚', finishes.length, 'Lessons'], ['⏱️', time.short, 'Minutes'], ['🔥', streak, 'Day streak'], ['⭐', Math.max(1, lp.level), 'Level']] as const).map(([i, v, l]) => (
            <div key={l} style={{ border: '2px solid #eee6dc', borderRadius: 16, padding: '12px 4px', textAlign: 'center' }}>
              <div style={{ fontSize: 18 }}>{i}</div><b style={{ fontSize: 24, display: 'block' }}>{v}</b>
              <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: '.06em', textTransform: 'uppercase', color: '#8a8178' }}>{l}</span>
            </div>
          ))}
        </div>
        {learned.length ? (
          <div style={{ border: '2px solid #eee6dc', borderRadius: 16, padding: '12px 14px', margin: '0 0 12px', textAlign: 'left' }}>
            <p style={{ margin: '0 0 8px', fontSize: 11, fontWeight: 800, letterSpacing: '.06em', textTransform: 'uppercase', color: '#8a8178' }}>What they learned</p>
            {learned.map(l => (
              <div key={l.title} style={{ margin: '0 0 8px' }}>
                <b style={{ fontSize: 14 }}>✅ {l.title}</b>
                {l.idea && <div style={{ fontSize: 13, fontWeight: 600, color: '#6b625b', margin: '2px 0 0 24px' }}>{l.idea}</div>}
              </div>
            ))}
          </div>
        ) : (
          <p className={s.sub}>A chill week so far. {child}’s bench is saved for whenever they’re ready. 🌙</p>
        )}
        <p className={s.note} style={{ margin: '0 0 12px' }}>{time.text} of learning this week · {Object.keys(lessons).length} lessons done in all</p>
      </>)}
      {shows && here && <p className={s.sub}>Now in <b>{here.world}</b>: {here.stops.filter(st => lessons[st.id]).length} of {here.stops.length} stops done.</p>}

      <p className={s.sub}>
        {on ? (parent ? `You get a short report every Sunday and ${child}’s big wins. At most one email a day.` : 'Max emails you about your streak, your wins and your week. At most one a day.')
          : 'Max’s emails are off. You’ll still get account emails (like a password reset).'}
      </p>

      {parent && on && (
        <form action={changeMail} className={s.form}>
          {hidden}<input type="hidden" name="op" value="hour" />
          <p className={s.note} style={{ margin: 0 }}>When should your updates come?</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            {HOURS.map(([h, t]) => (
              <button key={h} name="h" value={h} className={o.btn} style={{ width: 'auto', padding: '10px 16px', ...((set?.remind_hour ?? 18) === h ? {} : { background: '#fff', color: '#1f1a17', boxShadow: '0 4px 0 #e6ddd1', border: '2px solid #e6ddd1' }) }}>{t}</button>
            ))}
          </div>
        </form>
      )}

      <form action={changeMail} className={s.form}>
        {hidden}<input type="hidden" name="op" value={on ? 'off' : 'on'} />
        <button type="submit" className={`${o.btn} ${s.go}`} style={on && !asked ? { background: '#fff', color: '#1f1a17', boxShadow: '0 4px 0 #e6ddd1', border: '2px solid #e6ddd1' } : undefined}>
          {on ? (asked ? 'Yes, unsubscribe me' : 'Turn Max’s emails off') : 'Turn Max’s emails back on'}
        </button>
      </form>
      <p className={s.foot}>We never sell or share your email. Questions: info@stemgrid.in</p>
    </AuthCard>
  );
}
