'use client';

/* The lesson player for universe lessons (/learn/<id>, a lesson in src/learn/lessons). It runs the lesson's steps in
   order, in the universe's world (dark space, its colours): Max explains over a live scene, the learner plays with it,
   does a small task, and only then answers questions on what was shown. The top shows the four phases (Meet, Play, Do,
   Check). At the end, the lesson's ring lights up on the universe's planet, then the onboarding's rewards (Max flies in
   on the rainbow, the Maker level, the streak) and back to /learn. Saved through record_lesson(). */

import { useRouter } from 'next/navigation';
import { useEffect, useState, type CSSProperties } from 'react';
import { recordLesson, setStreakGoal } from '@/app/(app)/learn/actions';
import { finishLesson, fromRow, today, type Learner, type StreakGoal } from '@/lib/learner';
import { PRAISE } from '@/onboard/content';
import { MaxProvider, MaxSpot, Say, useMax } from '@/onboard/Max';
import { Complete, GoalPick, LevelUp, Streak } from '@/onboard/Rewards';
import { sfx } from '@/onboard/sound';
import { Button, SoundToggle, useKeys } from '@/onboard/ui';
import o from '@/onboard/onboard.module.css';
import { UNIVERSES, type Universe } from '../course';
import Planet, { DRAW, IGNITE } from '../Planet';
import { exercises, type LessonDef, type Phase, type Step } from '../lessons/types';
import { Pic, Scene } from './scenes';
import p from './play.module.css';

type Screen = 'steps' | 'ring' | 'complete' | 'levelup' | 'streak' | 'streakgoal';
const PHASES: { id: Phase; label: string }[] = [
  { id: 'meet', label: 'Meet' }, { id: 'play', label: 'Play' }, { id: 'do', label: 'Do' }, { id: 'check', label: 'Check' },
];

export default function Player({ lesson, member }: { lesson: LessonDef; member: Learner }) {
  const universe = UNIVERSES.find(u => u.n === lesson.universe)!;
  const [screen, setScreen] = useState<Screen>('steps');
  const [at, setAt] = useState(0);
  const vars = { '--tone': universe.theme.c, '--tone-dk': universe.theme.dk, '--tone-2': universe.theme.c2, '--tone-ink': universe.theme.ink } as CSSProperties;
  return (
    <div className={o.page} style={vars}>
      <MaxProvider party screen={`${screen}:${at}`}>
        <Run lesson={lesson} universe={universe} member={member} screen={screen} setScreen={setScreen} at={at} setAt={setAt} />
      </MaxProvider>
    </div>
  );
}

