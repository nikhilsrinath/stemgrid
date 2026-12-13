import Link from 'next/link';
import { consoleBase } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { Empty, PageHead, Stat, s } from '@/ui/bits';
import Columns from '@/ui/Columns';
import { MAIL_KIND, RANGES, SPARK_REASON, completion, label, longDay, num, pct, pickDays, shortDay, type Overview } from './data';

export const metadata = { title: 'Learners · Console · StemGrid' };

/* How people use the learner app (stemgrid.in), from analytics_overview(): who is active, who comes back, every
   lesson's funnel (started, finished, quit, walked away), the Sparks economy, streaks, levels and who the learners
   are. Counts only, never a name. Days are India time. A lesson's row links to its step-by-step view. */
export default async function Learners({ searchParams }: PageProps<'/console/learners'>) {
  const b = await consoleBase();
  const days = pickDays((await searchParams).days);
  const { data, error } = await supabaseAdmin().rpc('analytics_overview', { p_days: days });
  const o = data as Overview | null;
  const range = (
    <nav className={s.seg} aria-label="Period">
      {RANGES.map(r => <Link key={r} href={`${b}/learners?days=${r}`} data-on={r === days}>{r === 365 ? '1 year' : `${r} days`}</Link>)}
    </nav>
  );
  if (error || !o) {
    return (<><PageHead title="Learners">{range}</PageHead><Empty>Couldn’t load the numbers: {error?.message ?? 'no data'}.</Empty></>);
  }

  const every = days <= 7 ? 1 : days <= 30 ? 5 : days <= 90 ? 15 : 60;
  const daysOf = (k: 'active' | 'joined' | 'finished' | 'quit') => o.series.map(d => ({ label: shortDay(d.day), long: longDay(d.day), value: d[k] }));
  const kept = (n: number) => o.retention?.find(r => r.after === n);
  const ended = o.lessons.reduce((a, l) => ({ done: a.done + l.completed, quit: a.quit + l.quit, away: a.away + l.abandoned }), { done: 0, quit: 0, away: 0 });
  const overall = completion(ended.done, ended.quit, ended.away);

  return (
    <>
      <PageHead title="Learners" lead={<>How people use the learner app, {shortDay(o.from)} to {shortDay(o.to)} (India time). Counts only: nothing here names anyone.</>}>{range}</PageHead>

      <div className={s.grid4} style={{ marginBottom: 16 }}>
        <Stat label="Accounts" value={num(o.totals.accounts)} note={`+${num(o.totals.joined)} in this period · ${num(o.totals.onboarded)} set up`} />
        <Stat label="Learners" value={num(o.totals.learners)} note="finished at least one lesson" />
        <Stat label="Active today" value={num(o.active.today)} note={`${num(o.active.week)} this week · ${num(o.active.month)} in 30 days`} />
        <Stat label="Lessons completed" value={overall == null ? '–' : `${overall}%`} note={`${num(ended.done)} finished · ${num(ended.quit)} quit · ${num(ended.away)} walked away`} />
      </div>

      <div className={s.grid2} style={{ marginBottom: 16 }}>
        <div className={s.card}><Columns title="Active learners per day" unit="learners" every={every} data={daysOf('active')} /></div>
        <div className={s.card}><Columns title="New accounts per day" unit="accounts" every={every} data={daysOf('joined')} /></div>
        <div className={s.card}><Columns title="Lessons finished per day" unit="lessons" every={every} data={daysOf('finished')} /></div>
        <div className={s.card}><Columns title="Lessons quit per day" unit="lessons quit" every={every} data={daysOf('quit')} /></div>
      </div>

      <h2 className={s.h2}>Coming back</h2>
      <div className={s.grid3} style={{ marginBottom: 24 }}>
        {[1, 7, 30].map(n => {
          const r = kept(n);
          return <Stat key={n} label={`Came back after ${n} day${n > 1 ? 's' : ''}`} value={r?.eligible ? pct(r.returned, r.eligible) : '–'}
            note={r?.eligible ? `${num(r.returned)} of ${num(r.eligible)} accounts at least ${n} day${n > 1 ? 's' : ''} old did a lesson ${n} or more days after joining` : `No account is ${n} day${n > 1 ? 's' : ''} old yet`} />;
        })}
      </div>

      <h2 className={s.h2}>Lessons</h2>
      <p className={s.lead} style={{ marginBottom: 10 }}>
        Started, completed, quit and walked away count attempts begun in this period (walked away: untouched for 2 hours).
        Done by and accuracy are all time (accuracy: right first time, the first finish). Open a lesson for its steps.
      </p>
      <div className={s.cardTight} style={{ marginBottom: 24 }}>
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead><tr>
              <th>Lesson</th><th className={s.num}>Done by</th><th className={s.num}>Started</th><th className={s.num}>Completed</th>
              <th className={s.num}>Quit</th><th className={s.num}>Walked away</th><th className={s.num}>Completion</th>
              <th className={s.num}>Accuracy</th><th className={s.num}>Median time</th>
            </tr></thead>
            <tbody>{o.lessons.map(l => {
              const c = completion(l.completed, l.quit, l.abandoned);
              return (
                <tr key={l.id} data-dim={l.status === 'soon' || undefined}>
                  <td><Link href={`${b}/learners/${l.id}?days=${days}`}>{l.title}</Link><div className={s.muted} style={{ fontSize: 12 }}>{l.world}{l.kind === 'project' ? ' · project' : ''}{l.status === 'soon' ? ' · coming soon' : ''}</div></td>
                  <td className={s.num}>{num(l.done)}</td><td className={s.num}>{num(l.started)}</td><td className={s.num}>{num(l.completed)}</td>
                  <td className={s.num}>{num(l.quit)}</td><td className={s.num}>{num(l.abandoned)}</td>
                  <td className={s.num}>{c == null ? '–' : `${c}%`}</td><td className={s.num}>{l.accuracy == null ? '–' : `${l.accuracy}%`}</td>
                  <td className={s.num}>{l.minutes == null ? '–' : `${l.minutes} min`}</td>
                </tr>
              );
            })}</tbody>
          </table>
        </div>
      </div>

      <div className={s.grid2} style={{ marginBottom: 24 }}>
        <div className={s.card}><Columns title="Learners by streak (days, as it stands today)" unit="learners" data={o.streaks.map(x => ({ label: x.label, long: `${x.label} day streak`, value: x.learners }))} /></div>
        <div className={s.card}><Columns title="Learners by Maker level" unit="learners" data={o.levels.map(x => ({ label: x.label, long: `Level ${x.label}`, value: x.learners }))} /></div>
      </div>

      <h2 className={s.h2}>Sparks, hearts and the store</h2>
      <div className={s.grid4} style={{ marginBottom: 16 }}>
        <Stat label="Hearts used" value={num(o.hearts.used)} note={`${num(o.hearts.emptied)} times a learner used all 3 in a day`} />
        <Stat label="Hearts bought" value={num(o.hearts.bought)} />
        <Stat label="Streak freezes" value={num(o.freezes.used)} note={`used · ${num(o.freezes.won)} won · ${num(o.freezes.bought)} bought`} />
        <Stat label="Store sales" value={num(o.store.reduce((a, x) => a + x.sold, 0))} note={`${num(o.store.reduce((a, x) => a + x.sparks, 0))} Sparks spent on items`} />
      </div>
      <div className={s.grid2} style={{ marginBottom: 24 }}>
        <div className={s.cardTight}>
          <table className={s.table}>
            <thead><tr><th>Sparks</th><th className={s.num}>Earned</th><th className={s.num}>Spent</th></tr></thead>
            <tbody>
              {o.sparks.length ? o.sparks.map(x => <tr key={x.reason}><td>{SPARK_REASON[x.reason] ?? label(x.reason)}</td><td className={s.num}>{num(x.earned)}</td><td className={s.num}>{num(x.spent)}</td></tr>)
                : <tr><td colSpan={3} className={s.muted}>None in this period.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className={s.cardTight}>
          <table className={s.table}>
            <thead><tr><th>Item (characters, suits)</th><th className={s.num}>Sold</th><th className={s.num}>Sparks</th></tr></thead>
            <tbody>
              {o.store.length ? o.store.map(x => <tr key={x.item}><td>{label(x.item)}</td><td className={s.num}>{num(x.sold)}</td><td className={s.num}>{num(x.sparks)}</td></tr>)
                : <tr><td colSpan={3} className={s.muted}>Nothing sold in this period.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <h2 className={s.h2}>Who the learners are</h2>
      <p className={s.lead} style={{ marginBottom: 10 }}>Everyone who finished setting up, all time. {num(o.totals.under18)} under 18, {num(o.totals.under18_approved)} of them approved by a parent.</p>
      <div className={s.grid2} style={{ marginBottom: 24 }}>
        <div className={s.card}><Columns title="Age" unit="people" data={o.ages.map(x => ({ label: x.label, value: x.people }))} /></div>
        <div className={s.cardTight}>
          <table className={s.table}>
            <thead><tr><th>What they do</th><th className={s.num}>People</th></tr></thead>
            <tbody>{o.occupations.map(x => <tr key={x.label}><td>{label(x.label)}</td><td className={s.num}>{num(x.people)}</td></tr>)}</tbody>
          </table>
        </div>
      </div>

      <h2 className={s.h2}>Max’s emails sent</h2>
      <div className={s.cardTight}>
        <table className={s.table}>
          <thead><tr><th>Email</th><th className={s.num}>Sent in this period</th></tr></thead>
          <tbody>
            {o.mail.length ? o.mail.map(x => <tr key={x.kind}><td>{MAIL_KIND[x.kind] ?? label(x.kind)}</td><td className={s.num}>{num(x.sent)}</td></tr>)
              : <tr><td colSpan={2} className={s.muted}>None in this period.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
