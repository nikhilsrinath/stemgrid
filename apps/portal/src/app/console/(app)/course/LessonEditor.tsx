'use client';

/* The lesson editor. A lesson is a list of steps in four phases (Meet, Play, Do, Check: Max always teaches before he
   asks); each step is a card with the fields its kind needs. Everything is checked as you type with the learner
   app's own rules (@stemgrid/course), problems point at their field, and a lesson with errors can't be saved.
   Preview plays the lesson as it is on screen, saved or not, in the real lesson player (the learner app's
   /preview/lesson), from the start or from any step. The JSON view shows (and takes) the whole lesson as data. */
import { useEffect, useMemo, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import {
  checkLesson, GAP, GLYPH_LABELS, GLYPHS, LIMITS, maxXp, exercises, MOODS, PARTS, PHASES, PIC_LABELS, PICS, SCENES, SCENE_IDS,
  STATUSES, STEP_KINDS, STEP_LABELS, type Glyph, type Lesson, type Mood, type Phase, type PicId, type PropSpec, type SceneId,
  type Beat, type RecapPoint, type SceneProps, type Status, type StepKind, type Stop,
} from '@stemgrid/course';
import { deleteLesson, saveLesson } from '../../course-actions';
import { lessonOf, STATUS_ABOUT, STATUS_LABEL, type LessonCard, type LessonRow, type Revision, type UniverseRow } from '@/lib/course';
import { s } from '@/ui/bits';
import { Count, F, History, ProblemList, invalid, under, useEditorKeys } from './EditorKit';
import c from './course.module.css';

/* ---------------------------------------------------------------- the draft: steps with every field optional */

type Item = { label: string; pic?: PicId | ''; bin?: 0 | 1 };
type DStep = {
  _k: string; kind: StepKind; phase?: Phase; mood?: Mood;
  say?: string; scene?: SceneId; props?: SceneProps; beats?: Beat[]; task?: boolean; after?: string; afterMood?: Mood; hint?: string;
  ask?: string; options?: string[]; answer?: number; why?: string; pics?: (PicId | '')[]; tapScene?: boolean; blank?: string; art?: PicId;
  items?: Item[]; show?: number[]; low?: string; high?: string; bins?: [string, string];
};
type Draft = Omit<Lesson, 'steps'> & { steps: DStep[] };

let keySeq = 0;
const key = () => `k${++keySeq}`;
const withKeys = (l: Lesson | Record<string, unknown>): Draft => {
  const x = l as Lesson;
  return { ...x, parts: [...(x.parts ?? [])], steps: (Array.isArray(x.steps) ? x.steps : []).map(st => ({ ...(st as object), _k: key() }) as DStep) };
};

/** The lesson as data: no editor keys, no empty optional fields (an empty required one stays out too, and the checks
    ask for it). A fill-the-gap sentence stays even when empty, so it is asked for rather than dropped. */
function clean(d: Draft): Lesson {
  const steps = d.steps.map(({ _k, ...st }) => {
    const o: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(st)) {
      if (v === undefined || (v === '' && k !== 'blank') || (v === false && (k === 'task' || k === 'tapScene'))) continue;
      if (k === 'props' && v && typeof v === 'object' && !Object.keys(v).length) continue;
      if (k === 'beats' && Array.isArray(v)) { if (v.length) o.beats = (v as Beat[]).map(b => (b.mood ? b : { say: b.say })); continue; }
      if (k === 'items' && Array.isArray(v)) { o.items = v.map(it => Object.fromEntries(Object.entries(it).filter(([, x]) => x !== '' && x !== undefined))); continue; }
      o[k] = v;
    }
    return o;
  });
  const recap = (d.recap ?? []).map(pt => ({ say: pt.say, pic: pt.pic }));
  return { id: d.id, universe: d.universe, kind: d.kind, title: d.title, note: d.note, glyph: d.glyph, parts: d.parts, ring: d.ring, steps, ...(recap.length ? { recap } : {}) } as Lesson;
}

const NEW: Record<StepKind, () => Omit<DStep, '_k'>> = {
  teach: () => ({ kind: 'teach', phase: 'meet', say: '', mood: 'curious' }),
  do: () => ({ kind: 'do', phase: 'do', say: '', scene: 'machines', after: '', mood: 'curious' }),
  check: () => ({ kind: 'check', phase: 'check', ask: '', options: ['', ''], answer: 0, why: '', mood: 'thinking' }),
  order: () => ({ kind: 'order', phase: 'check', ask: '', items: [{ label: '' }, { label: '' }, { label: '' }], show: [1, 2, 0], low: '', high: '', why: '' }),
  sort: () => ({ kind: 'sort', phase: 'check', ask: '', bins: ['', ''], items: [{ label: '', bin: 0 }, { label: '', bin: 1 }], why: '' }),
};

/** A new kind for a step, keeping what carries over (Max's words, the scene, the explanation). */
function changeKind(st: DStep, kind: StepKind): DStep {
  const t: DStep = { ...NEW[kind](), _k: st._k };
  const words = st.say ?? st.ask;
  if (kind === 'teach' || kind === 'do') t.say = words ?? ''; else t.ask = words ?? '';
  if (st.mood) t.mood = st.mood;
  if (st.why && kind !== 'teach' && kind !== 'do') t.why = st.why;
  if ((kind === 'teach' || kind === 'do') && st.scene && !st.tapScene) { t.scene = st.scene; t.props = st.props; }
  if (kind === 'teach' && st.kind === 'teach') t.phase = st.phase;
  if (kind === 'teach' && st.kind === 'do') { t.phase = 'do'; t.task = true; t.after = st.after; t.hint = st.hint; }
  if (kind === 'do' && st.kind === 'teach') { t.after = st.after ?? ''; t.hint = st.hint; }
  return t;
}

