'use client';
/* A live activity in a lesson: one of the app's own lesson scenes (src/learn/play/scenes.tsx), the same ones the
   lesson player teaches with. A told scene steps through its beats with Next while Max says each line; a task scene
   is played, with the hand showing what to tap, and ticks itself done. The words for crawlers and readers without
   JavaScript are rendered by the server around this (GuideBlocks). */
import { useRef, useState, type CSSProperties } from 'react';
import type { SceneId, SceneProps } from '@stemgrid/course';
import type { Tone } from '@/content/guides';
import { Scene } from '@/learn/play/scenes';
import { TapHint } from '@/learn/play/hint';
import { sfx } from '@/onboard/sound';
import { MaxHead } from '@/ui/MaxLogo';
import p from '@/learn/play/play.module.css';
import a from './activity.module.css';
import { Inline } from './Inline';

type Props = { kind: string; title: string; preset: SceneId; config?: SceneProps; beats?: string[]; tone: Tone };

export default function Activity({ kind, title, preset, config, beats, tone }: Props) {
  const [beat, setBeat] = useState(0);
  const [done, setDone] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const told = !!beats?.length;
  const last = told && beat >= beats!.length - 1;
  const vars = { '--tone': tone.c, '--tone-dk': tone.dk, '--tone-2': tone.c2, '--tone-ink': tone.ink } as CSSProperties;

  const next = () => {
    sfx.tap();
    if (last) { setBeat(0); return; }
    setBeat(beat + 1);
    if (beat + 1 >= beats!.length - 1) setDone(true);
  };

  return (
    <div className="lab">
      <div className="lab-head">
        <span className="kind">{kind}</span>
        <span className={`reward${done ? ' got' : ''}`}>{done ? 'Done ✓' : told ? `${beats!.length} steps` : 'Your turn'}</span>
      </div>
      <p className="lab-title">{title}</p>
      {told && (
        <div className="say" aria-live="polite">
          <MaxHead />
          <span><Inline text={beats![beat]} /></span>
        </div>
      )}
      <div ref={box} className={a.stage} style={vars}>
        <div className={p.scene}>
          <Scene id={preset} props={config} told={told ? beat : undefined}
            onTask={told ? undefined : () => { setDone(true); sfx.right(); }} />
        </div>
      </div>
      {!told && <TapHint root={box} active={!done} />}
      {told && (
        <div className="next">
          <div className="beats" aria-hidden="true">
            {beats!.map((_, i) => <i key={i} className={i === beat ? 'on' : i < beat ? 'past' : ''} />)}
          </div>
          <button className="btn" type="button" onClick={next}>{last ? 'Watch again' : 'Next'}</button>
        </div>
      )}
    </div>
  );
}
