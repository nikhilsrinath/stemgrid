'use client';

/* Question types beyond tapping one option (Player's Options): fill the gap in a sentence, and put things in order.
   Both keep the onboarding's keyboard rules: every choice is a [data-key] button with aria-pressed. */

import { sfx } from '@/onboard/sound';
import type { PicId, Step } from '../lessons/types';
import { Pic } from './scenes';
import p from './play.module.css';

type Status = 'answering' | 'right' | 'wrong';

/** A sentence with a gap (___), beside a picture; the picked word flies into the gap. */
export function Blank({ sentence, art, options, choice, status, answer, onPick }: {
  sentence: string; art?: PicId; options: string[]; choice: number | null; status: Status; answer: number; onPick: (i: number) => void;
}) {
  const [before, after = ''] = sentence.split('___');
  const shown = status !== 'answering', word = choice == null ? null : options[choice];
  const gap = shown ? (choice === answer ? p.gapRight : p.gapWrong) : word ? p.gapOn : '';
  return (
    <>
      <div className={p.blankCard}>
        {art && <div className={p.blankArt}><Pic id={art} /></div>}
        <p className={p.sentence}>
          {before}
          <span className={`${p.gap} ${gap}`}>
            {word ? <span key={word} className={p.gapWord}>{word}</span> : <span className={p.caret} aria-label="blank" />}
          </span>
          {after}
        </p>
      </div>
      <div className={p.chips}>
        {options.map((t, i) => (
          <button key={t} type="button" data-key={i + 1} disabled={shown} aria-pressed={choice === i}
            className={`${p.chip} ${choice === i ? p.chipUsed : ''} ${shown && i === answer ? p.chipRight : ''}`}
            style={{ animationDelay: `${0.12 + i * 0.07}s` }} onClick={() => onPick(i)}>
            <kbd>{i + 1}</kbd>{t}
          </button>
        ))}
      </div>
    </>
  );
}

/** Numbered slots above a scale (weakest to strongest), and the things to sort below. Tapping one puts it in the next
    slot; tapping a placed one takes it (and any after it) back out. */
export function Order({ step, seq, status, onSeq }: {
  step: Extract<Step, { kind: 'order' }>; seq: number[]; status: Status; onSeq: (s: number[]) => void;
}) {
  const shown = status !== 'answering';
  const tap = (i: number) => {
    if (shown) return;
    const k = seq.indexOf(i);
    if (k >= 0) { sfx.unclick(); onSeq(seq.slice(0, k)); } else { sfx.pick(); onSeq([...seq, i]); }
  };
  return (
    <div className={p.order}>
      <div className={p.slots}>
        {step.items.map((_, k) => {
          const it = seq[k], ok = shown && it != null ? it === k : null;
          return (
            <div key={k} className={`${p.slot} ${it != null ? p.slotFull : ''} ${ok === true ? p.slotRight : ok === false ? p.slotWrong : ''}`}>
              <span className={p.slotN}>{k + 1}</span>
              {it != null && (
                <span key={it} className={p.slotItem}>
                  {step.items[it].pic && <Pic id={step.items[it].pic!} />}
                  <b>{step.items[it].label}</b>
                </span>
              )}
            </div>
          );
        })}
      </div>
      <div className={p.scale} aria-hidden="true"><span>{step.low}</span><i /><span>{step.high}</span></div>
      <div className={p.pool} style={{ ['--n' as string]: step.show.length }}>
        {step.show.map((i, j) => {
          const k = seq.indexOf(i), item = step.items[i];
          return (
            <button key={i} type="button" data-key={j + 1} disabled={shown} aria-pressed={k >= 0}
              aria-label={k >= 0 ? `${item.label}, number ${k + 1}` : item.label}
              className={`${p.opt} ${p.picOpt} ${k >= 0 ? p.poolUsed : ''}`} style={{ animationDelay: `${0.15 + j * 0.08}s` }} onClick={() => tap(i)}>
              {item.pic && <Pic id={item.pic} />}
              <span className={p.picText}>{k >= 0 ? <kbd className={p.placed}>{k + 1}</kbd> : <kbd>{j + 1}</kbd>}{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Cards to sort into two bins, one at a time: the next card waits on top of the deck, and a tap on a bin sorts it.
    Tapping a sorted card sends it (and every card sorted after it) back to the deck. `seq` is the bin picked for each
    card so far, in the order of the step's items. */
export function Sort({ step, seq, status, onSeq }: {
  step: Extract<Step, { kind: 'sort' }>; seq: number[]; status: Status; onSeq: (s: number[]) => void;
}) {
  const shown = status !== 'answering', total = step.items.length, next = seq.length < total ? step.items[seq.length] : null;
  const put = (b: number) => { if (shown || !next) return; sfx.pick(); onSeq([...seq, b]); };
  const back = (i: number) => { if (shown) return; sfx.unclick(); onSeq(seq.slice(0, i)); };
  return (
    <div className={p.sort}>
      <div className={p.deck} aria-live="polite">
        {seq.length < total - 1 && <span className={p.deckUnder} aria-hidden="true" />}
        {next
          ? <div key={seq.length} className={p.card}><small>{seq.length + 1} of {total}</small><span>{next.label}</span></div>
          : <div className={`${p.card} ${p.cardDone}`}><span>All sorted!</span></div>}
      </div>
      <div className={p.bins}>
        {step.bins.map((name, b) => (
          <div key={b} className={`${p.bin} ${b ? p.binNo : p.binYes}`}>
            <button type="button" data-key={b + 1} className={p.binHead} disabled={shown || !next} onClick={() => put(b)}
              aria-label={next ? `${name}: ${next.label}` : name}>
              <kbd>{b + 1}</kbd><span className={p.binIcon} aria-hidden="true">{b ? '✕' : '✓'}</span>{name}
            </button>
            <ul className={p.binList}>
              {seq.map((x, i) => x !== b ? null : (
                <li key={i}>
                  <button type="button" disabled={shown} onClick={() => back(i)} aria-label={`${step.items[i].label}: send it back`}
                    className={`${p.binCard} ${shown ? (step.items[i].bin === b ? p.binRight : p.binWrong) : ''}`}>{step.items[i].label}</button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
