'use client';

/* The first lesson: four parts, five exercises in three formats (pick the part, drag each job to its part, pick
   the meaning). Pick the part: Max gives a clue about what a part does and the names stay hidden. A wrong pick shows
   that part's name and why it isn't the one, and the learner gets one more try; a second miss shows the answer and
   comes back once at the end. Halfway, Max pops up to cheer. */

import { useMemo, useRef, useState } from 'react';
import type { PartName } from '@/lib/learner';
import { LESSON, PARTS, PRAISE, type Exercise } from './content';
import { MaxSpot, Say, useMax } from './Max';
import { sfx, speak } from './sound';
import type { Pictures } from './stage';
import { BottomBar, Button, Frame, TopBar } from './ui';
import o from './onboard.module.css';

export function PartPic({ part, pics, size = 'md' }: { part: PartName; pics: Pictures; size?: 'sm' | 'md' | 'lg' }) {
  const src = pics[part];
  return (
    <span className={`${o.pic} ${o['pic_' + size]}`}>
      {src
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={src} alt="" draggable={false} />
        : <span className={o.picFallback}>{PARTS[part].icon}</span>}
    </span>
  );
}

type Status = 'answering' | 'retry' | 'right' | 'wrong';
const LETTERS = 'ABCDEF';
const lower = (t: string) => t[0].toLowerCase() + t.slice(1);

