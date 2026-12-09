import Link from 'next/link';
import { GALAXIES, galaxyOf, PROLOGUE } from '@stemgrid/course';
import { consoleBase } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { simulatorOrigin } from '@/lib/urls';
import { LESSON_CARD_COLUMNS, UNIVERSE_COLUMNS, type LessonCard, type UniverseRow } from '@/lib/course';
import { Badge, Empty, PageHead, Stat, s } from '@/ui/bits';
import c from './course.module.css';

/* The course the learner app plays (/learn on simulator.stemgrid.in): every universe, galaxy by galaxy, with its
   lessons. Saves reach learners on their next page load. */
export default async function Course() {
  const b = await consoleBase();
  const db = supabaseAdmin();
  const [{ data: us, error }, { data: ls }] = await Promise.all([
    db.from('course_universes').select(UNIVERSE_COLUMNS).order('n'),
    db.from('course_lessons').select(LESSON_CARD_COLUMNS).order('universe').order('position'),
  ]);
  if (error) throw new Error(`Could not read the course: ${error.message}`);
  const universes = (us ?? []) as UniverseRow[];
  const lessons = (ls ?? []) as LessonCard[];
  const of = (n: number) => lessons.filter(l => l.universe === n);
  const live = lessons.filter(l => l.status === 'live' && universes.find(u => u.n === l.universe)?.published).length;
  const nextN = Math.min(99, (universes.at(-1)?.n ?? 0) + 1);
  const galaxies = [...new Set(universes.map(u => galaxyOf(u.n)))];

  return (
    <>
      <PageHead title="Course" lead={<>The universes and lessons learners play on <a href={`${simulatorOrigin()}/learn`} target="_blank" rel="noreferrer">/learn</a>. A save is live for learners on their next page load.</>}>
        <Link className={s.btnGhost} href={`${b}/course/universe/new?n=${nextN}`}>New universe</Link>
      </PageHead>

      <div className={s.grid4} style={{ marginBottom: 18 }}>
        <Stat label="Universes published" value={universes.filter(u => u.published).length} note={`of ${universes.length} planned`} />
        <Stat label="Lessons learners can play" value={live} note="plus the Prologue" />
        <Stat label="Coming soon" value={lessons.filter(l => l.status === 'soon').length} />
        <Stat label="Drafts" value={lessons.filter(l => l.status === 'draft').length} />
      </div>

      <p className={`${s.small} ${s.muted}`} style={{ marginBottom: 14 }}>
        Before the universes comes the Prologue, <b>{PROLOGUE.title}</b> (<code>{PROLOGUE.id}</code>): the onboarding’s own lesson, built in code.
      </p>

      {universes.length === 0 && <Empty>No universes yet.</Empty>}
      <div className={s.stack}>
        {galaxies.map(g => (
          <section key={g} className={s.cardTight}>
            <h2 className={c.galaxy}>Galaxy {g + 1} · {GALAXIES[g] ?? ''}</h2>
            <ul className={c.uList}>
              {universes.filter(u => galaxyOf(u.n) === g).map(u => {
                const mine = of(u.n);
                const count = (k: string) => mine.filter(l => l.status === k).length;
                return (
                  <li key={u.n}>
                    <Link href={`${b}/course/universe/${u.n}`} className={c.uRow} data-dim={!u.published}>
                      <span className={c.dot} style={{ background: `linear-gradient(135deg, ${u.theme.c}, ${u.theme.c2})`, boxShadow: `inset 0 0 0 2px ${u.theme.dk}` }} aria-hidden />
                      <span className={c.uName}><b>{u.n} · {u.world}</b><span className={s.muted}>{u.part}{u.hook ? ` · ${u.hook}` : ''}</span></span>
                      <span className={c.uStops}>
                        {mine.map(l => <i key={l.id} title={`${l.title} (${l.status})`} data-status={l.status} data-project={l.kind === 'project'} />)}
                      </span>
                      <span className={`${s.small} ${s.muted}`}>
                        {mine.length ? [count('live') && `${count('live')} live`, count('soon') && `${count('soon')} soon`, count('draft') && `${count('draft')} draft`].filter(Boolean).join(' · ') : 'no lessons'}
                      </span>
                      <Badge tone={u.published ? 'ok' : undefined}>{u.published ? 'published' : 'planned'}</Badge>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
