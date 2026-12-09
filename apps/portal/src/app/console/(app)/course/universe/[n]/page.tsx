import Link from 'next/link';
import { notFound } from 'next/navigation';
import { consoleBase } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { LESSON_CARD_COLUMNS, UNIVERSE_COLUMNS, type LessonCard, type Revision, type UniverseRow } from '@/lib/course';
import { PageHead, s } from '@/ui/bits';
import UniverseEditor from '../../UniverseEditor';
import LessonOrder from '../../LessonOrder';

/* One universe: its world, colours and field guide, and its lessons in order. /course/universe/new?n=<n> makes one. */
export default async function UniversePage({ params, searchParams }: PageProps<'/console/course/universe/[n]'>) {
  const { n: raw } = await params;
  const b = await consoleBase();
  const db = supabaseAdmin();
  const isNew = raw === 'new';
  const n = isNew ? Number((await searchParams).n) || 1 : Number(raw);
  if (!Number.isInteger(n) || n < 1 || n > 99) notFound();

  const [{ data: u }, { data: ls }, { data: revs }] = await Promise.all([
    isNew ? Promise.resolve({ data: null }) : db.from('course_universes').select(UNIVERSE_COLUMNS).eq('n', n).maybeSingle(),
    isNew ? Promise.resolve({ data: [] }) : db.from('course_lessons').select(LESSON_CARD_COLUMNS).eq('universe', n).order('position'),
    isNew ? Promise.resolve({ data: [] }) : db.from('course_revisions').select('id, at, action, data').eq('item', 'universe').eq('ref', String(n)).order('id', { ascending: false }).limit(30),
  ]);
  if (!isNew && !u) notFound();
  const row = u as UniverseRow | null;
  const lessons = (ls ?? []) as LessonCard[];

  return (
    <>
      <PageHead title={row ? `${row.n} · ${row.world}` : `New universe ${n}`} lead={<Link href={`${b}/course`}>← Course</Link>}>
        {row && <Link className={s.btn} href={`${b}/course/lesson/new?universe=${row.n}`}>New lesson</Link>}
      </PageHead>
      {row && (
        <section className={s.card} style={{ marginBottom: 18 }}>
          <h2 className={s.h2}>Lessons</h2>
          <LessonOrder universe={row.n} lessons={lessons} base={b} />
        </section>
      )}
      <UniverseEditor key={row?.n ?? 'new'} row={row} n={n} base={b} revisions={(revs ?? []) as Revision[]} hasLessons={lessons.length > 0} />
    </>
  );
}
