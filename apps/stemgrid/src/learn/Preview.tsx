'use client';

/* Plays a lesson the console sends (apps/portal: the lesson editor's Preview button), saved or not, in the real lesson
   player as a brand-new learner; nothing is saved. The console opens this page, it says it is ready, and the console
   posts { type: 'stemgrid:lesson-preview', lesson, universe, next, at }. Messages from any other site are ignored, and
   the lesson is checked with the same rules as a save, so what plays here is what learners would get. Pressing
   Preview again in the console reloads this window with the new version. */
import { useEffect, useState, type CSSProperties } from 'react';
import { checkLesson, type AtlasEntry, type Lesson, type Problem, type Universe } from '@stemgrid/course';
import { fromRow } from '@/lib/learner';
import Player from './play/Player';

type Ready = { lesson: Lesson; universe: Universe; next: AtlasEntry | null; at: number; n: number };
type State = { kind: 'wait' } | { kind: 'orphan' } | { kind: 'bad'; problems: Problem[] } | { kind: 'done'; last: Ready } | ({ kind: 'play' } & Ready);

const READY = 'stemgrid:lesson-preview-ready';
const LESSON = 'stemgrid:lesson-preview';

export default function LessonPreview({ origins }: { origins: string[] }) {
  const [state, setState] = useState<State>({ kind: 'wait' });

  useEffect(() => {
    let n = 0;
    const onMessage = (e: MessageEvent) => {
      if (!origins.includes(e.origin) || e.data?.type !== LESSON) return;
      const { lesson, universe, next, at } = e.data as { lesson: unknown; universe: Universe; next: AtlasEntry | null; at?: number };
      const { value, problems } = checkLesson(lesson);
      if (!value) { setState({ kind: 'bad', problems }); return; }
      if (!universe?.theme || !Array.isArray(universe.stops)) { setState({ kind: 'bad', problems: [{ path: '', message: 'The universe is missing.', level: 'error' }] }); return; }
      const start = Math.min(Math.max(0, Math.floor(Number(at) || 0)), value.steps.length - 1);
      setState({ kind: 'play', lesson: value, universe, next: next ?? null, at: start, n: ++n });
    };
    addEventListener('message', onMessage);
    if (window.opener) window.opener.postMessage({ type: READY }, '*');   // no data in it: any page may hear it
    else setState({ kind: 'orphan' });
    return () => removeEventListener('message', onMessage);
  }, [origins]);

  if (state.kind === 'play') {
    const { kind: _, ...ready } = state;
    return <Player key={state.n} lesson={state.lesson} universe={state.universe} next={state.next} member={fromRow(null)} start={state.at}
      preview={{ onLeave: () => setState({ kind: 'done', last: ready }) }} />;
  }
  return (
    <main style={box}>
      {state.kind === 'wait' && <p>Loading the lesson from the console…</p>}
      {state.kind === 'orphan' && <p>This page shows a lesson from the console. Open it with the <b>Preview</b> button in the lesson editor.</p>}
      {state.kind === 'bad' && (
        <>
          <h1 style={{ fontSize: 22, margin: 0 }}>This lesson can’t play yet</h1>
          <ul style={{ textAlign: 'left', lineHeight: 1.5 }}>
            {state.problems.filter(p => p.level === 'error').map((p, i) => <li key={i}>{p.path && <code>{p.path}: </code>}{p.message}</li>)}
          </ul>
          <p>Fix it in the editor and press Preview again.</p>
        </>
      )}
      {state.kind === 'done' && (
        <>
          <h1 style={{ fontSize: 22, margin: 0 }}>End of the preview</h1>
          <p>Nothing was saved.</p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button type="button" style={btn} onClick={() => setState({ kind: 'play', ...state.last, at: 0, n: state.last.n + 1 })}>Play it again</button>
            <button type="button" style={{ ...btn, background: '#fff', color: '#18181b', boxShadow: 'inset 0 0 0 1px #d4d4d8' }} onClick={() => window.close()}>Close</button>
          </div>
        </>
      )}
    </main>
  );
}

const box: CSSProperties = {
  minHeight: '100svh', display: 'grid', placeContent: 'center', gap: 14, padding: 24, maxWidth: 560, margin: '0 auto',
  textAlign: 'center', font: '500 16px/1.5 "Plus Jakarta Sans", system-ui, sans-serif', color: '#18181b',
};
const btn: CSSProperties = { padding: '10px 18px', border: 0, borderRadius: 12, background: '#e3121b', color: '#fff', font: 'inherit', fontWeight: 700, cursor: 'pointer' };
