'use client';
/* The lesson's three-question quiz, one question at a time like the app's Check phase: pick, Check, see why, Next.
   All three answered: the lesson-complete card, with the next lesson waiting in the app. */
import { useState } from 'react';
import type { GuideQuestion } from '@/content/guides';
import { sfx } from '@/onboard/sound';
import { Inline } from './Inline';

type Props = { questions: GuideQuestion[]; lessonLabel: string; next: { text: string; href: string } };

export default function Quiz({ questions, lessonLabel, next }: Props) {
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [right, setRight] = useState(0);
  const finished = at >= questions.length;
  const q = questions[Math.min(at, questions.length - 1)];
  const correct = q.options.findIndex((o) => o.correct);

  const check = () => {
    if (pick === null) return;
    setChecked(true);
    if (pick === correct) { setRight(right + 1); sfx.right(); } else sfx.wrong();
  };
  const go = () => { sfx.tap(); setAt(at + 1); setPick(null); setChecked(false); };

  if (finished)
    return (
      <div className="quiz">
        <div className="win">
          <div className="cover">Lesson <span className="hl">complete!</span></div>
          <div className="win-row">
            <div><b>{right}/{questions.length}</b><small>Right first time</small></div>
            <div><b>{lessonLabel}</b><small>Done</small></div>
          </div>
          <p style={{ maxWidth: 500, margin: '0 auto 18px', fontWeight: 600 }}><Inline text={next.text} /></p>
          <a className="btn" href={next.href}>Play the next lesson →</a>
          <p className="src" style={{ margin: '12px 0 0' }}>Free to start. Your XP and streak come with you.</p>
        </div>
      </div>
    );

  return (
    <div className="quiz">
      <div className="quiz-top">
        <b>{at + 1} of {questions.length}</b>
        <div className="qbar" aria-hidden="true"><i style={{ width: `${(at / questions.length) * 100}%` }} /></div>
      </div>
      <p className="ask">{q.question}</p>
      <div className="row" role="radiogroup" aria-label={q.question} style={{ display: 'grid', gap: 10 }}>
        {q.options.map((o, i) => {
          const state = checked ? (i === correct ? ' right' : i === pick ? ' wrong' : '') : i === pick ? ' on' : '';
          return (
            <button key={o.text} type="button" role="radio" aria-checked={pick === i} disabled={checked}
              className={`dock${state}`} onClick={() => { sfx.tap(); setPick(i); }}>
              <span className="ic">{String.fromCharCode(65 + i)}</span><span>{o.text}</span>
            </button>
          );
        })}
      </div>
      {checked && (
        <p className="note" aria-live="polite" style={{ marginTop: 12 }}>
          <b>{pick === correct ? 'Right! ' : 'Not quite. '}</b><Inline text={q.explain} />
        </p>
      )}
      <div className="quiz-foot">
        {checked
          ? <button className="btn" type="button" onClick={go}>{at + 1 === questions.length ? 'Finish' : 'Next'}</button>
          : <button className="btn" type="button" onClick={check} disabled={pick === null}>Check</button>}
      </div>
    </div>
  );
}
