'use client';

/* Pieces both course editors share: problems found by the checks (with where they are), unsaved-change protection,
   Ctrl/⌘+S, the version history and small field helpers. */
import { useEffect, useRef, type ReactNode } from 'react';
import type { Problem } from '@stemgrid/course';
import { fmtDateTime } from '@/lib/dates';
import type { Revision } from '@/lib/course';
import { s } from '@/ui/bits';
import c from './course.module.css';

/** Problems at a path or inside it. */
export const under = (problems: Problem[], path: string) =>
  problems.filter(p => p.path === path || p.path.startsWith(`${path}.`) || p.path.startsWith(`${path}[`));
/** Props that mark a field red when the checks found a problem exactly there. */
export const invalid = (problems: Problem[], path: string) =>
  problems.some(p => p.level === 'error' && p.path === path) ? { 'aria-invalid': true as const } : {};

/** Warn before leaving with unsaved changes, and save on Ctrl/⌘+S. */
export function useEditorKeys(dirty: boolean, save: () => void) {
  const saveRef = useRef(save);
  useEffect(() => { saveRef.current = save; });
  useEffect(() => {
    const leave = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    const key = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') { e.preventDefault(); saveRef.current(); } };
    addEventListener('beforeunload', leave); addEventListener('keydown', key);
    return () => { removeEventListener('beforeunload', leave); removeEventListener('keydown', key); };
  }, [dirty]);
}

export function ProblemList({ problems, describePath, onPick }: {
  problems: Problem[]; describePath: (path: string) => string; onPick: (path: string) => void;
}) {
  if (!problems.length) return <p className={`${s.small} ${s.muted}`}>No problems found.</p>;
  const sorted = [...problems].sort((a, b) => (a.level === b.level ? 0 : a.level === 'error' ? -1 : 1));
  return (
    <ul className={c.problems}>
      {sorted.map((p, i) => (
        <li key={i} data-level={p.level}>
          <button type="button" onClick={() => onPick(p.path)}>
            <small>{describePath(p.path)}</small>{p.message}
          </button>
        </li>
      ))}
    </ul>
  );
}

export function History({ revisions, onLoad }: { revisions: Revision[]; onLoad: (r: Revision) => void }) {
  if (!revisions.length) return <p className={`${s.small} ${s.muted}`}>Earlier versions appear here after the first change.</p>;
  return (
    <ul className={c.history}>
      {revisions.map(r => (
        <li key={r.id}>
          <span>
            {fmtDateTime(String(r.data.updated_at ?? r.at))}
            <span className={s.muted}> · {String(r.data.updated_by ?? 'seed')}{r.action === 'delete' ? ' · deleted' : ''}</span>
          </span>
          <button type="button" className={s.btnLink} onClick={() => onLoad(r)}>Load</button>
        </li>
      ))}
    </ul>
  );
}

/** A labelled field (a <div>, so it can hold several inputs). */
export function F({ label, hint, children, wide }: { label: string; hint?: ReactNode; children: ReactNode; wide?: boolean }) {
  return (
    <div className={s.field} style={wide ? { gridColumn: '1 / -1' } : undefined}>
      <span className={s.label}>{label}</span>
      {children}
      {hint && <span className={s.hint}>{hint}</span>}
    </div>
  );
}

/** A count of characters, shown once a text is close to its limit. */
export function Count({ value, max }: { value: string | undefined; max: number }) {
  const n = value?.length ?? 0;
  if (n < max * 0.8) return null;
  return <span className={s.hint} style={{ color: n > max ? 'var(--bad)' : undefined }}>{n} / {max}</span>;
}
