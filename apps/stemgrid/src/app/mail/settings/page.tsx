import { dayIn, daysBetween } from '@/lib/learner';
import type { Metadata } from 'next';
import { HOME_HREF } from '@/lib/hosts';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { firstName, loadCourse } from '@/mail/context';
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
  const [{ data: set }, { data: prof }, { data: lp }, course] = await Promise.all([
    db.from('mail_settings').select('learner_on, parent_on, remind_hour').eq('user_id', uid!).maybeSingle(),
    db.from('profiles').select('display_name').eq('id', uid!).maybeSingle(),
    parent ? db.from('learner_progress').select('level, streak_count, streak_last, freezes, tz, lessons').eq('user_id', uid!).maybeSingle() : Promise.resolve({ data: null }),
    parent ? loadCourse(db) : Promise.resolve([]),
  ]);
  const on = parent ? set?.parent_on ?? true : set?.learner_on ?? true;
  const child = firstName(prof?.display_name, 'your child');
  const asked = one('off') === '1' && on, saved = one('saved');
  const hidden = (<><input type="hidden" name="u" value={uid} /><input type="hidden" name="a" value={aud} /><input type="hidden" name="s" value={sig} /></>);
  const lessons = (lp?.lessons ?? {}) as Record<string, unknown>;
  // the streak as it stands today in the child's time zone (out once more days were missed than freezes cover)
  const streak = lp?.streak_last && daysBetween(lp.streak_last, dayIn(lp.tz)) - 1 <= (lp.freezes ?? 0) ? lp.streak_count : 0;
  const here = course.find(u => u.stops.some(st => st.status === 'live' && !lessons[st.id])) ?? course[course.length - 1];

  const say = saved === 'off' ? 'Done. I’ll stay quiet. 🤫' : saved === 'on' ? 'Yay, I’m back! ⚡' : saved === 'hour' ? 'Got it. Updates at your time.'
    : asked ? 'Leaving already? One tap and I’ll stop.' : parent ? `Here’s how ${child} is doing.` : 'Your email settings.';
  return (
    <AuthCard close={HOME_HREF}>
      <MaxSays mood={saved === 'off' ? 'winking' : asked ? 'sad' : 'happy'} text={say} />
      <h1 className={s.h1}>{parent ? `${child} on StemGrid` : 'Emails from Max'}</h1>

      {parent && lp && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, margin: '6px 0 14px' }}>
          {[['⭐', Math.max(1, lp.level), 'Level'], ['🔥', streak, 'Day streak'], ['💡', Object.keys(lessons).length, 'Lessons']].map(([i, v, l]) => (
            <div key={String(l)} style={{ border: '2px solid #eee6dc', borderRadius: 16, padding: '12px 6px', textAlign: 'center' }}>
              <div style={{ fontSize: 18 }}>{i}</div><b style={{ fontSize: 24, display: 'block' }}>{v}</b>
              <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.06em', textTransform: 'uppercase', color: '#8a8178' }}>{l}</span>
            </div>
          ))}
        </div>
      )}
      {parent && here && <p className={s.sub}>Now in <b>{here.world}</b>: {here.stops.filter(st => lessons[st.id]).length} of {here.stops.length} stops done.</p>}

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
