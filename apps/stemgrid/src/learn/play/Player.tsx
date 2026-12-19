'use client';

/* The lesson player for universe lessons (/learn/<id>, a lesson in src/learn/lessons). It runs the lesson's steps in
   order, in the universe's world (dark space, its colours): Max explains over a live scene, the learner plays with it,
   does a small task, and only then answers questions on what was shown. The top shows the four phases (Meet, Play, Do,
   Check). At the end, Max sums up what was learned (Recap, from the lesson's recap), then the lesson's ring lights up on the universe's planet, then the onboarding's rewards (Max flies in
   on the rainbow, the Maker level, the streak) and back to /learn. After the universe's ending project there's no ring:
   the universe is complete, and Max leaves it in a 3D show (Finale) before the rewards. Saved through record_lesson(). */

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { openAttempt, quitAttempt, recordLesson, setStreakGoal, stepDone } from '@/app/(app)/learn/actions';
import { track } from '@/lib/track';
import { chooseGoal, finishLesson, fromRow, goalChoices, timeZone, type Learner, type StreakGoal, type StreakNews } from '@/lib/learner';
import { PRAISE } from '@/onboard/content';
import { MaxProvider, MaxSpot, Say, useMax } from '@/onboard/Max';
import { Complete, GoalPick, LevelUp, Streak } from '@/onboard/Rewards';
import { sfx } from '@/onboard/sound';
import { Button, SoundToggle, useKeys } from '@/onboard/ui';
import { loadOnboard, type Depart, type DepartEvent } from '@/onboard/stage';
import o from '@/onboard/onboard.module.css';
import type { AtlasEntry, Lesson, Universe } from '../course';
import Planet, { DRAW, IGNITE } from '../Planet';
import { exercises, type Phase, type Step } from '@stemgrid/course';
import { Blank, Order, Sort } from './answers';
import { TapHint } from './hint';
import { Pic, Scene } from './scenes';
import p from './play.module.css';

type Screen = 'steps' | 'recap' | 'ring' | 'universe' | 'complete' | 'levelup' | 'streak' | 'streakgoal';
const PHASES: { id: Phase; label: string }[] = [
  { id: 'meet', label: 'Meet' }, { id: 'play', label: 'Play' }, { id: 'do', label: 'Do' }, { id: 'check', label: 'Check' },
  { id: 'next', label: 'Next up' },
];
/** The rings on a universe's planet: one per lesson (four in most universes, six in Basics of Electronics). */
const ringsOf = (u: Universe) => u.stops.filter(s => s.kind === 'lesson').length || 4;

/* Every lesson is light, in every universe (owner's request, 15 Dec 2026: the same lesson look everywhere): the day
   sky and white cards, in the universe's own colours. Night universes stay night on /learn and in their 3D shows. */

/** `universe` is the lesson's universe and `next` the one after it (for the project's send-off). `start` opens the
    lesson at that step (the previews' ?at=). With `preview` (the console's preview, /preview/lesson) nothing is saved
    and leaving calls `preview.onLeave` instead of going to /learn. */
export default function Player({ lesson, universe, next, member, start = 0, preview }: {
  lesson: Lesson; universe: Universe; next: AtlasEntry | null; member: Learner; start?: number; preview?: { onLeave: () => void };
}) {
  const [screen, setScreen] = useState<Screen>('steps');
  const [at, setAt] = useState(Math.min(Math.max(0, start), lesson.steps.length - 1));
  const vars = { '--tone': universe.theme.c, '--tone-dk': universe.theme.dk, '--tone-2': universe.theme.c2, '--tone-ink': universe.theme.ink } as CSSProperties;
  return (
    <div className={`${o.page} ${p.day}`} style={vars}>
      <MaxProvider party screen={`${screen}:${at}`} character={member.buddy}>
        <Run lesson={lesson} universe={universe} next={next} preview={preview} member={member} screen={screen} setScreen={setScreen} at={at} setAt={setAt} />
      </MaxProvider>
    </div>
  );
}