export default function Lesson({ pics, total, onDone, onExit }: {
  pics: Pictures; total: number; onDone: (firstTry: number, exercises: number) => void; onExit: () => void;
}) {
  const [queue, setQueue] = useState<Exercise[]>(LESSON);
  const [at, setAt] = useState(0);
  const [status, setStatus] = useState<Status>('answering');
  const [choice, setChoice] = useState<number | null>(null);
  const [firstTry, setFirstTry] = useState<Set<string>>(new Set());
  const [missed, setMissed] = useState<Set<string>>(new Set());
  const [combo, setCombo] = useState(0);
  const [cheer, setCheer] = useState(false);
  const [praise, setPraise] = useState(0);
  const [tried, setTried] = useState<number[]>([]);   // wrong picks on this question so far
  const { guide } = useMax();

  const ex = queue[at];
  const doneCount = new Set(queue.slice(0, at).map(e => e.id)).size;
  const progress = (doneCount + (status === 'right' ? 1 : 0)) / total;

  const answer = (right: boolean, clean = right) => {
    setStatus(right ? 'right' : 'wrong');
    if (right) {
      sfx.right(); setCombo(c => c + 1); setPraise(p => p + 1);
      if (!missed.has(ex.id) && clean) setFirstTry(s => new Set(s).add(ex.id));
      if (!clean) setMissed(s => new Set(s).add(ex.id));
    } else {
      sfx.wrong(); setCombo(0);
      if (!missed.has(ex.id)) { setMissed(s => new Set(s).add(ex.id)); setQueue(q => [...q, ex]); }
    }
  };
  // a first wrong pick: say why, then let them try again
  const check = () => {
    if (ex.kind !== 'pick') { answer(choice === (ex.kind === 'meaning' ? ex.answer : -1)); return; }
    const right = ex.options[choice!] === ex.part;
    if (right) { answer(true, tried.length === 0); return; }
    if (tried.length === 0) { sfx.wrong(); setCombo(0); setTried([choice!]); setStatus('retry'); guide?.mood('thinking'); return; }
    answer(false);
  };
  const retry = () => { setChoice(null); setStatus('answering'); guide?.mood('curious'); };
  const next = () => {
    if (ex.kind === 'match' && status === 'right' && !cheer) { setCheer(true); return; }
    setCheer(false); setChoice(null); setTried([]); setStatus('answering');
    if (at + 1 >= queue.length) onDone(firstTry.size, LESSON.length);
    else setAt(at + 1);
  };

  if (cheer) {
    return (
      <Frame top={<TopBar progress={progress} onClose={onExit} combo={combo} />}
        bottom={<BottomBar><Button primary kind="primary" onClick={next}>Continue</Button></BottomBar>}>
        <div className={o.cheer}>
          <Say text="You’re a natural! Keep going: a real circuit is coming up." mood="excited" tail="left" className={o.cheerSay} />
          <MaxSpot size={200} rise className={o.cheerMax} />
        </div>
      </Frame>
    );
  }

  const correctLabel = ex.kind === 'pick' ? PARTS[ex.part].name : ex.kind === 'meaning' ? ex.options[ex.answer] : '';
  return (
    <Frame top={<TopBar progress={progress} onClose={onExit} combo={combo} />}
      bottom={status === 'retry' && ex.kind === 'pick' ? (
        <BottomBar tone="wrong" left={
          <div className={o.verdict}>
            <span className={o.verdictIcon} aria-hidden="true">?</span>
            <div><b>Not quite!</b><span>{ex.wrong[ex.options[tried[0]]] ?? `That’s the ${PARTS[ex.options[tried[0]]].name}.`} Try again!</span></div>
          </div>
        }>
          <Button primary kind="wrong" onClick={retry}>Try again</Button>
        </BottomBar>
      ) : status === 'answering' ? (
        <BottomBar left={ex.kind !== 'match' ? <Button kind="outline" onClick={() => answer(false)}>Skip</Button> : undefined}>
          {ex.kind !== 'match' && (
            <Button primary kind="primary" disabled={choice == null} onClick={check}>Check</Button>
          )}
        </BottomBar>
      ) : (
        <BottomBar tone={status === 'right' ? 'right' : 'wrong'} left={
          <div className={o.verdict}>
            <span className={o.verdictIcon} aria-hidden="true">{status === 'right' ? '✓' : '✕'}</span>
            <div>
              <b>{status === 'right' ? PRAISE[praise % PRAISE.length] : 'Not quite!'}</b>
              {status === 'right' && ex.kind === 'pick' && <span>That’s the {PARTS[ex.part].name}: it {lower(PARTS[ex.part].job)}.</span>}
              {status === 'wrong' && correctLabel && <span>Correct answer: {correctLabel}{ex.kind === 'pick' ? `: it ${lower(PARTS[ex.part].job)}.` : ''}</span>}
              {status === 'wrong' && !correctLabel && <span>Let’s try that again later.</span>}
            </div>
          </div>
        }>
          <Button primary kind={status === 'right' ? 'green' : 'wrong'} onClick={() => { guide?.mood('happy'); next(); }}>Continue</Button>
        </BottomBar>
      )}>
      <div className={o.exercise} key={`${ex.id}-${at}`}>
        {ex.kind === 'pick' && (
          <>
            <div className={o.clue}>
              <MaxSpot size={104} className={o.clueMax} />
              <div className={o.clueBody}>
                {ex.isNew && !missed.has(ex.id) && <span className={o.newTag}><i aria-hidden="true">✦</i> New part</span>}
                <Say text={ex.ask} mood="curious" className={o.clueSay} />
              </div>
            </div>
            <div className={o.bins}>
              {ex.options.map((p, i) => {
                const final = status === 'right' || status === 'wrong', out = tried.includes(i);
                const shown = final || out, isAnswer = final && p === ex.part;
                const state = isAnswer ? o.binRight : (status === 'wrong' && choice === i) || (status === 'retry' && out) ? o.binWrong : out ? o.binOut : choice === i ? o.binOn : '';
                return (
                  <button key={p} type="button" data-key={i + 1} disabled={status !== 'answering' || out} aria-pressed={choice === i}
                    aria-label={shown ? PARTS[p].name : `Part ${LETTERS[i]}`}
                    className={`${o.bin} ${state}`} style={{ animationDelay: `${0.15 + i * 0.07}s` }}
                    onClick={() => { sfx.pick(); setChoice(i); }}>
                    <span className={o.binBay}>
                      <i className={o.binLed} aria-hidden="true" />
                      <PartPic part={p} pics={pics} />
                    </span>
                    <span className={o.binFoot}>
                      {shown
                        ? <span className={o.binName} key="name"><b>{PARTS[p].name}</b>{isAnswer && <small>{PARTS[p].job}</small>}</span>
                        : <span className={o.binMystery}>Part {LETTERS[i]}</span>}
                      <kbd className={o.key}>{i + 1}</kbd>
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}
        {ex.kind === 'meaning' && (
          <>
            <h1 className={o.ask}>{ex.ask}</h1>
            <div className={o.meaning}>
              <div className={o.meaningPic}><PartPic part={ex.part} pics={pics} size="lg" /><b>{PARTS[ex.part].name}</b></div>
              <div className={o.rows}>
                {ex.options.map((t, i) => (
                  <button key={t} type="button" data-key={i + 1} disabled={status !== 'answering'} aria-pressed={choice === i}
                    className={`${o.rowOpt} ${choice === i ? o.cardOn : ''} ${status !== 'answering' && i === ex.answer ? o.cardRight : ''} ${status === 'wrong' && choice === i ? o.cardWrong : ''}`}
                    onClick={() => { sfx.pick(); setChoice(i); }}>
                    <kbd className={o.key}>{i + 1}</kbd><span>{t}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
        {ex.kind === 'match' && <Match parts={ex.parts} ask={ex.ask} pics={pics} onDone={clean => answer(true, clean)} done={status !== 'answering'} />}
      </div>
    </Frame>
  );
}

/* Drag each job from the tray into the socket beside the part that does it (or tap a job, then a socket; or the
   number keys). A right drop snaps in and the copper trace from the part to its job lights up; a wrong one bounces
   back to the tray with a nudge that doesn't give the answer away. */
const theName = (p: PartName) => (p === 'led' ? 'LED' : PARTS[p].name.toLowerCase());

function Match({ parts, ask, pics, onDone, done }: { parts: PartName[]; ask: string; pics: Pictures; onDone: (clean: boolean) => void; done: boolean }) {
  const jobs = useMemo(() => {
    const j = [...parts]; for (let i = j.length - 1; i > 0; i--) { const k = (i * 7 + 3) % (i + 1); [j[i], j[k]] = [j[k], j[i]]; }
    if (j.every((p, i) => p === parts[i])) j.push(j.shift()!);
    return j;
  }, [parts]);
  const [placed, setPlaced] = useState<PartName[]>([]);              // parts whose job is in their socket
  const [sel, setSel] = useState<PartName | null>(null);             // a job tapped, waiting for a socket
  const [drag, setDrag] = useState<{ id: PartName; dx: number; dy: number } | null>(null);
  const [over, setOver] = useState<PartName | null>(null);
  const [bad, setBad] = useState<{ slot: PartName; job: PartName } | null>(null);
  const [nudge, setNudge] = useState('');
  const slips = useRef(0);
  const press = useRef<{ x: number; y: number; id: PartName; moved: boolean } | null>(null);

  const drop = (job: PartName, slot: PartName) => {
    setSel(null);
    if (job === slot) {
      sfx.snap(); setTimeout(() => sfx.match(), 60); setNudge('');
      const m = [...placed, job]; setPlaced(m);
      if (m.length === parts.length) setTimeout(() => onDone(slips.current === 0), 650);
    } else {
      sfx.wrong(); slips.current += 1; setBad({ slot, job });
      setNudge(`That’s not the ${theName(slot)}’s job. Try another part!`);
      setTimeout(() => setBad(null), 600);
    }
  };
  const slotAt = (x: number, y: number) => {
    for (const el of document.elementsFromPoint(x, y)) { const s = (el as HTMLElement).dataset?.slot as PartName | undefined; if (s && !placed.includes(s)) return s; }
    return null;
  };
  const end = () => { press.current = null; setDrag(null); setOver(null); };

  const chipEvents = (id: PartName) => ({
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      if (done || placed.includes(id) || e.button > 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      press.current = { x: e.clientX, y: e.clientY, id, moved: false };
    },
    onPointerMove: (e: React.PointerEvent) => {
      const s = press.current; if (!s) return;
      const dx = e.clientX - s.x, dy = e.clientY - s.y;
      if (!s.moved && Math.hypot(dx, dy) < 6) return;
      if (!s.moved) { s.moved = true; sfx.pick(); setSel(null); }
      setDrag({ id: s.id, dx, dy }); setOver(slotAt(e.clientX, e.clientY));
    },
    onPointerUp: (e: React.PointerEvent) => {
      const s = press.current; if (!s) return;
      const slot = s.moved ? slotAt(e.clientX, e.clientY) : null;
      end();
      if (!s.moved) { sfx.pick(); setSel(sel === id ? null : id); return; }
      if (slot) drop(id, slot);
    },
    onPointerCancel: end,
    onClick: (e: React.MouseEvent) => { if (e.detail === 0) { sfx.pick(); setSel(sel === id ? null : id); } },   // keyboard
  });

  return (
    <>
      <div className={o.clue}>
        <MaxSpot size={104} className={o.clueMax} />
        <div className={o.clueBody}><Say text={ask} mood="curious" className={o.clueSay} /></div>
      </div>
      <div className={o.board}>
        {parts.map((p, i) => {
          const on = placed.includes(p);
          return (
            <div key={p} className={`${o.mrow} ${on ? o.mrowOn : ''}`} style={{ animationDelay: `${0.1 + i * 0.06}s` }}>
              <div className={o.mpart}><PartPic part={p} pics={pics} size="sm" /><b>{PARTS[p].name}</b></div>
              <i className={o.mtrace} aria-hidden="true"><span /></i>
              <button type="button" data-slot={p} data-key={jobs.length + i + 1} disabled={done || on}
                aria-label={on ? `${PARTS[p].name}: ${PARTS[p].job}` : `Put the job beside ${PARTS[p].name}`}
                className={`${o.socket} ${sel && !on ? o.socketReady : ''} ${over === p ? o.socketOver : ''} ${bad?.slot === p ? o.socketBad : ''} ${on ? o.socketOn : ''}`}
                onClick={() => { if (sel) drop(sel, p); }}>
                {on ? <span className={o.socketJob} key="job">{PARTS[p].job}</span> : <span className={o.socketHint}>{sel ? 'Put it here' : 'Drop a job here'}</span>}
              </button>
            </div>
          );
        })}
      </div>
      <p className={o.nudge} role="status" aria-live="polite">{nudge}</p>
      {placed.length < parts.length && <div className={o.tray}>
        {jobs.map((p, i) => {
          const gone = placed.includes(p), held = drag?.id === p;
          return (
            <button key={p} type="button" data-key={i + 1} disabled={done || gone} aria-pressed={sel === p}
              className={`${o.chip} ${gone ? o.chipGone : ''} ${held ? o.chipDrag : ''} ${sel === p ? o.chipOn : ''} ${bad?.job === p ? o.chipBad : ''}`}
              style={held ? { transform: `translate(${drag.dx}px, ${drag.dy}px) rotate(-2deg) scale(1.05)` } : undefined}
              {...chipEvents(p)}>
              <i className={o.chipGrip} aria-hidden="true" />{PARTS[p].job}
            </button>
          );
        })}
      </div>}
    </>
  );
}
