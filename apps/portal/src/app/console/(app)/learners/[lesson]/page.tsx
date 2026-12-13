import Link from 'next/link';
import { consoleBase } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { Empty, PageHead, Stat, s } from '@/ui/bits';
import { RANGES, STEP_KIND, completion, num, pct, pickDays, type LessonDetail } from '../data';

export const metadata = { title: 'Lesson analytics · Console · StemGrid' };

/* One lesson, step by step (analytics_lesson()): of the attempts begun in the period, how many reached each step,
   how many stopped there (quit, or walked away for 2 hours), and how many got its question or task right first
   time. The step where most stop, or few get right, is the one to look at in the Course editor. */
export default async function LessonAnalytics({ params, searchParams }: PageProps<'/console/learners/[lesson]'>) {
  const b = await consoleBase();
  const { lesson } = await params;
  const days = pickDays((await searchParams).days);
  const { data, error } = await supabaseAdmin().rpc('analytics_lesson', { p_lesson: lesson, p_days: days });
  const d = data as LessonDetail | null;
  const back = <Link href={`${b}/learners?days=${days}`} className={s.btnGhost}>All lessons</Link>;
  if (error || !d) return (<><PageHead title="Lesson">{back}</PageHead><Empty>{error ? `Couldn’t load the numbers: ${error.message}.` : 'No such lesson.'}</Empty></>);

  const c = completion(d.finished, d.quit, d.abandoned);
  const top = Math.max(1, ...d.steps.map(x => x.reached));
  const worstStop = d.steps.reduce((w, x) => (x.stopped > (w?.stopped ?? 0) ? x : w), null as LessonDetail['steps'][number] | null);
  return (
    <>
      <PageHead title={d.title} lead={<>{d.world}{d.kind === 'project' ? ' · project' : ''} · attempts begun in the last {days === 365 ? 'year' : `${days} days`}</>}>
        <nav className={s.seg} aria-label="Period">
          {RANGES.map(r => <Link key={r} href={`${b}/learners/${lesson}?days=${r}`} data-on={r === days}>{r === 365 ? '1 year' : `${r} days`}</Link>)}
        </nav>
        {back}
      </PageHead>

      <div className={s.grid4} style={{ marginBottom: 16 }}>
        <Stat label="Started" value={num(d.started)} note={`${num(d.replays)} replays · ${num(d.paid)} paid a heart`} />
        <Stat label="Completed" value={c == null ? '–' : `${c}%`} note={`${num(d.finished)} finished of the attempts that ended`} />
        <Stat label="Quit or walked away" value={num(d.quit + d.abandoned)} note={`${num(d.quit)} pressed Leave · ${num(d.abandoned)} walked away`} />
        <Stat label="Median time" value={d.minutes == null ? '–' : `${d.minutes} min`} note="start to finish" />
      </div>

      {worstStop && worstStop.stopped > 0 && (
        <p className={s.warnBox} style={{ marginBottom: 16 }}>Most stop at step {worstStop.i + 1} ({STEP_KIND[worstStop.kind] ?? worstStop.kind}): {num(worstStop.stopped)} of {num(d.quit + d.abandoned - (d.unseen ?? 0))}.</p>
      )}
      {!!d.unseen && (
        <p className={s.lead} style={{ marginBottom: 10 }}>
          {num(d.unseen)} attempt{d.unseen > 1 ? 's' : ''} stopped before the lesson opened (Start pressed but the lesson never loaded, or from before steps were recorded): counted above, not in the steps below.
        </p>
      )}

      {d.steps.length ? (
        <div className={s.cardTight}>
          <div className={s.tableWrap}>
            <table className={s.table}>
              <thead><tr>
                <th className={s.num}>#</th><th>Step</th><th style={{ minWidth: 180 }}>Reached</th>
                <th className={s.num}>Stopped here</th><th className={s.num}>Right first time</th>
              </tr></thead>
              <tbody>{d.steps.map(x => (
                <tr key={x.i}>
                  <td className={s.num}>{x.i + 1}</td>
                  <td><b style={{ fontSize: 12, color: 'var(--dim)', marginRight: 6 }}>{STEP_KIND[x.kind] ?? x.kind}</b>{x.label}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} title={`${num(x.reached)} attempts reached this step`}>
                      <span style={{ flex: 1, height: 8, borderRadius: 4, background: 'rgb(24 24 27 / .06)' }}>
                        <span style={{ display: 'block', height: '100%', width: `${(x.reached / top) * 100}%`, minWidth: x.reached ? 4 : 0, borderRadius: 4, background: '#257de0' }} />
                      </span>
                      <span className={s.num} style={{ minWidth: 28 }}>{num(x.reached)}</span>
                    </div>
                  </td>
                  <td className={s.num}>{x.stopped ? <b>{num(x.stopped)}</b> : '0'}</td>
                  <td className={s.num}>{x.answered ? `${pct(x.clean, x.answered)} of ${num(x.answered)}` : x.kind === 'teach' ? '' : '–'}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      ) : (
        <Empty>{d.id === 'first-circuit' ? 'The Prologue is the onboarding’s lesson: it is counted start to finish, not step by step.' : 'This lesson has no steps yet.'}</Empty>
      )}
    </>
  );
}