function Run({ lesson, universe, next, preview, member, screen, setScreen, at, setAt }: {
  lesson: Lesson; universe: Universe; next: AtlasEntry | null; preview?: { onLeave: () => void }; member: Learner; screen: Screen; setScreen: (s: Screen) => void; at: number; setAt: (n: number) => void;
}) {
  const router = useRouter();
  const [learner, setLearner] = useState(member);
  const [firstTry, setFirstTry] = useState(0);
  const [result, setResult] = useState({ gained: 0, accuracy: 100, levelUp: false, sparks: 0 });
  const [news, setNews] = useState<StreakNews | null>(null);
  const [leaving, setLeaving] = useState(false);
  const total = exercises(lesson.steps);
  const home = () => (preview ? preview.onLeave() : router.replace('/learn'));

  /* The attempt (lesson_attempts): opened here, or carried on from Start; each step is noted; Leave ends it. A new
     lesson's heart pays for one attempt, so after Leave starting again costs another (the dialog says so). Someone
     who arrives with no heart left for it goes back to /learn, which offers one. Nothing in a preview. */
  const attempt = useRef<Promise<number | null>>(Promise.resolve(null));
  const [paid, setPaid] = useState(false);
  const ended = useRef(false);
  const noted = useRef<Promise<void>>(Promise.resolve());   // the last step's note: the finish waits for it
  useEffect(() => {
    if (preview) return;
    attempt.current = openAttempt(lesson.id, lesson.steps.length, timeZone()).then(r => {
      if (r.ok) { setPaid(r.paid); return r.attempt; }
      if (r.reason === 'hearts') router.replace('/learn?hearts=0');
      return null;
    }).catch(() => null);
    track('lesson_start', { lesson_id: lesson.id, replay: !!member.lessons[lesson.id] });
  }, [lesson.id]);   // eslint-disable-line react-hooks/exhaustive-deps
  const leave = async () => {
    if (!preview && !ended.current) {
      ended.current = true;
      track('lesson_quit', { lesson_id: lesson.id, step: at });
      // wait for it (briefly), so /learn shows the heart as spent
      await Promise.race([attempt.current.then(id => (id ? quitAttempt(id) : undefined)).catch(() => {}), new Promise(r => setTimeout(r, 1500))]);
    }
    home();
  };
  const go = (s: Screen) => { setScreen(s); window.scrollTo({ top: 0 }); };

  const finish = (ft: number) => {
    const r = finishLesson(learner, lesson.id, ft, total, lesson.parts);
    setLearner(r.learner); setNews(r.news); setResult({ gained: r.gained, accuracy: r.accuracy, levelUp: r.levelUp, sparks: r.sparks.total });
    ended.current = true;
    if (!preview) {
      track('lesson_complete', { lesson_id: lesson.id, accuracy: r.accuracy });
      noted.current.then(() => recordLesson(lesson.id, ft, total, timeZone())).then(res => { if (res.ok) setLearner(fromRow(res.row)); }).catch(() => {});
    }
    go(lesson.recap?.length ? 'recap' : lesson.kind === 'project' ? 'universe' : 'ring');
  };

  let view: React.ReactNode = null;
  switch (screen) {
    case 'steps':
      view = <Steps key={at} lesson={lesson} at={at} onExit={() => setLeaving(true)}
        onNext={clean => {
          const kind = lesson.steps[at].kind, step = at;
          noted.current = attempt.current.then(id => (id ? stepDone(id, step, kind === 'teach' ? null : clean) : undefined)).catch(() => {});
          const ft = firstTry + (clean ? 1 : 0); setFirstTry(ft);
          if (at + 1 >= lesson.steps.length) finish(ft); else { setAt(at + 1); window.scrollTo({ top: 0 }); }
        }} />;
      break;
    case 'recap':
      view = <Recap lesson={lesson} onNext={() => go(lesson.kind === 'project' ? 'universe' : 'ring')} />;
      break;
    case 'ring': {
      const lessons = universe.stops.filter(s => s.kind === 'lesson');
      const lit = lessons.filter(s => learner.lessons[s.id]).length;
      const fresh = lessons.findIndex(s => s.id === lesson.id);
      view = <Ring universe={universe} rings={ringsOf(universe)} lit={lit} fresh={fresh} text={lesson.ring} onNext={() => go('complete')} />;
      break;
    }
    case 'universe':
      view = <Finale universe={universe} next={next} text={lesson.ring} onNext={() => go('complete')} />;
      break;
    case 'complete':
      view = <Complete xp={result.gained} accuracy={result.accuracy} sparks={result.sparks} onNext={() => go(result.levelUp ? 'levelup' : 'streak')} />;
      break;
    case 'levelup':
      view = <LevelUp level={learner.level} onNext={() => go('streak')} />;
      break;
    case 'streak':
      view = <Streak learner={learner} news={news} onNext={() => (learner.streak.goal ? home() : go('streakgoal'))} />;
      break;
    case 'streakgoal':
      view = <GoalPick initial={learner.streak.goal} choices={goalChoices(learner)} reached={news?.reached ?? null} onPick={(g: StreakGoal) => {
        setLearner(chooseGoal(learner, g));
        if (preview) home(); else setStreakGoal(g).catch(() => {}).finally(home);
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
            {paid && <p>Leave now and the heart for this lesson is used up: starting again costs another.</p>}
            <Button primary kind="primary" onClick={() => setLeaving(false)}>Keep learning</Button>
            <Button kind="ghost" onClick={leave}>Leave</Button>
          </div>
        </div>
      )}
    </>
  );
}

