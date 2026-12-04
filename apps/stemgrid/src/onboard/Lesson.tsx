'use client';

/* The first lesson: four parts, five exercises in three formats (pick the picture, match the pairs, pick the
   meaning). The first question is almost impossible to get wrong: the names are under the pictures. A miss comes
   back once at the end. Halfway, Max pops up to cheer. */

import { useMemo, useState } from 'react';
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

type Status = 'answering' | 'right' | 'wrong';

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
  const next = () => {
    if (ex.kind === 'match' && status === 'right' && !cheer) { setCheer(true); return; }
    setCheer(false); setChoice(null); setStatus('answering');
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
      bottom={status === 'answering' ? (
        <BottomBar left={ex.kind !== 'match' ? <Button kind="outline" onClick={() => answer(false)}>Skip</Button> : undefined}>
          {ex.kind !== 'match' && (
            <Button primary kind="primary" disabled={choice == null} onClick={() => answer(ex.kind === 'pick' ? ex.options[choice!] === ex.part : choice === ex.answer)}>Check</Button>
          )}
        </BottomBar>
      ) : (
        <BottomBar tone={status} left={
          <div className={o.verdict}>
            <span className={o.verdictIcon} aria-hidden="true">{status === 'right' ? '✓' : '✕'}</span>
            <div>
              <b>{status === 'right' ? PRAISE[praise % PRAISE.length] : 'Not quite!'}</b>
              {status === 'wrong' && correctLabel && <span>Correct answer: {correctLabel}</span>}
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
            {ex.isNew && !missed.has(ex.id) && <span className={o.newTag}><i aria-hidden="true">✦</i> New part</span>}
            <h1 className={o.ask}>{ex.ask}</h1>
            <div className={o.cards}>
              {ex.options.map((p, i) => (
                <button key={p} type="button" data-key={i + 1} disabled={status !== 'answering'}
                  className={`${o.card} ${choice === i ? o.cardOn : ''} ${status !== 'answering' && p === ex.part ? o.cardRight : ''} ${status === 'wrong' && choice === i ? o.cardWrong : ''}`}
                  onClick={() => { sfx.pick(); setChoice(i); speak(PARTS[p].name); }}>
                  <PartPic part={p} pics={pics} />
                  <span className={o.cardFoot}><b>{PARTS[p].name}</b><kbd className={o.key}>{i + 1}</kbd></span>
                </button>
              ))}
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
                  <button key={t} type="button" data-key={i + 1} disabled={status !== 'answering'}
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

/* Tap a part, then its job. A right pair goes green and fades; a wrong one shakes. */
function Match({ parts, ask, pics, onDone, done }: { parts: PartName[]; ask: string; pics: Pictures; onDone: (clean: boolean) => void; done: boolean }) {
  const jobs = useMemo(() => {
    const j = [...parts]; for (let i = j.length - 1; i > 0; i--) { const k = (i * 7 + 3) % (i + 1); [j[i], j[k]] = [j[k], j[i]]; }
    if (j.every((p, i) => p === parts[i])) j.push(j.shift()!);
    return j;
  }, [parts]);
  const [sel, setSel] = useState<{ side: 'part' | 'job'; id: PartName } | null>(null);
  const [matched, setMatched] = useState<PartName[]>([]);
  const [bad, setBad] = useState<string[]>([]);
  const [slips, setSlips] = useState(0);

  const tap = (side: 'part' | 'job', id: PartName) => {
    if (done || matched.includes(id)) return;
    if (!sel || sel.side === side) { sfx.pick(); setSel({ side, id }); if (side === 'part') speak(PARTS[id].name); return; }
    if (sel.id === id) {
      sfx.match(); const m = [...matched, id]; setMatched(m); setSel(null);
      if (m.length === parts.length) setTimeout(() => onDone(slips === 0), 350);
    } else {
      sfx.wrong(); setSlips(s => s + 1); const pair = [`${sel.side}:${sel.id}`, `${side}:${id}`]; setBad(pair); setSel(null);
      setTimeout(() => setBad([]), 500);
    }
  };
  const cls = (side: 'part' | 'job', id: PartName) =>
    `${o.pair} ${matched.includes(id) ? o.pairDone : ''} ${sel?.side === side && sel.id === id ? o.cardOn : ''} ${bad.includes(`${side}:${id}`) ? o.pairBad : ''}`;

  return (
    <>
      <h1 className={o.ask}>{ask}</h1>
      <div className={o.pairs}>
        <div className={o.pairCol}>
          {parts.map((p, i) => (
            <button key={p} type="button" data-key={i + 1} className={cls('part', p)} disabled={matched.includes(p)} onClick={() => tap('part', p)}>
              <kbd className={o.key}>{i + 1}</kbd><PartPic part={p} pics={pics} size="sm" /><b>{PARTS[p].name}</b>
            </button>
          ))}
        </div>
        <div className={o.pairCol}>
          {jobs.map((p, i) => (
            <button key={p} type="button" data-key={parts.length + i + 1} className={cls('job', p)} disabled={matched.includes(p)} onClick={() => tap('job', p)}>
              <kbd className={o.key}>{parts.length + i + 1}</kbd><span>{PARTS[p].job}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