function Run({ lesson, universe, member, screen, setScreen, at, setAt }: {
  lesson: LessonDef; universe: Universe; member: Learner; screen: Screen; setScreen: (s: Screen) => void; at: number; setAt: (n: number) => void;
}) {
  const router = useRouter();
  const [learner, setLearner] = useState(member);
  const [firstTry, setFirstTry] = useState(0);
  const [result, setResult] = useState({ gained: 0, accuracy: 100, levelUp: false });
  const [leaving, setLeaving] = useState(false);
  const total = exercises(lesson);
  const home = () => router.replace('/learn');
  const go = (s: Screen) => { setScreen(s); window.scrollTo({ top: 0 }); };

  const finish = (ft: number) => {
    const r = finishLesson(learner, lesson.id, ft, total, lesson.parts);
    setLearner(r.learner); setResult({ gained: r.gained, accuracy: r.accuracy, levelUp: r.levelUp });
    recordLesson(lesson.id, ft, total, today()).then(res => { if (res.ok) setLearner(fromRow(res.row)); }).catch(() => {});
    go('ring');
  };

  let view: React.ReactNode = null;
  switch (screen) {
    case 'steps':
      view = <Steps key={at} lesson={lesson} at={at} onExit={() => setLeaving(true)}
        onNext={clean => {
          const ft = firstTry + (clean ? 1 : 0); setFirstTry(ft);
          if (at + 1 >= lesson.steps.length) finish(ft); else { setAt(at + 1); window.scrollTo({ top: 0 }); }
        }} />;
      break;
    case 'ring': {
      const lessons = universe.stops.filter(s => s.kind === 'lesson');
      const lit = lessons.filter(s => learner.lessons[s.id]).length;
      const fresh = lessons.findIndex(s => s.id === lesson.id);
      view = <Ring universe={universe} lit={lit} fresh={fresh} text={lesson.ring} onNext={() => go('complete')} />;
      break;
    }
    case 'complete':
      view = <Complete xp={result.gained} accuracy={result.accuracy} onNext={() => go(result.levelUp ? 'levelup' : 'streak')} />;
      break;
    case 'levelup':
      view = <LevelUp level={learner.level} onNext={() => go('streak')} />;
      break;
    case 'streak':
      view = <Streak learner={learner} onNext={() => (learner.streak.goal ? home() : go('streakgoal'))} />;
      break;
    case 'streakgoal':
      view = <GoalPick initial={learner.streak.goal} onPick={(g: StreakGoal) => {
        setLearner({ ...learner, streak: { ...learner.streak, goal: g } });
        setStreakGoal(g).catch(() => {}).finally(home);
      }} />;
      break;
  }

  return (
    <>
      <div key={screen} className={o.screen}>{view}</div>
      {leaving && (
        <div className={o.sheetBack} onClick={() => setLeaving(false)}>
          <div className={o.sheet} role="dialog" aria-modal="true" aria-labelledby="leave-h" onClick={e => e.stopPropagation()}>
            <h2 id="leave-h">Wait, don’t go!</h2>
            <p>You’re only a few minutes away from lighting {universe.world}’s next ring.</p>
            <Button primary kind="primary" onClick={() => setLeaving(false)}>Keep learning</Button>
            <Button kind="ghost" onClick={home}>Leave</Button>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------------------------------------------------------------- one step */
type Status = 'answering' | 'right' | 'wrong';

function Steps({ lesson, at, onNext, onExit }: { lesson: LessonDef; at: number; onNext: (clean: boolean) => void; onExit: () => void }) {
  const step = lesson.steps[at];
  const { guide } = useMax();
  const [done, setDone] = useState(false);          // the scene's task (teach / do)
  const [clean, setClean] = useState(true);
  const [choice, setChoice] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>('answering');
  useKeys();

  const needsTask = (step.kind === 'teach' && step.task) || step.kind === 'do';
  const pick = (i: number) => { sfx.pick(); setChoice(i); };
  const onTask = (c: boolean) => { setDone(true); setClean(c); if (step.kind === 'do') { sfx.right(); guide?.jump('celebrating'); } };
  const check = () => {
    if (step.kind !== 'check' || choice == null) return;
    const right = choice === step.answer;
    setStatus(right ? 'right' : 'wrong');
    if (right) { sfx.right(); guide?.jump('celebrating'); } else { sfx.wrong(); guide?.mood('sad'); }
  };
  const progress = (at + (done || status !== 'answering' ? 1 : 0)) / lesson.steps.length;
  const said = step.kind === 'check' ? { text: step.ask, mood: step.mood ?? 'thinking' as const }
    : done && step.kind === 'teach' && step.after ? { text: step.after, mood: step.afterMood }
    : done && step.kind === 'do' ? { text: step.after, mood: 'excited' as const }
    : { text: step.say, mood: step.mood };

  // Continue (teach, do) or Check / Continue (check)
  let bottom: React.ReactNode;
  if (step.kind === 'check') {
    bottom = status === 'answering'
      ? <Foot><Button primary className={p.gold} disabled={choice == null} onClick={check}>Check</Button></Foot>
      : (
        <Foot tone={status} left={
          <div className={p.verdict}>
            <span className={p.verdictIcon} aria-hidden="true">{status === 'right' ? '✓' : '✕'}</span>
            <div>
              <b>{status === 'right' ? PRAISE[at % PRAISE.length] : `Correct answer: ${step.options[step.answer]}`}</b>
              <span>{step.why}</span>
            </div>
          </div>
        }>
          <Button primary kind={status === 'right' ? 'green' : 'wrong'} onClick={() => onNext(status === 'right')}>Continue</Button>
        </Foot>
      );
  } else {
    bottom = (
      <Foot left={needsTask && !done ? <span className={p.waiting}>{step.kind === 'do' ? 'Find all three + ends' : 'Try it in the picture'}</span> : undefined}>
        <Button primary className={p.gold} disabled={needsTask && !done} onClick={() => onNext(step.kind === 'do' ? clean : false)}>Continue</Button>
      </Foot>
    );
  }

  return (
    <div className={p.world}>
      <div className={p.space} aria-hidden="true" />
      <header className={p.top}>
        <div className={p.topIn}>
          <button type="button" className={p.close} onClick={onExit} aria-label="Leave">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
          </button>
          <div className={p.bar} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
            <i style={{ width: `${Math.max(4, progress * 100)}%` }} />
          </div>
          <SoundToggle />
        </div>
        <Phases now={step.phase} />
      </header>

      <main className={p.main}>
        <div className={p.max}>
          <MaxSpot size={88} className={p.maxSpot} />
          {/* a check's question is also the page's heading */}
          {step.kind === 'check' && <h1 className={o.sr}>{step.ask}</h1>}
          <Say key={said.text} text={said.text} mood={status === 'answering' ? said.mood : undefined} className={p.say} />
        </div>

        {'scene' in step && step.scene && (
          <Scene key={`${at}`} id={step.scene} props={step.props} onTask={needsTask ? onTask : undefined}
            answer={step.kind === 'check' && step.tapScene ? { choice, status, right: step.answer, onChoose: pick } : undefined} />
        )}

        {step.kind === 'check' && !step.tapScene && <Options step={step} choice={choice} status={status} onPick={pick} />}
      </main>
      {bottom}
    </div>
  );
}

/** The footer: in the page's flow (not fixed), in the same column as the step, so nothing ever sits under it. */
function Foot({ left, children, tone }: { left?: React.ReactNode; children: React.ReactNode; tone?: 'right' | 'wrong' }) {
  return (
    <footer className={`${p.foot} ${tone === 'right' ? p.footRight : tone === 'wrong' ? p.footWrong : ''}`}>
      <div className={p.footIn}>
        <div className={p.footLeft}>{left}</div>
        {children}
      </div>
    </footer>
  );
}

function Phases({ now }: { now: Phase }) {
  const k = PHASES.findIndex(x => x.id === now);
  return (
    <ol className={p.phases} aria-label="Lesson phases">
      {PHASES.map((x, i) => (
        <li key={x.id} className={i < k ? p.phaseDone : i === k ? p.phaseNow : ''} aria-current={i === k ? 'step' : undefined}>
          <span>{i < k ? '✓' : i + 1}</span>{x.label}
        </li>
      ))}
    </ol>
  );
}

function Options({ step, choice, status, onPick }: { step: Extract<Step, { kind: 'check' }>; choice: number | null; status: Status; onPick: (i: number) => void }) {
  const pics = step.pics;
  if (pics) return (
    <div className={p.pics} style={{ ['--n' as string]: step.options.length }}>
      {step.options.map((t, i) => {
        const shown = status !== 'answering';
        const cls = shown && i === step.answer ? p.optRight : shown && i === choice ? p.optWrong : choice === i ? p.optOn : shown ? p.picOff : '';
        return (
          <button key={t} type="button" data-key={i + 1} disabled={shown} aria-pressed={choice === i}
            className={`${p.opt} ${p.picOpt} ${cls}`} style={{ animationDelay: `${0.15 + i * 0.08}s` }} onClick={() => onPick(i)}>
            <Pic id={pics[i]} />
            <span className={p.picText}><kbd>{i + 1}</kbd>{t}</span>
          </button>
        );
      })}
    </div>
  );
  return (
    <div className={p.options}>
      {step.options.map((t, i) => {
        const shown = status !== 'answering';
        const cls = shown && i === step.answer ? p.optRight : shown && i === choice ? p.optWrong : choice === i ? p.optOn : '';
        return (
          <button key={t} type="button" data-key={i + 1} disabled={shown} aria-pressed={choice === i}
            className={`${p.opt} ${cls}`} style={{ animationDelay: `${0.1 + i * 0.07}s` }} onClick={() => onPick(i)}>
            <kbd>{i + 1}</kbd><span>{t}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------- the ring lights up */
function Ring({ universe, lit, fresh, text, onNext }: { universe: Universe; lit: number; fresh: number; text: string; onNext: () => void }) {
  useKeys();
  const reduced = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [count, setCount] = useState(reduced ? lit : lit - 1);
  /* the show: the planet warps in, the comet draws the ring (DRAW), it ignites (IGNITE), the count ticks up, Max talks */
  useEffect(() => {
    if (reduced) return;
    const at = (s: number, f: () => void) => setTimeout(f, s * 1000);
    const ts = [
      at(.05, () => sfx.whoosh()), at(DRAW, () => sfx.zap()), at(DRAW + .6, () => sfx.twinkle()),
      at(IGNITE, () => { sfx.pop(); sfx.level(); setCount(lit); }),
    ];
    return () => ts.forEach(clearTimeout);
  }, [lit, reduced]);
  const size = typeof window === 'undefined' ? 300 : Math.max(180, Math.min(340, window.innerWidth - 40, window.innerHeight - 420));
  return (
    <div className={p.world}>
      <div className={p.space} aria-hidden="true" />
      <div className={p.shooting} aria-hidden="true"><i /><i /><i /></div>
      <main className={`${p.main} ${p.ringMain}`} style={{ ['--ignite' as string]: `${IGNITE}s` }}>
        <span className={p.ringKicker}>Universe {universe.n} · {universe.world}</span>
        <div className={p.ringStage}>
          <span className={p.rays} aria-hidden="true" />
          <span className={p.ringBloom} aria-hidden="true" />
          <Planet theme={universe.theme} size={size} lit={lit} fresh={fresh} alive className={p.ringPlanet} />
        </div>
        <div className={p.ringTally}>
          <b className={p.ringCount}><span key={count} className={count === lit ? p.ringNum : undefined}>{count}</span> of 4 rings lit</b>
          <span className={p.pips} aria-hidden="true">
            {[0, 1, 2, 3].map(i => <i key={i} className={`${i < count ? p.pipOn : ''} ${i === fresh && count === lit ? p.pipNew : ''}`} />)}
          </span>
        </div>
        <div className={p.ringMax}>
          <MaxSpot size={88} className={p.maxSpot} />
          <Say text={text} mood="celebrating" delay={reduced ? 0 : (IGNITE + .5) * 1000} className={`${p.say} ${p.ringSay}`} />
        </div>
      </main>
      <Foot><Button primary className={p.gold} onClick={onNext}>Continue</Button></Foot>
    </div>
  );
}
