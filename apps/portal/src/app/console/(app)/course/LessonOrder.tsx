'use client';

/* A universe's lessons in order, with arrows to move them; the order saves at once. The project always plays last,
   wherever it sits here. */
import Link from 'next/link';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { reorderLessons } from '../../course-actions';
import { STATUS_LABEL, type LessonCard } from '@/lib/course';
import { Badge, Empty, s } from '@/ui/bits';
import c from './course.module.css';

export default function LessonOrder({ universe, lessons, base }: { universe: number; lessons: LessonCard[]; base: string }) {
  const router = useRouter();
  const [list, setList] = useState(lessons);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();

  const move = (i: number, d: -1 | 1) => {
    const next = [...list];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    const before = list;
    setList(next);
    start(async () => {
      const r = await reorderLessons(universe, next.map(l => l.id));
      if (r.ok) { setMsg(null); router.refresh(); } else { setList(before); setMsg({ ok: false, text: r.error }); }
    });
  };

  if (!list.length) return <Empty>No lessons yet. Add the first one with New lesson.</Empty>;
  let k = 0;
  return (
    <>
      <ol className={c.lessonList} aria-busy={pending}>
        {list.map((l, i) => (
          <li key={l.id}>
            <span>{l.kind === 'project' ? '★' : ++k}</span>
            <span style={{ minWidth: 0 }}>
              <Link href={`${base}/course/lesson/${l.id}`}><b>{l.title}</b></Link>
              <span className={`${s.small} ${s.muted}`}> · /{l.id} · {l.kind === 'project' ? 'ending project · ' : ''}{10 + l.exercises} XP</span>
            </span>
            <Badge tone={l.status === 'live' ? 'ok' : l.status === 'soon' ? 'warn' : undefined}>{STATUS_LABEL[l.status]}</Badge>
            <span style={{ display: 'flex' }}>
              <button type="button" className={c.icon} disabled={i === 0 || pending} onClick={() => move(i, -1)} aria-label={`Move ${l.title} up`}>↑</button>
              <button type="button" className={c.icon} disabled={i === list.length - 1 || pending} onClick={() => move(i, 1)} aria-label={`Move ${l.title} down`}>↓</button>
            </span>
          </li>
        ))}
      </ol>
      {msg && <p role="alert" className={s.badBox} style={{ marginTop: 10 }}>{msg.text}</p>}
    </>
  );
}