/** Max's size on a wide screen, where he stands big in the left column; play.module.css shrinks him on narrower ones. */
const MAX_SIZE = 260;

/* ---------------------------------------------------------------- one step */
type Status = 'answering' | 'right' | 'wrong';

function Steps({ lesson, at, onNext, onExit }: { lesson: Lesson; at: number; onNext: (clean: boolean) => void; onExit: () => void }) {
  const step = lesson.steps[at];
  const { guide } = useMax();
  const [done, setDone] = useState(false);          // the scene's task (teach / do)
  const [clean, setClean] = useState(true);
  const [choice, setChoice] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>('answering');
  const [seq, setSeq] = useState<number[]>([]);      // an order question's answer so far
  const beats = step.kind === 'teach' ? step.beats ?? [] : [];
  const [beat, setBeat] = useState(0);               // a told scene: how many of its beats have played
  const [spoke, setSpoke] = useState(beats.length === 0); // a told scene's Continue waits until Max has said the line
  const sceneBox = useRef<HTMLDivElement>(null);
  const coach = useRef<HTMLDivElement>(null);
  useKeys();
  useEffect(() => {
    if (!beats.length) return;
    setSpoke(false);
    const t = setTimeout(() => setSpoke(true), 6000);  // never stuck, whatever the voice does
    return () => clearTimeout(t);
  }, [beat, beats.length]);

  const telling = beat < beats.length;
  const needsTask = ((step.kind === 'teach' && step.task) || step.kind === 'do') && !telling;
  const asks = step.kind === 'check' || step.kind === 'order' || step.kind === 'sort';
  const ready = step.kind === 'check' ? choice != null : step.kind === 'order' || step.kind === 'sort' ? seq.length === step.items.length : false;
  const pick = (i: number) => { sfx.pick(); setChoice(i); };
  const onTask = (c: boolean) => { setDone(true); setClean(c); if (step.kind === 'do') { sfx.right(); guide?.jump('celebrating'); } };
  const check = () => {
    if (!ready) return;
    const right = step.kind === 'check' ? choice === step.answer
      : step.kind === 'sort' ? seq.every((b, i) => b === step.items[i].bin) : seq.every((x, i) => x === i);
    setStatus(right ? 'right' : 'wrong');
    if (right) { sfx.right(); guide?.jump('celebrating'); } else { sfx.wrong(); guide?.mood('sad'); }
  };
  const progress = (at + (done || status !== 'answering' ? 1 : beats.length ? beat / (beats.length + 1) : 0)) / lesson.steps.length;
  const said = asks ? { text: step.ask, mood: step.mood ?? 'thinking' as const }
    : beat > 0 ? { text: beats[beat - 1].say, mood: beats[beat - 1].mood }
    : done && step.kind === 'teach' && step.after ? { text: step.after, mood: step.afterMood }
    : done && step.kind === 'do' ? { text: step.after, mood: 'excited' as const }
    : { text: step.say, mood: step.mood };

  /* after Check, Max himself gives the verdict: the praise or the right answer, then why (a tag by the button says
     right or wrong at a glance) */
  const verdict = status === 'answering' || !asks ? null
    : status === 'right' ? step.why
    : `${step.kind === 'order' ? `The right order is ${step.items.map(x => x.label).join(', then ')}`
      : step.kind === 'sort' ? `${missed(step, seq)} went in the wrong bin`
      : `The answer is ${step.options[step.answer]}`}${/[.!?]$/.test(step.kind === 'check' ? step.options[step.answer] : '') ? '' : '.'} ${step.why}`;
  const line = verdict != null ? { text: verdict, mood: undefined } : said;

  /* Max is as big as his corner allows: its height less his words (measured, not left to CSS, which browsers size
     differently), 96 to 300px, never wider than the corner. --fit is read by play.module.css, also for the bubble's tail. */
  useEffect(() => {
    const el = coach.current, talk = el?.querySelector<HTMLElement>('[role=status]');
    if (!el) return;
    const fit = () => {
      const gap = parseFloat(getComputedStyle(el).rowGap) || 0;
      const room = el.clientHeight - (talk?.offsetHeight ?? 0) - gap;
      el.style.setProperty('--fit', `${Math.floor(Math.max(96, Math.min(300, room, el.clientWidth)))}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el); if (talk) ro.observe(talk);
    return () => ro.disconnect();
  }, [line.text]);

  // Continue (teach, do) or Check, then Continue (questions)
  const action = asks
    ? status === 'answering'
      ? <Button primary className={p.gold} disabled={!ready} onClick={check}>Check</Button>
      : <Button primary kind={status === 'right' ? 'green' : 'wrong'} onClick={() => onNext(status === 'right')}>Continue</Button>
    : <Button primary className={p.gold} disabled={(needsTask && !done) || !spoke}
        onClick={() => (telling ? (sfx.tap(), setBeat(beat + 1)) : onNext(step.kind === 'do' ? clean : false))}>Continue</Button>;
  const note = status !== 'answering'
    ? <span className={`${p.mark} ${status === 'right' ? p.markRight : p.markWrong}`}>
        <i aria-hidden="true">{status === 'right' ? '✓' : '✕'}</i>{status === 'right' ? PRAISE[at % PRAISE.length] : 'Not quite'}
      </span>
    : needsTask && !done ? <span className={p.waiting}>{step.hint ?? 'Try it in the picture'}</span> : null;

  /* The layout (owner's redesign, 15 Dec 2026), the same in every universe: Max stands big in the bottom-left corner
     and talks from a bubble right above him (beside him on a phone); the scene and answers take the rest; the button
     sits under them. The eye goes Max's words, then the picture, then the button. */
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
        <Phases now={step.phase} steps={lesson.steps} />
      </header>

      <main className={p.lesson}>
        <div className={p.coach}><div ref={coach} className={p.coachIn}>
          {/* a check's question is also the page's heading */}
          {asks && <h1 className={o.sr}>{step.ask}</h1>}
          <Say key={line.text} text={line.text} mood={status === 'answering' ? line.mood : undefined} tail="none" instant
            className={`${p.talk} ${status === 'right' ? p.talkRight : status === 'wrong' ? p.talkWrong : ''}`}
            onDone={beats.length ? () => setTimeout(() => setSpoke(true), 500) : undefined} />
          <MaxSpot size={MAX_SIZE} className={p.coachMax} />
        </div></div>

        <div className={p.pane}>
          {'scene' in step && step.scene && (
            <div ref={sceneBox} style={{ display: 'contents' }}>
              <Scene key={`${at}`} id={step.scene} props={step.props} told={beats.length ? beat : undefined} onTask={needsTask ? onTask : undefined}
                answer={step.kind === 'check' && step.tapScene ? { choice, status, right: step.answer, onChoose: pick } : undefined} />
            </div>
          )}
          {/* a task shows a hand on what to tap next (never on a question: that would give the answer away) */}
          <TapHint root={sceneBox} active={!!needsTask && !done} />

          {step.kind === 'check' && step.blank && (
            <Blank sentence={step.blank} art={step.art} options={step.options} choice={choice} status={status} answer={step.answer} onPick={pick} />
          )}
          {step.kind === 'check' && !step.tapScene && !step.blank && <Options step={step} choice={choice} status={status} onPick={pick} />}
          {step.kind === 'order' && <Order step={step} seq={seq} status={status} onSeq={setSeq} />}
          {step.kind === 'sort' && <Sort step={step} seq={seq} status={status} onSeq={setSeq} />}
        </div>

        <div className={p.act}>
          <div className={p.actNote}>{note}</div>
          {action}
        </div>
      </main>
    </div>
  );
}

const missed = (step: Extract<Step, { kind: 'sort' }>, seq: number[]) => {
  const n = seq.filter((b, i) => b !== step.items[i].bin).length;
  return n === 1 ? '1 card' : `${n} cards`;
};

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

/** The lesson's phases along the top: only the ones it uses (a project has no Play; Basics of Electronics' lessons
    end with Next up, the post-credit). */
function Phases({ now, steps }: { now: Phase; steps: readonly Step[] }) {
  const used = PHASES.filter(x => steps.some(s => s.phase === x.id));
  const k = used.findIndex(x => x.id === now);
  return (
    <ol className={p.phases} aria-label="Lesson phases">
      {used.map((x, i) => (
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

/* ---------------------------------------------------------------- what you learned */
/** After the last step: the lesson's recap, two to four points, each a little picture and one plain sentence. Max says
    one line, then the points come in one by one, slowly; Continue is there from the start, so nobody has to wait. */
const RECAP_FIRST = 1.1, RECAP_GAP = 0.9;  // seconds: the first point, then one more each gap

function Recap({ lesson, onNext }: { lesson: Lesson; onNext: () => void }) {
  useKeys();
  const points = lesson.recap ?? [];
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ts = points.map((_, i) => setTimeout(() => sfx.blip(), (RECAP_FIRST + i * RECAP_GAP) * 1000));
    return () => ts.forEach(clearTimeout);
  }, [points.length]);
  return (
    <div className={p.world}>
      <div className={p.space} aria-hidden="true" />
      <main className={`${p.main} ${p.recapMain}`}>
        <div className={p.max}>
          <Say text="Look at everything you learned!" mood="happy" tail="left" className={p.say} />
          <MaxSpot size={MAX_SIZE} className={p.maxSpot} />
        </div>
        <ol className={p.recapList} aria-label={`What you learned in ${lesson.title}`}>
          {points.map((pt, i) => (
            <li key={i} className={p.recapItem} style={{ ['--at' as string]: `${RECAP_FIRST + i * RECAP_GAP}s` }}>
              <span className={p.recapPic}><Pic id={pt.pic} /></span>
              <span className={p.recapSay}>{pt.say}</span>
              <span className={p.recapTick} aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </span>
            </li>
          ))}
        </ol>
      </main>
      <Foot><Button primary className={p.gold} onClick={onNext}>Continue</Button></Foot>
    </div>
  );
}

/* ---------------------------------------------------------------- the ring lights up */
/** The planet as big as the screen allows: beside Max on a wide screen (his column is 480px), above him on a phone. */
function ringSize() {
  if (typeof window === 'undefined') return 360;
  const w = window.innerWidth, h = window.innerHeight;
  return w >= 960
    ? Math.round(Math.max(320, Math.min(600, Math.min(w, 1240) - 600, h - 300)))
    : Math.round(Math.max(220, Math.min(460, w - 24, h - 360)));
}
function Ring({ universe, rings, lit, fresh, text, onNext }: { universe: Universe; rings: number; lit: number; fresh: number; text: string; onNext: () => void }) {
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
  const size = ringSize();
  return (
    <div className={p.world}>
      <div className={p.space} aria-hidden="true" />
      <div className={p.shooting} aria-hidden="true"><i /><i /><i /></div>
      <main className={`${p.main} ${p.ringMain}`} style={{ ['--ignite' as string]: `${IGNITE}s` }}>
        <div className={`${p.max} ${p.ringMax}`}>
          <Say text={text} mood="celebrating" delay={reduced ? 0 : (IGNITE + .5) * 1000} className={`${p.say} ${p.ringSay}`} />
          <MaxSpot size={MAX_SIZE} className={p.maxSpot} />
        </div>
        <div className={`${p.work} ${p.ringWork}`}>
          <span className={p.ringKicker}>Universe {universe.n} · {universe.world}</span>
          <div className={p.ringStage}>
            <span className={p.rays} aria-hidden="true" />
            <span className={p.ringBloom} aria-hidden="true" />
            <Planet theme={universe.theme} size={size} rings={rings} lit={lit} fresh={fresh} alive className={p.ringPlanet} />
          </div>
          <div className={p.ringTally}>
            <b className={p.ringCount}><span key={count} className={count === lit ? p.ringNum : undefined}>{count}</span> of {rings} rings lit</b>
            <span className={p.pips} aria-hidden="true">
              {Array.from({ length: rings }, (_, i) => <i key={i} className={`${i < count ? p.pipOn : ''} ${i === fresh && count === lit ? p.pipNew : ''}`} />)}
            </span>
          </div>
        </div>
      </main>
      <Foot><Button primary className={p.gold} onClick={onNext}>Continue</Button></Foot>
    </div>
  );
}

/* ---------------------------------------------------------------- the universe is complete */
const DEPART_SOUNDS: Record<DepartEvent, () => void> = {
  ring: sfx.blip, hop: sfx.tap, charge: sfx.hum, launch: sfx.launch, slow: sfx.whoosh, ignite: sfx.ignite,
  whoosh: sfx.zoom, wave: sfx.twinkle, warp: sfx.pass, flash: sfx.fanfare,
};

/** After the ending project: Max leaves the finished universe in a 3D show over the whole window (packages/mascot
    depart-stage.js, about 9 s: the rings light, he leaps off the planet in bullet time, blasts away on his rainbow,
    waves goodbye and warps towards the next universe). A tap or any key skips to the end. Then the universe's card:
    its planet with every ring lit, and the next universe. Without the show (reduced motion, or the 3D can't load)
    the card comes straight away. */
function Finale({ universe, next, text, onNext }: { universe: Universe; next: AtlasEntry | null; text: string; onNext: () => void }) {
  const { hide, character } = useMax();
  const ref = useRef<HTMLCanvasElement>(null), show = useRef<Depart | null>(null);
  const [phase, setPhase] = useState<'wait' | 'show' | 'card'>('wait');
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setPhase('card'); sfx.level(); return; }
    let dead = false;
    const card = () => { if (dead) return; hide(false); setPhase('card'); };
    const slow = setTimeout(() => { if (!show.current) card(); }, 5000);      // the 3D is taking too long: no show
    loadOnboard().then(mod => {
      if (dead || !ref.current) return;
      try { show.current = mod.depart(ref.current, { onEvent: e => DEPART_SOUNDS[e]?.(), character }); } catch { card(); return; }
      clearTimeout(slow); hide(true); setPhase('show');
      show.current.play({ color: universe.theme.c, color2: universe.theme.c2, dark: universe.theme.dk, next: next?.c, day: universe.theme.day },
        { done: () => { card(); sfx.level(); } });
    }).catch(card);
    return () => { dead = true; clearTimeout(slow); show.current?.destroy(); show.current = null; hide(false); };
  }, [mounted, character]);

  useEffect(() => {
    if (phase !== 'show') return;
    const key = () => show.current?.skip();
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [phase]);

  const size = typeof window === 'undefined' ? 300 : Math.max(180, Math.min(340, window.innerWidth - 40, window.innerHeight - 440));
  return (
    <>
      {mounted && createPortal(
        <div className={`${p.depart} ${phase === 'show' ? p.departOn : ''} ${phase === 'card' ? p.departOff : ''}`}>
          <canvas ref={ref} aria-hidden="true" onClick={() => show.current?.skip()} />
          {phase === 'show' && <button type="button" className={p.departSkip} onClick={() => show.current?.skip()}>Skip</button>}
        </div>, document.body,
      )}
      {phase !== 'card' && <div className={p.world}><div className={p.space} aria-hidden="true" /></div>}
      {phase === 'card' && (
        <div className={p.world}>
          <div className={p.space} aria-hidden="true" />
          <div className={p.shooting} aria-hidden="true"><i /><i /><i /></div>
          <main className={`${p.main} ${p.ringMain} ${p.doneMain}`} style={{ ['--ignite' as string]: '.3s' }}>
            <div className={`${p.max} ${p.ringMax}`}>
              <Say text={text} mood="celebrating" delay={700} className={`${p.say} ${p.ringSay}`} />
              <MaxSpot size={MAX_SIZE} className={p.maxSpot} />
            </div>
            <div className={`${p.work} ${p.ringWork}`}>
              <span className={p.ringKicker}>Universe {universe.n} complete</span>
              <h1 className={p.doneTitle}>{universe.world}</h1>
              <div className={p.ringStage}>
                <span className={p.rays} aria-hidden="true" />
                <span className={p.ringBloom} aria-hidden="true" />
                <Planet theme={universe.theme} size={size} rings={ringsOf(universe)} lit={ringsOf(universe)} alive className={p.ringPlanet} />
              </div>
              <div className={p.ringTally}>
                <span className={p.pips} aria-hidden="true">{Array.from({ length: ringsOf(universe) }, (_, i) => <i key={i} className={p.pipOn} />)}</span>
                {next && <span className={p.nextWorld}>Next: <b style={{ color: next.c }}>{next.world}</b></span>}
              </div>
            </div>
          </main>
          <Foot><Button primary className={p.gold} onClick={onNext}>Continue</Button></Foot>
        </div>
      )}
    </>
  );
}
