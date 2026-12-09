'use client';

/* Edits one universe: names, colours (with a live preview of the planet and a button in them), the field guide and
   the myth it fixes, and whether it is published. Checked as you type with the learner app's own rules. */
import { useMemo, useState, useTransition, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import { checkUniverse, contrast, GUIDE_ICONS, LIMITS, type GuideItem, type UniverseInfo } from '@stemgrid/course';
import { deleteUniverse, saveUniverse } from '../../course-actions';
import { universeOf, type Revision, type UniverseRow } from '@/lib/course';
import { s } from '@/ui/bits';
import { Count, F, History, ProblemList, invalid, useEditorKeys } from './EditorKit';
import c from './course.module.css';

const blank = (n: number): UniverseInfo => ({
  n, part: '', world: '', hook: '', published: false,
  theme: { c: '#5ab8f0', dk: '#1f7fb8', c2: '#7a8cff', ink: '#06263a' }, guide: [], myth: { wrong: '', right: '' },
});
const COLOURS = [['c', 'Main colour'], ['dk', 'Dark edge'], ['c2', 'Second colour'], ['ink', 'Text on it']] as const;

export default function UniverseEditor({ row, n, base, revisions, hasLessons }: {
  row: UniverseRow | null; n: number; base: string; revisions: Revision[]; hasLessons: boolean;
}) {
  const router = useRouter();
  const start = useMemo(() => (row ? universeOf(row) : blank(n)), [row, n]);
  const [u, setU] = useState<UniverseInfo>(start);
  const [savedAs, setSavedAs] = useState(JSON.stringify(start));
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, run] = useTransition();
  const { problems } = useMemo(() => checkUniverse(u), [u]);
  const errors = problems.filter(p => p.level === 'error').length;
  const dirty = JSON.stringify(u) !== savedAs;
  const set = (patch: Partial<UniverseInfo>) => setU(v => ({ ...v, ...patch }));
  const setGuide = (i: number, patch: Partial<GuideItem>) => set({ guide: u.guide.map((g, k) => (k === i ? { ...g, ...patch } : g)) });

  const save = () => {
    if (pending || errors || !dirty) return;
    run(async () => {
      const r = await saveUniverse({ universe: u, base: row?.updated_at ?? null });
      setMsg({ ok: r.ok, text: r.ok ? r.message : r.error });
      if (!r.ok) return;
      setSavedAs(JSON.stringify(u));
      if (!row) router.replace(`${base}/course/universe/${u.n}`); else router.refresh();
    });
  };
  useEditorKeys(dirty, save);

  const t = u.theme;
  const ok = (h: string) => /^#[0-9a-fA-F]{6}$/.test(h);
  const look = { '--c': ok(t.c) ? t.c : '#ccc' } as CSSProperties;

  return (
    <div className={c.split}>
      <div className={s.stack}>
        <section className={s.card}>
          <h2 className={s.h2}>World</h2>
          <div className={s.form}>
            <div className={s.formRow}>
              <F label="Number" hint={row ? 'Fixed once created.' : 'Its place in the course.'}>
                <input className={s.input} type="number" min={1} max={99} value={u.n} disabled={!!row} onChange={e => set({ n: Number(e.target.value) })} {...invalid(problems, 'n')} />
              </F>
              <F label="Part" hint="What it is about: Battery, Wire, LED…">
                <input className={s.input} value={u.part} maxLength={LIMITS.part} onChange={e => set({ part: e.target.value })} {...invalid(problems, 'part')} />
              </F>
              <F label="World’s name" hint="Plain, and says its part: Battery Planet, Wire World.">
                <input className={s.input} value={u.world} maxLength={LIMITS.world} onChange={e => set({ world: e.target.value })} {...invalid(problems, 'world')} />
              </F>
            </div>
            <F label="Hook" hint={<>One line on what this world is about, like “Where the push comes from”. <Count value={u.hook} max={LIMITS.hook} /></>}>
              <input className={s.input} value={u.hook} onChange={e => set({ hook: e.target.value })} {...invalid(problems, 'hook')} />
            </F>
          </div>
        </section>

        <section className={s.card}>
          <h2 className={s.h2}>Colours</h2>
          <div className={s.stack}>
            <div className={c.swatches}>
              {COLOURS.map(([k, label]) => (
                <F key={k} label={label}>
                  <span className={c.swatch}>
                    <input type="color" value={ok(t[k]) ? t[k] : '#000000'} onChange={e => set({ theme: { ...t, [k]: e.target.value } })} aria-label={label} />
                    <input className={`${s.input} ${s.mono}`} value={t[k]} onChange={e => set({ theme: { ...t, [k]: e.target.value.trim() } })} {...invalid(problems, `theme.${k}`)} />
                  </span>
                </F>
              ))}
            </div>
            <label className={s.check}>
              <input type="checkbox" checked={!!t.day} onChange={e => { const { day: _, ...rest } = t; set({ theme: e.target.checked ? { ...rest, day: true } : rest }); }} />
              <span><b>Day world</b>: a bright white-blue sky with clouds instead of night space (/learn, its lessons and the 3D shows).</span>
            </label>
            <div className={c.planetCard} data-day={!!t.day} style={look}>
              <span className={c.planet} style={{ background: `radial-gradient(circle at 32% 30%, ${t.c2}, ${t.c} 55%, ${t.dk})`, boxShadow: `0 0 40px ${t.c}66` }} aria-hidden />
              <span>
                <small style={{ opacity: .75 }}>Universe {u.n}</small><br />
                <b style={{ fontSize: 20 }}>{u.world || 'World name'}</b><br />
                <span className={c.chip} style={{ background: t.c, color: t.ink, boxShadow: `0 3px 0 ${t.dk}` }}>Start</span>
                {ok(t.c) && ok(t.ink) && <span className={s.small} style={{ marginLeft: 10, opacity: .8 }}>text contrast {contrast(t.c, t.ink).toFixed(1)}:1</span>}
              </span>
            </div>
          </div>
        </section>

        <section className={s.card}>
          <h2 className={s.h2}>Field guide</h2>
          <p className={`${s.small} ${s.muted}`} style={{ marginBottom: 12 }}>The big ideas of this world, shown behind the book button on /learn. Four is best.</p>
          <div className={c.rows}>
            {u.guide.map((g, i) => (
              <div key={i} className={s.card} style={{ padding: 12, boxShadow: 'inset 0 0 0 1px var(--line)' }}>
                <div className={c.rowItem}>
                  <select className={s.select} value={g.icon} onChange={e => setGuide(i, { icon: e.target.value as GuideItem['icon'] })} aria-label="Icon" {...invalid(problems, `guide[${i}].icon`)}>
                    {GUIDE_ICONS.map(ic => <option key={ic} value={ic}>{ic}</option>)}
                  </select>
                  <input className={`${s.input} ${c.grow}`} placeholder="The idea, in a few words" value={g.title} onChange={e => setGuide(i, { title: e.target.value })} {...invalid(problems, `guide[${i}].title`)} />
                  <button type="button" className={c.icon} disabled={i === 0} onClick={() => { const v = [...u.guide]; [v[i - 1], v[i]] = [v[i], v[i - 1]]; set({ guide: v }); }} aria-label="Move up">↑</button>
                  <button type="button" className={c.icon} onClick={() => set({ guide: u.guide.filter((_, k) => k !== i) })} aria-label="Remove idea">✕</button>
                </div>
                <textarea className={s.textarea} style={{ minHeight: 56, marginTop: 8 }} placeholder="One or two short sentences" value={g.note} onChange={e => setGuide(i, { note: e.target.value })} {...invalid(problems, `guide[${i}].note`)} />
              </div>
            ))}
          </div>
          {u.guide.length < LIMITS.guide && (
            <button type="button" className={`${s.btnGhost} ${s.btnSmall}`} style={{ marginTop: 10 }} onClick={() => set({ guide: [...u.guide, { icon: 'sparkles', title: '', note: '' }] })}>Add an idea</button>
          )}
          <div className={s.formRow} style={{ marginTop: 16 }}>
            <F label="Myth: the wrong idea it fixes">
              <textarea className={s.textarea} style={{ minHeight: 64 }} value={u.myth.wrong} onChange={e => set({ myth: { ...u.myth, wrong: e.target.value } })} {...invalid(problems, 'myth.wrong')} />
            </F>
            <F label="Truth">
              <textarea className={s.textarea} style={{ minHeight: 64 }} value={u.myth.right} onChange={e => set({ myth: { ...u.myth, right: e.target.value } })} {...invalid(problems, 'myth.right')} />
            </F>
          </div>
        </section>
      </div>

      <aside className={c.side}>
        <section className={`${s.card} ${c.saveBar}`}>
          <label className={s.check}>
            <input type="checkbox" checked={u.published} onChange={e => set({ published: e.target.checked })} />
            <span><b>Published</b>: its lessons that aren’t drafts are on learners’ map. Unpublished, it only shows on the star map, locked.</span>
          </label>
          <button type="button" className={s.btn} onClick={save} disabled={pending || !!errors || !dirty}>
            {pending ? 'Saving…' : errors ? `Fix ${errors} problem${errors === 1 ? '' : 's'} to save` : row ? 'Save changes' : 'Create universe'}
          </button>
          {dirty && !pending && <span className={c.dirty}>Unsaved changes · ⌘S saves</span>}
          {msg && <p role={msg.ok ? 'status' : 'alert'} className={msg.ok ? s.okBox : s.badBox}>{msg.text}</p>}
        </section>
        <section className={s.card}>
          <h2 className={s.h2}>Checks</h2>
          <ProblemList problems={problems} describePath={p => p.split(/[.[]/)[0] || 'Universe'} onPick={() => {}} />
        </section>
        {row && (
          <section className={s.card}>
            <h2 className={s.h2}>History</h2>
            <History revisions={revisions} onLoad={r => { setU(universeOf(r.data)); setMsg({ ok: true, text: 'Loaded that version. Save to make it current.' }); }} />
          </section>
        )}
        {row && !hasLessons && (
          <section className={s.card}>
            <button type="button" className={s.btnDanger} disabled={pending} onClick={() => {
              if (!confirm(`Delete universe ${row.n}, ${row.world}?`)) return;
              run(async () => { const r = await deleteUniverse(row.n); if (r.ok) router.replace(`${base}/course`); else setMsg({ ok: false, text: r.error }); });
            }}>Delete universe</button>
          </section>
        )}
      </aside>
    </div>
  );
}

