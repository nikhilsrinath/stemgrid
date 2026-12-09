'use client';

/* The first lesson: three parts (battery, LED, wire), four exercises in two formats (pick the part, pick the meaning).
   Pick the part: Max gives a clue about what a part does and the names stay hidden. A wrong pick shows that part's
   name and why it isn't the one, and the learner gets one more try; a second miss shows the answer and comes back once
   at the end. Before the last question, Max pops up to cheer. */

import { useRef, useState } from 'react';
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
/** Max cheers once, after the second-to-last exercise (the last new part) */
const CHEER_AFTER = LESSON[LESSON.length - 2].id;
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
  const cheered = useRef(false);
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
    if (ex.kind === 'meaning') { answer(choice === ex.answer); return; }
    const right = ex.options[choice!] === ex.part;
    if (right) { answer(true, tried.length === 0); return; }
    if (tried.length === 0) { sfx.wrong(); setCombo(0); setTried([choice!]); setStatus('retry'); guide?.mood('thinking'); return; }
    answer(false);
  };
  const retry = () => { setChoice(null); setStatus('answering'); guide?.mood('curious'); };
  const next = () => {
    if (ex.id === CHEER_AFTER && status === 'right' && !cheered.current) { cheered.current = true; setCheer(true); return; }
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

  const correctLabel = ex.kind === 'pick' ? PARTS[ex.part].name : ex.options[ex.answer];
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
        <BottomBar left={<Button kind="outline" onClick={() => answer(false)}>Skip</Button>}>
          <Button primary kind="primary" disabled={choice == null} onClick={check}>Check</Button>
        </BottomBar>
      ) : (
        <BottomBar tone={status === 'right' ? 'right' : 'wrong'} left={
          <div className={o.verdict}>
            <span className={o.verdictIcon} aria-hidden="true">{status === 'right' ? '✓' : '✕'}</span>
            <div>
              <b>{status === 'right' ? PRAISE[praise % PRAISE.length] : 'Not quite!'}</b>
              {status === 'right' && ex.kind === 'pick' && <span>That’s the {PARTS[ex.part].name}: it {lower(PARTS[ex.part].job)}.</span>}
              {status === 'wrong' && <span>Correct answer: {correctLabel}{ex.kind === 'pick' ? `: it ${lower(PARTS[ex.part].job)}.` : ''}</span>}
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
      </div>
    </Frame>
  );
}