/** A shuffled order of n things that isn't already right. */
function shuffled(n: number) {
  if (n < 2) return [...Array(n).keys()];
  for (;;) {
    const a = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (a.some((v, i) => v !== i)) return a;
  }
}
const slug = (t: string) => t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
const stepOf = (path: string) => { const m = /^steps\[(\d+)\]/.exec(path); return m ? Number(m[1]) : null; };
const TOP: Record<string, string> = { id: 'Address', universe: 'Universe', kind: 'Kind', title: 'Title', note: 'Note', glyph: 'Picture', parts: 'Parts', ring: 'Ring line', steps: 'Steps', recap: 'Recap' };
const describePath = (p: string) => {
  const i = stepOf(p);
  if (i == null) return TOP[p.split(/[.[]/)[0]] ?? 'Lesson';
  const rest = p.replace(/^steps\[\d+\]\.?/, '').split(/[.[]/)[0];
  return `Step ${i + 1}${rest ? ` · ${rest}` : ''}`;
};

const READY = 'stemgrid:lesson-preview-ready';
const PREVIEW = 'stemgrid:lesson-preview';

/* ---------------------------------------------------------------- the editor */

export default function LessonEditor({ row, universe, universes, cards, revisions, base, appOrigin }: {
  row: LessonRow | null; universe: number; universes: UniverseRow[]; cards: LessonCard[]; revisions: Revision[]; base: string; appOrigin: string;
}) {
  const router = useRouter();
  const first = useMemo<{ d: Draft; status: Status }>(() => (row
    ? { d: withKeys(lessonOf(row)), status: row.status }
    : { d: withKeys({ id: '', universe, kind: 'lesson', title: '', note: '', glyph: 'battery', parts: [], ring: '', steps: [{ ...NEW.teach() }] } as unknown as Lesson), status: 'draft' }), [row, universe]);
  const [d, setD] = useState<Draft>(first.d);
  const [status, setStatus] = useState<Status>(first.status);
  const [savedAs, setSavedAs] = useState(() => JSON.stringify([clean(first.d), first.status]));
  const [idTouched, setIdTouched] = useState(!!row);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [view, setView] = useState<'form' | 'json'>('form');
  const [json, setJson] = useState('');
  const [pending, run] = useTransition();

  const data = useMemo(() => clean(d), [d]);
  const { problems } = useMemo(() => checkLesson(data), [data]);
  const errors = problems.filter(p => p.level === 'error').length;
  const dirty = JSON.stringify([data, status]) !== savedAs;
  const u = universes.find(x => x.n === d.universe);
  const ex = exercises(data.steps);

  const set = (patch: Partial<Draft>) => setD(v => ({ ...v, ...patch }));
  const up = (i: number, patch: Partial<DStep>) => setD(v => ({ ...v, steps: v.steps.map((st, k) => (k === i ? { ...st, ...patch } : st)) }));
  const swap = (i: number, j: number) => setD(v => { const a = [...v.steps]; [a[i], a[j]] = [a[j], a[i]]; return { ...v, steps: a }; });
  const insert = (at: number, st: Omit<DStep, '_k'>) => setD(v => { const a = [...v.steps]; a.splice(at, 0, { ...st, _k: key() }); return { ...v, steps: a }; });
  const remove = (i: number) => setD(v => ({ ...v, steps: v.steps.filter((_, k) => k !== i) }));

  /* ---- save */
  const save = () => {
    if (pending || errors || !dirty || view === 'json') return;
    run(async () => {
      const r = await saveLesson({ lesson: data, status, base: row?.updated_at ?? null });
      setMsg({ ok: r.ok, text: r.ok ? r.message : r.error });
      if (!r.ok) return;
      setSavedAs(JSON.stringify([data, status]));
      if (!row) router.replace(`${base}/course/lesson/${data.id}`); else router.refresh();
    });
  };
  useEditorKeys(dirty, save);

  /* ---- preview: open the learner app's preview page; when it says it's ready, send it the lesson */
  const win = useRef<Window | null>(null);
  const payload = useRef<unknown>(null);
  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== appOrigin || e.data?.type !== READY || !win.current || e.source !== win.current) return;
      win.current.postMessage(payload.current, appOrigin);
    };
    addEventListener('message', on);
    return () => removeEventListener('message', on);
  }, [appOrigin]);
  const preview = (at = 0) => {
    if (!u) return;
    // the universe's stops as they'd be with this lesson in it (drafts left out, this one always in)
    const stops: Stop[] = cards.filter(x => x.universe === u.n && x.status !== 'draft' && x.id !== row?.id)
      .map(x => ({ kind: x.kind, id: x.id, title: x.title, note: x.note, glyph: x.glyph, live: x.status === 'live', at: x.position }))
      .concat([{ kind: data.kind, id: data.id || 'preview', title: data.title, note: data.note, glyph: data.glyph, live: true, at: row?.position ?? 1e6 }])
      .sort((a, b) => a.at - b.at).map(({ at: _, ...st }) => st);
    const { published: _p, updated_by: _b, created_at: _c, updated_at: _u, ...world } = u;
    const next = universes.find(x => x.n > u.n);
    payload.current = {
      type: PREVIEW, at, lesson: { ...data, id: data.id || 'preview' }, universe: { ...world, stops },
      next: next ? { n: next.n, part: next.part, world: next.world, c: next.theme.c } : null,
    };
    win.current = window.open(`${appOrigin}/preview/lesson`, 'sg-lesson-preview');
    if (!win.current) setMsg({ ok: false, text: 'The preview window was blocked: allow pop-ups for this site, then press Preview again.' });
  };

  /* ---- JSON view */
  const toJson = () => { setJson(JSON.stringify(data, null, 2)); setView('json'); };
  const fromJson = () => {
    let raw: unknown;
    try { raw = JSON.parse(json); } catch (e) { setMsg({ ok: false, text: `That isn’t valid JSON: ${(e as Error).message}` }); return; }
    if (!raw || typeof raw !== 'object' || Array.isArray(raw) || !Array.isArray((raw as Lesson).steps)) { setMsg({ ok: false, text: 'The JSON must be a lesson: { "id", "title", …, "steps": [ … ] }.' }); return; }
    const next = withKeys(raw as Lesson);
    if (row) next.id = row.id;   // the address never changes once created
    setD(next); setView('form'); setMsg(null);
  };

  const pick = (path: string) => {
    setView('form');
    const i = stepOf(path);
    requestAnimationFrame(() => document.getElementById(i == null ? 'lesson-meta' : `step-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  return (
    <div className={c.split}>
      <div className={s.stack}>
        {view === 'json' ? (
          <section className={s.card}>
            <div className={s.between} style={{ marginBottom: 10 }}>
              <h2 className={s.h2} style={{ margin: 0 }}>Lesson as JSON</h2>
              <div className={s.row}>
                <button type="button" className={`${s.btnGhost} ${s.btnSmall}`} onClick={() => setView('form')}>Back without applying</button>
                <button type="button" className={`${s.btn} ${s.btnSmall}`} onClick={fromJson}>Apply</button>
              </div>
            </div>
            <textarea className={`${s.textarea} ${c.json}`} value={json} onChange={e => setJson(e.target.value)} spellCheck={false} aria-label="Lesson JSON" />
            <p className={s.hint} style={{ marginTop: 8 }}>The format is documented in packages/course/src/schema.ts. Applying checks it like any edit; nothing is saved until you press Save.</p>
          </section>
        ) : (
          <>
            <Meta d={d} set={set} problems={problems} universes={universes} isNew={!row} idTouched={idTouched}
              onId={v => { setIdTouched(true); set({ id: v }); }} onTitle={v => set(idTouched ? { title: v } : { title: v, id: slug(v) })} />
            <div className={c.steps}>
              {d.steps.map((st, i) => (
                <StepCard key={st._k} i={i} st={st} n={d.steps.length} problems={under(problems, `steps[${i}]`)}
                  up={p => up(i, p)} put={st2 => setD(v => ({ ...v, steps: v.steps.map((x, k) => (k === i ? st2 : x)) }))} onMove={dir => swap(i, i + dir)} onRemove={() => remove(i)}
                  onDuplicate={() => insert(i + 1, structuredClone({ ...st, _k: undefined }) as Omit<DStep, '_k'>)}
                  onAddBelow={() => insert(i + 1, NEW.teach())} onPreview={() => preview(i)} canPreview={!!u} />
              ))}
            </div>
            <div className={c.addBar}>
              <span className={`${s.small} ${s.muted}`}>Add a step:</span>
              {STEP_KINDS.map(k => (
                <button key={k} type="button" className={`${s.btnGhost} ${s.btnSmall}`} title={STEP_LABELS[k].about} disabled={d.steps.length >= LIMITS.steps}
                  onClick={() => { insert(d.steps.length, NEW[k]()); requestAnimationFrame(() => document.getElementById(`step-${d.steps.length}`)?.scrollIntoView({ behavior: 'smooth' })); }}>
                  + {STEP_LABELS[k].label}
                </button>
              ))}
            </div>
            <RecapFields d={d} set={set} problems={problems} />
          </>
        )}
      </div>

      <aside className={c.side}>
        <section className={`${s.card} ${c.saveBar}`}>
          <div className={`${s.seg} ${c.statusSeg}`} role="radiogroup" aria-label="Status">
            {STATUSES.map(k => <button key={k} type="button" role="radio" aria-checked={status === k} data-on={status === k} onClick={() => setStatus(k)}>{STATUS_LABEL[k]}</button>)}
          </div>
          <span className={s.hint}>{STATUS_ABOUT[status]}{status !== 'draft' && u && !u.published ? ` Universe ${u.n} isn’t published yet, so learners won’t see it until it is.` : ''}</span>
          <span className={s.small}><b>Up to {maxXp(data.steps)} XP</b> · {ex} exercise{ex === 1 ? '' : 's'} · {d.steps.length} step{d.steps.length === 1 ? '' : 's'}</span>
          <button type="button" className={s.btn} onClick={save} disabled={pending || !!errors || !dirty || view === 'json'}>
            {pending ? 'Saving…' : errors ? `Fix ${errors} problem${errors === 1 ? '' : 's'} to save` : row ? 'Save changes' : 'Create lesson'}
          </button>
          {dirty && !pending && <span className={c.dirty}>Unsaved changes · ⌘S saves</span>}
          <div className={s.row}>
            <button type="button" className={`${s.btnGhost} ${s.btnSmall}`} onClick={() => preview(0)} disabled={!u}>Preview ↗</button>
            {view === 'form' && <button type="button" className={`${s.btnGhost} ${s.btnSmall}`} onClick={toJson}>JSON</button>}
            {row?.status === 'live' && u?.published && <a className={`${s.btnGhost} ${s.btnSmall}`} href={`${appOrigin}/learn/${row.id}`} target="_blank" rel="noreferrer">Open live ↗</a>}
          </div>
          {msg && <p role={msg.ok ? 'status' : 'alert'} className={msg.ok ? s.okBox : s.badBox}>{msg.text}</p>}
        </section>
        <section className={s.card}>
          <h2 className={s.h2}>Checks</h2>
          <ProblemList problems={problems} describePath={describePath} onPick={pick} />
        </section>
        {row && (
          <section className={s.card}>
            <h2 className={s.h2}>History</h2>
            <History revisions={revisions} onLoad={r => {
              const next = withKeys(lessonOf(r.data)); next.id = row.id;
              setD(next);
              if (typeof r.data.status === 'string') setStatus(r.data.status as Status);
              setMsg({ ok: true, text: 'Loaded that version. Save to make it current.' });
            }} />
          </section>
        )}
        {row && (
          <section className={s.card}>
            <p className={`${s.small} ${s.muted}`} style={{ marginBottom: 10 }}>Only a lesson no learner has done can be deleted. Set it to Draft to hide it.</p>
            <button type="button" className={s.btnDanger} disabled={pending} onClick={() => {
              if (!confirm(`Delete “${row.title}”?`)) return;
              run(async () => { const r = await deleteLesson(row.id); if (r.ok) { setSavedAs(JSON.stringify([data, status])); router.replace(`${base}/course/universe/${row.universe}`); } else setMsg({ ok: false, text: r.error }); });
            }}>Delete lesson</button>
          </section>
        )}
      </aside>
    </div>
  );
}

/* ---------------------------------------------------------------- the lesson's own fields */

function Meta({ d, set, problems, universes, isNew, onId, onTitle }: {
  d: Draft; set: (p: Partial<Draft>) => void; problems: ReturnType<typeof checkLesson>['problems']; universes: UniverseRow[];
  isNew: boolean; idTouched: boolean; onId: (v: string) => void; onTitle: (v: string) => void;
}) {
  return (
    <section className={s.card} id="lesson-meta" style={{ scrollMarginTop: 80 }}>
      <div className={s.form}>
        <div className={s.formRow}>
          <F label="Title" hint={<Count value={d.title} max={LIMITS.title} />}>
            <input className={s.input} value={d.title} onChange={e => onTitle(e.target.value)} placeholder="Volts are the push" {...invalid(problems, 'title')} />
          </F>
          <F label="Address" hint={isNew ? 'Opens at /learn/… and keys learners’ progress: it can’t change after it’s created.' : 'Fixed: learners’ progress is kept under it.'}>
            <input className={`${s.input} ${s.mono}`} value={d.id} disabled={!isNew} onChange={e => onId(e.target.value.toLowerCase())} placeholder="volts-push" {...invalid(problems, 'id')} />
          </F>
        </div>
        <F label="Note" hint={<>One line under the title on the map. <Count value={d.note} max={LIMITS.note} /></>}>
          <input className={s.input} value={d.note} onChange={e => set({ note: e.target.value })} placeholder="1.5 V, 3 V, 9 V: a bigger number is a stronger push" {...invalid(problems, 'note')} />
        </F>
        <div className={s.formRow}>
          <F label="Universe">
            <select className={s.select} value={d.universe} onChange={e => set({ universe: Number(e.target.value) })} {...invalid(problems, 'universe')}>
              {universes.map(u => <option key={u.n} value={u.n}>{u.n} · {u.world}{u.published ? '' : ' (planned)'}</option>)}
            </select>
          </F>
          <F label="Kind" hint={d.kind === 'project' ? 'Finishing it completes the universe. One per universe; it always plays last.' : 'Lights one of the planet’s rings.'}>
            <select className={s.select} value={d.kind} onChange={e => set({ kind: e.target.value as Draft['kind'] })}>
              <option value="lesson">Lesson</option><option value="project">Ending project</option>
            </select>
          </F>
          <F label="Picture on the map">
            <select className={s.select} value={d.glyph} onChange={e => set({ glyph: e.target.value as Glyph })} {...invalid(problems, 'glyph')}>
              {GLYPHS.map(g => <option key={g} value={g}>{GLYPH_LABELS[g]}</option>)}
            </select>
          </F>
        </div>
        <F label="Parts the learner meets" hint="Added to their collection when they finish.">
          <div className={s.row}>
            {PARTS.map(p => (
              <label key={p} className={s.check}>
                <input type="checkbox" checked={d.parts.includes(p)} onChange={e => set({ parts: e.target.checked ? [...d.parts, p] : d.parts.filter(x => x !== p) })} />{p}
              </label>
            ))}
          </div>
        </F>
        <F label={d.kind === 'project' ? 'What Max says when the universe is complete' : 'What Max says when the ring lights'} hint={<Count value={d.ring} max={LIMITS.ring} />}>
          <textarea className={s.textarea} style={{ minHeight: 60 }} value={d.ring} onChange={e => set({ ring: e.target.value })} {...invalid(problems, 'ring')} />
        </F>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- the recap */

/** What the learner now knows, shown after the last step and before the ring: two to four points, each one short
    sentence and a little picture. None at all is allowed too (the lesson then goes straight to its ring). */
function RecapFields({ d, set, problems }: { d: Draft; set: (p: Partial<Draft>) => void; problems: Problems }) {
  const recap = d.recap ?? [];
  const put = (n: number, pt: Partial<RecapPoint>) => set({ recap: recap.map((x, j) => (j === n ? { ...x, ...pt } : x)) });
  const [, hi] = LIMITS.recap;
  const top = problems.find(x => x.level === 'error' && x.path === 'recap');
  return (
    <section className={s.card}>
      <h2 className={s.h2}>Recap</h2>
      <p className={s.hint} style={{ marginTop: 0 }}>
        Shown after the last step, before the ring lights: what the learner now knows. {LIMITS.recap[0]} to {hi} points, one simple sentence each.
      </p>
      {top && <p className={s.badBox}>{top.message}</p>}
      <div className={s.stack} style={{ gap: 8 }}>
        {recap.map((pt, n) => (
          <div key={n} className={s.formRow}>
            <F label={`Point ${n + 1}`} hint={<Count value={pt.say} max={LIMITS.recapSay} />}>
              <input className={s.input} value={pt.say} onChange={e => put(n, { say: e.target.value })} {...invalid(problems, `recap[${n}].say`)} />
            </F>
            <div className={s.stack} style={{ gap: 8 }}>
              <PicSelect value={pt.pic} onChange={v => put(n, { pic: v as PicId })} invalidProps={invalid(problems, `recap[${n}].pic`)} />
              <button type="button" className={`${s.btnGhost} ${s.btnSmall}`} onClick={() => set({ recap: recap.filter((_, j) => j !== n) })}>Remove point</button>
            </div>
          </div>
        ))}
        {recap.length < hi && (
          <button type="button" className={`${s.btnGhost} ${s.btnSmall}`} style={{ alignSelf: 'flex-start' }}
            onClick={() => set({ recap: [...recap, { say: '', pic: '' as PicId }] })}>+ Point</button>
        )}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- one step */

type Problems = ReturnType<typeof checkLesson>['problems'];

function StepCard({ i, st, n, problems, up, put, onMove, onRemove, onDuplicate, onAddBelow, onPreview, canPreview }: {
  i: number; st: DStep; n: number; problems: Problems; up: (p: Partial<DStep>) => void; put: (st: DStep) => void; onMove: (d: -1 | 1) => void;
  onRemove: () => void; onDuplicate: () => void; onAddBelow: () => void; onPreview: () => void; canPreview: boolean;
}) {
  const P = (k: string) => `steps[${i}].${k}`;
  const bad = (k: string) => invalid(problems, P(k));
  const errs = problems.filter(p => p.level === 'error'), warns = problems.filter(p => p.level === 'warn');
  const phase = st.kind === 'teach' ? st.phase : st.kind === 'do' ? 'do' : 'check';
  return (
    <article className={c.step} id={`step-${i}`} data-bad={errs.length > 0}>
      <header className={c.stepHead}>
        <span className={c.stepNo}>{i + 1}</span>
        <select className={s.select} value={st.kind} onChange={e => put(changeKind(st, e.target.value as StepKind))} aria-label="Step kind" title={STEP_LABELS[st.kind].about}>
          {STEP_KINDS.map(k => <option key={k} value={k}>{STEP_LABELS[k].label}</option>)}
        </select>
        {st.kind === 'teach'
          ? <select className={s.select} value={st.phase ?? 'meet'} onChange={e => up({ phase: e.target.value as Phase })} aria-label="Phase" {...bad('phase')}>
              {PHASES.map(p => <option key={p} value={p}>{p[0].toUpperCase() + p.slice(1)}</option>)}
            </select>
          : <span className={c.phase} data-phase={phase}>{phase}</span>}
        <MoodSelect value={st.mood} onChange={v => up({ mood: v })} label="Max’s mood" />
        <span className={c.stepTools}>
          <button type="button" className={c.icon} onClick={onPreview} disabled={!canPreview} title="Preview from this step">▶</button>
          <button type="button" className={c.icon} onClick={() => onMove(-1)} disabled={i === 0} aria-label="Move up">↑</button>
          <button type="button" className={c.icon} onClick={() => onMove(1)} disabled={i === n - 1} aria-label="Move down">↓</button>
          <button type="button" className={c.icon} onClick={onDuplicate} title="Duplicate">⧉</button>
          <button type="button" className={c.icon} onClick={onAddBelow} title="Add a step below">＋</button>
          <button type="button" className={c.icon} onClick={() => { if (n > 1 && confirm(`Remove step ${i + 1}?`)) onRemove(); }} disabled={n === 1} aria-label="Remove step">✕</button>
        </span>
      </header>
      <div className={c.stepBody}>
        {errs.length > 0 && <ul className={c.stepErrors}>{errs.map((p, k) => <li key={k}>{p.message}</li>)}</ul>}
        {warns.length > 0 && <ul className={c.stepWarns}>{warns.map((p, k) => <li key={k}>{p.message}</li>)}</ul>}
        {(st.kind === 'teach' || st.kind === 'do') && <TeachFields i={i} st={st} up={up} bad={bad} />}
        {st.kind === 'check' && <CheckFields i={i} st={st} up={up} bad={bad} problems={problems} />}
        {st.kind === 'order' && <OrderFields st={st} up={up} bad={bad} />}
        {st.kind === 'sort' && <SortFields st={st} up={up} bad={bad} />}
      </div>
    </article>
  );
}

type FieldProps = { st: DStep; up: (p: Partial<DStep>) => void; bad: (k: string) => object };

function TeachFields({ i, st, up, bad }: FieldProps & { i: number }) {
  const isDo = st.kind === 'do';
  const task = isDo || !!st.task;
  return (
    <>
      <F label="Max says" hint={<Count value={st.say} max={LIMITS.say} />}>
        <textarea className={s.textarea} style={{ minHeight: 64 }} value={st.say ?? ''} onChange={e => up({ say: e.target.value })} {...bad('say')} />
      </F>
      <SceneFields i={i} st={st} up={up} bad={bad} required={isDo} />
      {!isDo && <BeatFields st={st} up={up} bad={bad} />}
      {!isDo && (
        <label className={s.check}>
          <input type="checkbox" checked={!!st.task} onChange={e => up({ task: e.target.checked || undefined })} />
          <span><b>Task</b>: the learner does something in the scene before going on (open it, close the switch…). It doesn’t count as an exercise; a Do step does.</span>
        </label>
      )}
      {task && (
        <div className={s.formRow}>
          <F label="Then Max says" hint={<Count value={st.after} max={LIMITS.say} />}>
            <textarea className={s.textarea} style={{ minHeight: 56 }} value={st.after ?? ''} onChange={e => up({ after: e.target.value })} {...bad('after')} />
          </F>
          <div className={s.stack} style={{ gap: 10 }}>
            <F label="Hint while waiting" hint="The footer’s nudge, a few words.">
              <input className={s.input} value={st.hint ?? ''} maxLength={LIMITS.hint} onChange={e => up({ hint: e.target.value })} {...bad('hint')} />
            </F>
            {!isDo && <F label="Max’s mood after"><MoodSelect value={st.afterMood} onChange={v => up({ afterMood: v })} label="Max’s mood after the task" /></F>}
          </div>
        </div>
      )}
    </>
  );
}

/** A told scene: more lines for Max, one per Continue, while the scene plays its next part (each scene's notes say
    what its beats show). */
function BeatFields({ st, up, bad }: FieldProps) {
  const beats = st.beats ?? [];
  const set = (n: number, b: Partial<Beat>) => up({ beats: beats.map((x, j) => (j === n ? { ...x, ...b } : x)) });
  return (
    <div className={s.stack} style={{ gap: 8 }}>
      {beats.map((b, n) => (
        <div key={n} className={s.formRow}>
          <F label={`Beat ${n + 1}: then Max says`} hint={<Count value={b.say} max={LIMITS.say} />}>
            <textarea className={s.textarea} style={{ minHeight: 52 }} value={b.say} onChange={e => set(n, { say: e.target.value })} {...bad(`beats[${n}].say`)} />
          </F>
          <div className={s.stack} style={{ gap: 8 }}>
            <MoodSelect value={b.mood} onChange={v => set(n, { mood: v })} label={`Max’s mood in beat ${n + 1}`} />
            <button type="button" className={`${s.btnGhost} ${s.btnSmall}`} onClick={() => up({ beats: beats.filter((_, j) => j !== n) })}>Remove beat</button>
          </div>
        </div>
      ))}
      {beats.length < LIMITS.beats && (
        <button type="button" className={`${s.btnGhost} ${s.btnSmall}`} style={{ alignSelf: 'flex-start' }} disabled={!st.scene}
          title={st.scene ? 'Max tells this scene in one more beat' : 'Choose a scene first'} onClick={() => up({ beats: [...beats, { say: '' }] })}>+ Beat</button>
      )}
    </div>
  );
}

function SceneFields({ i, st, up, bad, required, answerable }: FieldProps & { i: number; required?: boolean; answerable?: boolean }) {
  const ids = SCENE_IDS.filter(id => !answerable || (SCENES[id] as { answerable?: boolean }).answerable);
  const spec = st.scene ? (SCENES[st.scene].props as Readonly<Record<string, PropSpec>>) : {};
  const props = st.props ?? {};
  const setProp = (k: string, v: string | number | boolean | undefined) => {
    const next = { ...props };
    if (v === undefined || v === '' || v === false) delete next[k]; else next[k] = v;
    up({ props: next });
  };
  return (
    <div className={s.stack} style={{ gap: 8 }}>
      <F label={answerable ? 'Scene to tap' : 'Scene'} hint={st.scene ? SCENES[st.scene].about : 'Max talks without a scene.'}>
        <select className={s.select} value={st.scene ?? ''} {...bad('scene')}
          onChange={e => up({ scene: (e.target.value || undefined) as SceneId | undefined, props: undefined })}>
          {!required && <option value="">No scene</option>}
          {ids.map(id => <option key={id} value={id}>{SCENES[id].label}</option>)}
        </select>
      </F>
      {Object.keys(spec).length > 0 && (
        <div className={c.props}>
          {Object.entries(spec).map(([k, p]) => {
            const v = props[k];
            const id = `s${i}-${k}`;
            if (p.type === 'bool') return (
              <label key={k} className={s.check}><input type="checkbox" checked={v === true} onChange={e => setProp(k, e.target.checked)} {...bad(`props.${k}`)} /><span>{p.label}</span></label>
            );
            return (
              <div key={k} className={s.field}>
                <label className={s.label} htmlFor={id}>{p.label}</label>
                {p.type === 'enum' ? (
                  <select id={id} className={s.select} value={String(v ?? '')} onChange={e => setProp(k, e.target.value)} {...bad(`props.${k}`)}>
                    <option value="">Default</option>
                    {p.options.map((o, oi) => <option key={o} value={o}>{p.labels?.[oi] ?? o}</option>)}
                  </select>
                ) : p.type === 'int' ? (
                  <input id={id} className={s.input} type="number" min={p.min} max={p.max} value={v === undefined ? '' : String(v)}
                    onChange={e => setProp(k, e.target.value === '' ? undefined : Number(e.target.value))} {...bad(`props.${k}`)} />
                ) : (
                  <input id={id} className={`${s.input} ${s.mono}`} placeholder={p.example} value={String(v ?? '')} onChange={e => setProp(k, e.target.value.trim())} {...bad(`props.${k}`)} />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

type Mode = 'words' | 'pics' | 'blank' | 'tap';
const MODES: { id: Mode; label: string }[] = [
  { id: 'words', label: 'Words' }, { id: 'pics', label: 'Pictures' }, { id: 'blank', label: 'Fill the gap' }, { id: 'tap', label: 'Tap the scene' },
];

function CheckFields({ i, st, up, bad, problems }: FieldProps & { i: number; problems: Problems }) {
  const mode: Mode = st.tapScene ? 'tap' : st.blank !== undefined ? 'blank' : st.pics ? 'pics' : 'words';
  const options = st.options ?? [];
  const answer = st.answer ?? 0;
  const setMode = (m: Mode) => {
    const off: Partial<DStep> = { tapScene: undefined, blank: undefined, art: undefined, pics: undefined };
    if (mode === 'tap') { off.scene = undefined; off.props = undefined; }
    if (m === 'pics') up({ ...off, pics: options.map(() => '' as const) });
    else if (m === 'blank') up({ ...off, blank: '' });
    else if (m === 'tap') up({ ...off, tapScene: true, scene: 'cutaway', props: { still: true, plus: 0, minus: 1 } });
    else up(off);
  };
  const setOption = (k: number, v: string) => up({ options: options.map((o, x) => (x === k ? v : o)) });
  const addOption = () => up({ options: [...options, ''], pics: st.pics ? [...st.pics, ''] : undefined });
  const removeOption = (k: number) => up({
    options: options.filter((_, x) => x !== k), pics: st.pics?.filter((_, x) => x !== k),
    answer: k === answer ? 0 : k < answer ? answer - 1 : answer,
  });
  return (
    <>
      <F label="Question" hint={<Count value={st.ask} max={LIMITS.ask} />}>
        <input className={s.input} value={st.ask ?? ''} onChange={e => up({ ask: e.target.value })} {...bad('ask')} />
      </F>
      <F label="Answered with">
        <div className={s.seg} role="radiogroup" aria-label="Answered with">
          {MODES.map(m => <button key={m.id} type="button" role="radio" aria-checked={mode === m.id} data-on={mode === m.id} onClick={() => setMode(m.id)}>{m.label}</button>)}
        </div>
      </F>
      {mode === 'blank' && (
        <div className={s.formRow}>
          <F label="Sentence" hint={`Write ${GAP} where the gap goes; the picked option fills it.`}>
            <input className={s.input} value={st.blank ?? ''} onChange={e => up({ blank: e.target.value })} placeholder={`Volts tell you how hard a battery ${GAP} the charges.`} {...bad('blank')} />
          </F>
          <F label="Picture beside it"><PicSelect value={st.art} onChange={v => up({ art: v || undefined })} none /></F>
        </div>
      )}
      {mode === 'tap' && <SceneFields i={i} st={st} up={up} bad={bad} required answerable />}
      {mode === 'tap' && <p className={c.about}>{st.scene === 'stack' ? 'Each cell is an option, left to right: give as many starting cells as options.' : 'Set which option each end picks with “+ end” and “− end” above.'}</p>}
      <F label={mode === 'tap' ? 'Options (what each tap means)' : 'Options'} hint="Tick the right one.">
        <div className={c.rows} {...invalid(problems, `steps[${i}].options`)}>
          {options.map((o, k) => (
            <div key={k} className={c.rowItem}>
              <label className={c.right}><input type="radio" name={`ans-${i}`} checked={answer === k} onChange={() => up({ answer: k })} />Right</label>
              <input className={`${s.input} ${c.grow}`} value={o} onChange={e => setOption(k, e.target.value)} placeholder={`Option ${k + 1}`} maxLength={LIMITS.option} {...bad(`options[${k}]`)} />
              {mode === 'pics' && <PicSelect value={st.pics?.[k]} onChange={v => up({ pics: (st.pics ?? []).map((x, y) => (y === k ? v : x)) })} invalidProps={bad(`pics[${k}]`)} />}
              <button type="button" className={c.icon} onClick={() => removeOption(k)} disabled={options.length <= LIMITS.options[0]} aria-label={`Remove option ${k + 1}`}>✕</button>
            </div>
          ))}
          {options.length < LIMITS.options[1] && <button type="button" className={`${s.btnGhost} ${s.btnSmall}`} style={{ alignSelf: 'start' }} onClick={addOption}>Add an option</button>}
        </div>
      </F>
      <F label="Why (shown after answering, right or wrong)" hint={<Count value={st.why} max={LIMITS.why} />}>
        <textarea className={s.textarea} style={{ minHeight: 56 }} value={st.why ?? ''} onChange={e => up({ why: e.target.value })} {...bad('why')} />
      </F>
    </>
  );
}

function OrderFields({ st, up, bad }: FieldProps) {
  const items = st.items ?? [];
  const setItems = (next: Item[]) => up({ items: next, show: next.length === items.length ? st.show : shuffled(next.length) });
  const show = st.show ?? [];
  return (
    <>
      <F label="Question" hint={<Count value={st.ask} max={LIMITS.ask} />}>
        <input className={s.input} value={st.ask ?? ''} onChange={e => up({ ask: e.target.value })} placeholder="Put them in order, weakest push first." {...bad('ask')} />
      </F>
      <div className={s.formRow}>
        <F label="First end of the scale"><input className={s.input} value={st.low ?? ''} onChange={e => up({ low: e.target.value })} placeholder="Weakest push" {...bad('low')} /></F>
        <F label="Last end"><input className={s.input} value={st.high ?? ''} onChange={e => up({ high: e.target.value })} placeholder="Strongest push" {...bad('high')} /></F>
      </div>
      <F label="Things, in the RIGHT order">
        <div className={c.rows}>
          {items.map((it, k) => (
            <div key={k} className={c.rowItem}>
              <span className={c.stepNo}>{k + 1}.</span>
              <input className={`${s.input} ${c.grow}`} value={it.label} maxLength={LIMITS.label} onChange={e => setItems(items.map((x, y) => (y === k ? { ...x, label: e.target.value } : x)))} {...bad(`items[${k}].label`)} />
              <PicSelect value={it.pic || undefined} none onChange={v => setItems(items.map((x, y) => (y === k ? { ...x, pic: v || undefined } : x)))} />
              <button type="button" className={c.icon} disabled={k === 0} onClick={() => { const a = [...items]; [a[k - 1], a[k]] = [a[k], a[k - 1]]; up({ items: a }); }} aria-label="Move up">↑</button>
              <button type="button" className={c.icon} disabled={items.length <= LIMITS.orderItems[0]} onClick={() => setItems(items.filter((_, y) => y !== k))} aria-label="Remove">✕</button>
            </div>
          ))}
          {items.length < LIMITS.orderItems[1] && <button type="button" className={`${s.btnGhost} ${s.btnSmall}`} style={{ alignSelf: 'start' }} onClick={() => setItems([...items, { label: '' }])}>Add a thing</button>}
        </div>
      </F>
      <div className={s.row} {...bad('show')}>
        <span className={s.small}>Learners first see them as: <b>{show.map(k => items[k]?.label || `#${k + 1}`).join(' · ')}</b></span>
        <button type="button" className={`${s.btnGhost} ${s.btnSmall}`} onClick={() => up({ show: shuffled(items.length) })}>Shuffle</button>
      </div>
      <F label="Why" hint={<Count value={st.why} max={LIMITS.why} />}>
        <textarea className={s.textarea} style={{ minHeight: 56 }} value={st.why ?? ''} onChange={e => up({ why: e.target.value })} {...bad('why')} />
      </F>
    </>
  );
}

function SortFields({ st, up, bad }: FieldProps) {
  const bins = st.bins ?? ['', ''];
  const items = st.items ?? [];
  return (
    <>
      <F label="Question" hint={<Count value={st.ask} max={LIMITS.ask} />}>
        <input className={s.input} value={st.ask ?? ''} onChange={e => up({ ask: e.target.value })} placeholder="Safe or not safe? Sort each card." {...bad('ask')} />
      </F>
      <div className={s.formRow}>
        {[0, 1].map(k => (
          <F key={k} label={`Bin ${k + 1}`}>
            <input className={s.input} value={bins[k]} maxLength={LIMITS.bin} onChange={e => up({ bins: (k === 0 ? [e.target.value, bins[1]] : [bins[0], e.target.value]) as [string, string] })} {...bad(`bins[${k}]`)} />
          </F>
        ))}
      </div>
      <F label="Cards">
        <div className={c.rows}>
          {items.map((it, k) => (
            <div key={k} className={c.rowItem}>
              <input className={`${s.input} ${c.grow}`} value={it.label} maxLength={LIMITS.label} onChange={e => up({ items: items.map((x, y) => (y === k ? { ...x, label: e.target.value } : x)) })} {...bad(`items[${k}].label`)} />
              <select className={s.select} value={it.bin ?? 0} onChange={e => up({ items: items.map((x, y) => (y === k ? { ...x, bin: Number(e.target.value) as 0 | 1 } : x)) })} aria-label="Goes in">
                <option value={0}>→ {bins[0] || 'Bin 1'}</option><option value={1}>→ {bins[1] || 'Bin 2'}</option>
              </select>
              <button type="button" className={c.icon} disabled={items.length <= LIMITS.sortItems[0]} onClick={() => up({ items: items.filter((_, y) => y !== k) })} aria-label="Remove">✕</button>
            </div>
          ))}
          {items.length < LIMITS.sortItems[1] && <button type="button" className={`${s.btnGhost} ${s.btnSmall}`} style={{ alignSelf: 'start' }} onClick={() => up({ items: [...items, { label: '', bin: 0 }] })}>Add a card</button>}
        </div>
      </F>
      <F label="Why" hint={<Count value={st.why} max={LIMITS.why} />}>
        <textarea className={s.textarea} style={{ minHeight: 56 }} value={st.why ?? ''} onChange={e => up({ why: e.target.value })} {...bad('why')} />
      </F>
    </>
  );
}

function MoodSelect({ value, onChange, label }: { value: Mood | undefined; onChange: (v: Mood | undefined) => void; label: string }) {
  return (
    <select className={s.select} value={value ?? ''} onChange={e => onChange((e.target.value || undefined) as Mood | undefined)} aria-label={label} style={{ width: 'auto' }}>
      <option value="">Mood: default</option>
      {MOODS.map(m => <option key={m} value={m}>{m}</option>)}
    </select>
  );
}

function PicSelect({ value, onChange, none, invalidProps }: { value: PicId | '' | undefined; onChange: (v: PicId | '') => void; none?: boolean; invalidProps?: object }) {
  return (
    <select className={s.select} value={value ?? ''} onChange={e => onChange(e.target.value as PicId | '')} aria-label="Picture" {...invalidProps}>
      <option value="">{none ? 'No picture' : 'Choose a picture…'}</option>
      {PICS.map(p => <option key={p} value={p}>{PIC_LABELS[p]}</option>)}
    </select>
  );
}
