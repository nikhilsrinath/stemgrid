import Link from 'next/link';
import { notFound } from 'next/navigation';
import { consoleBase } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { simulatorOrigin } from '@/lib/urls';
import { LESSON_CARD_COLUMNS, LESSON_COLUMNS, UNIVERSE_COLUMNS, type LessonCard, type LessonRow, type Revision, type UniverseRow } from '@/lib/course';
import { PageHead, s } from '@/ui/bits';
import LessonEditor from '../../LessonEditor';

/* Edit one lesson (/course/lesson/new?universe=<n> makes one). */
export default async function LessonPage({ params, searchParams }: PageProps<'/console/course/lesson/[id]'>) {
  const { id } = await params;
  const isNew = id === 'new';
  const b = await consoleBase();
  const db = supabaseAdmin();
  const [{ data: l }, { data: us }, { data: cards }, { data: revs }] = await Promise.all([
    isNew ? Promise.resolve({ data: null }) : db.from('course_lessons').select(LESSON_COLUMNS).eq('id', id).maybeSingle(),
    db.from('course_universes').select(UNIVERSE_COLUMNS).order('n'),
    db.from('course_lessons').select(LESSON_CARD_COLUMNS).order('universe').order('position'),
    isNew ? Promise.resolve({ data: [] }) : db.from('course_revisions').select('id, at, action, data').eq('item', 'lesson').eq('ref', id).order('id', { ascending: false }).limit(30),
  ]);
  if (!isNew && !l) notFound();
  const row = l as LessonRow | null;
  const universes = (us ?? []) as UniverseRow[];
  const want = Number((await searchParams).universe);
  const universe = row?.universe ?? (universes.some(u => u.n === want) ? want : universes[0]?.n);
  if (!universe) notFound();
  const world = universes.find(u => u.n === universe)?.world;

  return (
    <>
      <PageHead title={row?.title ?? 'New lesson'} lead={<Link href={`${b}/course/universe/${universe}`}>← {universe} · {world}</Link>} />
      <LessonEditor key={row?.id ?? 'new'} row={row} universe={universe} universes={universes} cards={(cards ?? []) as LessonCard[]}
        revisions={(revs ?? []) as Revision[]} base={b} appOrigin={simulatorOrigin()} />
      <p className={`${s.small} ${s.muted}`} style={{ marginTop: 18 }}>
        Scenes, pictures and Max’s moods are drawn in the learner app: a new one is a code change there (apps/stemgrid/src/learn/play) plus its name in packages/course.
      </p>
    </>
  );
}
