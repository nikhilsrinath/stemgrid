'use client';

/* The guest onboarding at /start, in five acts: Max rides in and says hi; a few tap-only questions; the first lesson and a real
   build; the rewards; and only then "Save your progress". Progress lives in src/lib/learner.ts (localStorage for
   guests). A guest who has finished sees their progress (Home) instead of the questions again.
   With `member` (a signed-in learner's progress, from /learn/<lesson>) it starts at the lesson, saves to the account
   through record_lesson() / set_streak_goal(), and ends back on /learn.
   With `account` (a new account that hasn't played it, e.g. Google straight from /login) it is the guest flow, but
   signed in: no "Save your progress" sign-up at the end, the progress goes straight to the account (/start/saved).
   Every screen is its own browser history entry (src/lib/step-history.ts): Back and Forward move between screens, and
   a reload stays on the screen. */

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HOME_HREF } from '@/lib/hosts';
import { savedStep, useStepHistory } from '@/lib/step-history';
import { openAttempt, quitAttempt, recordLesson, setStreakGoal } from '@/app/(app)/learn/actions';
import { track } from '@/lib/track';
import {
  FIRST_LESSON, chooseGoal, finishLesson, fromRow, goalChoices, loadLearner, saveLearner, timeZone,
  type Answers, type Learner, type StreakGoal, type StreakNews,
} from '@/lib/learner';
import { CLASS, EXPERIENCE, GOALS, HEARD, LESSON, PLAN, WHO, type ClassChoice, type Option } from './content';
import Build from './Build';
import Lesson from './Lesson';
import { MaxProvider, MaxSpot, Say, useMax } from './Max';
import { Complete, GoalPick, LevelUp, Save, Streak } from './Rewards';
import { Home } from './Home';
import type { Mood, Pictures } from './stage';
import { BottomBar, Button, Frame, Tile, TopBar, useKeys } from './ui';
import { Icon } from './icons';
import o from './onboard.module.css';

type Screen =
  | 'hi' | 'party' | 'goal' | 'who' | 'class' | 'heard' | 'level' | 'plan'
  | 'lesson' | 'build' | 'complete' | 'levelup' | 'streak' | 'streakgoal' | 'save' | 'home';

const ACT2: Screen[] = ['goal', 'who', 'class', 'heard', 'level', 'plan'];

const MEMBER: Screen[] = ['lesson', 'build', 'complete', 'levelup', 'streak', 'streakgoal'];

const STEP_KEY = 'sg:screen';

function sequence(a: Answers, member: boolean): Screen[] {
  if (member) return MEMBER;
  return [
    'hi', 'party', 'goal', 'who',
    ...(a.role === 'teacher' ? ['class' as const] : []),
    'heard', 'level', 'plan', 'lesson', 'build', 'complete', 'levelup', 'streak', 'streakgoal', 'save', 'home',
  ];
}

export default function Flow({ member, account = false }: { member?: Learner; account?: boolean }) {
  const router = useRouter();
  const [learner, setLearner] = useState<Learner | null>(member ?? null);
  const [screen, setScreen] = useState<Screen>(member ? 'lesson' : 'hi');
  const [sub, setSub] = useState(0);                 // bumps when a screen changes inside (so Max re-finds his spot)

  useEffect(() => {
    // Back/Forward into the page, or a reload: the screen this history entry was on
    const saved = savedStep<Screen>(STEP_KEY);
    if (member) { if (saved && MEMBER.includes(saved)) setScreen(saved); return; }
    const l = loadLearner();
    // signed in, and already through it as a guest on this device (or at its end): save it to the account
    if (account && (l.finished || saved === 'save' || saved === 'home')) { router.replace('/start/saved'); return; }
    setLearner(l);
    if (saved && sequence(l.answers, false).includes(saved)) setScreen(saved);
    else if (l.finished) setScreen('home');
    // development only: /start?at=build jumps to a screen
    const at = process.env.NODE_ENV === 'development' ? new URLSearchParams(location.search).get('at') : null;
    if (at) setScreen(at as Screen);
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={o.page}>
      <MaxProvider party screen={`${screen}:${sub}`}>
        {learner && <Screens member={!!member} account={account} learner={learner} setLearner={setLearner} screen={screen} setScreen={setScreen} bump={() => setSub(s => s + 1)} />}
      </MaxProvider>
    </div>
  );
}

function Screens({ member, account, learner, setLearner, screen, setScreen, bump }: {
  member: boolean; account: boolean; learner: Learner; setLearner: (l: Learner) => void; screen: Screen; setScreen: (s: Screen) => void; bump: () => void;
}) {
  const router = useRouter();
  const { guide, mod } = useMax();
  const [pics, setPics] = useState<Pictures>({});
  const [firstTry, setFirstTry] = useState(0);
  const [result, setResult] = useState(() => {
    const done = learner.lessons[FIRST_LESSON];       // a reload on the rewards: what the lesson earned
    return { gained: done?.xp ?? 0, accuracy: done?.accuracy ?? 100, levelUp: false, sparks: 0 };
  });
  const [news, setNews] = useState<StreakNews | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [classChoice, setClassChoice] = useState<ClassChoice | null>(null);
  useKeys();

  const a = learner.answers, seq = sequence(a, member);
  const update = useCallback((l: Learner) => { setLearner(l); if (!member) saveLearner(l); }, [setLearner, member]);
  const finish = () => router.replace('/learn');

  /* A signed-in learner replaying the Prologue: an attempt for the console's analytics (free: no heart), ended by
     Leave or by finishing (record_lesson). */
  const attempt = useRef<Promise<number | null> | null>(null);
  useEffect(() => {
    if (!member || attempt.current || (screen !== 'lesson' && screen !== 'build')) return;
    attempt.current = openAttempt(FIRST_LESSON, null, timeZone()).then(r => (r.ok ? r.attempt : null)).catch(() => null);
    track('lesson_start', { lesson_id: FIRST_LESSON, replay: !!learner.lessons[FIRST_LESSON] });
  }, [member, screen]);   // eslint-disable-line react-hooks/exhaustive-deps
  const leaveMember = async () => {
    if (attempt.current && (screen === 'lesson' || screen === 'build')) {
      track('lesson_quit', { lesson_id: FIRST_LESSON, step: screen });
      await Promise.race([attempt.current.then(id => (id ? quitAttempt(id) : undefined)).catch(() => {}), new Promise(r => setTimeout(r, 1500))]);
    }
    finish();
  };
  const answer = (patch: Answers) => update({ ...learner, answers: { ...learner.answers, ...patch } });
  const show = (s: Screen) => { setScreen(s); window.scrollTo({ top: 0 }); };
  // the browser's Back or Forward: that entry's screen (the class question a new role skips: the role question)
  const steps = useStepHistory<Screen>(STEP_KEY, screen, s => {
    setLeaving(false);
    const to = seq.includes(s) ? s : s === 'class' ? 'who' : null;
    if (to) show(to);
  });
  const go = (s: Screen) => { if (s === screen) return; steps.push(s); show(s); };
  const next = () => { const i = seq.indexOf(screen); go(seq[Math.min(seq.length - 1, i + 1)]); };
  const back = () => {
    const i = seq.indexOf(screen);
    if (i <= 0 || steps.back()) return;
    steps.replace(seq[i - 1]); show(seq[i - 1]);
  };
  const create = () => router.push('/signup?next=' + encodeURIComponent('/start/saved'));
  // signed in already (account): no sign-up, the progress goes straight onto the account
  const toAccount = () => { update({ ...learner, finished: true }); router.replace('/start/saved'); };

  // the part pictures, drawn while the learner answers the questions
  useEffect(() => {
    if (!mod || pics.battery) return;
    const idle = (window as unknown as { requestIdleCallback?: (f: () => void) => number }).requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 200));
    idle(() => { try { setPics(mod.portraits(320, ['battery', 'led', 'wire'])); } catch { /* the cards fall back to icons */ } });
  }, [mod, pics.battery]);

  // Max hops a little as each new question comes up
  useEffect(() => { if (ACT2.includes(screen) || screen === 'streakgoal') { const t = setTimeout(() => guide?.hop(0.22), 420); return () => clearTimeout(t); } }, [guide, screen]);

  const act2 = ACT2.filter(s => seq.includes(s)), at2 = act2.indexOf(screen);
  const progress2 = at2 >= 0 ? 0.08 + 0.92 * (at2 / act2.length) : 0;

  const choice = <T extends string>(ask: string, mood: Mood, options: Option<T>[], value: T | undefined, set: (v: T) => void, layout: 'grid' | 'row' = 'grid', onGo = next) => (
    <Frame top={<TopBar progress={progress2} onBack={back} />}
      bottom={<BottomBar><Button primary disabled={!value} onClick={onGo}>Continue</Button></BottomBar>}>
      <div className={o.ask2}>
        <MaxSpot size={120} />
        <Say text={ask} mood={mood} />
      </div>
      <div className={layout === 'grid' ? o.grid : o.list}>
        {options.map((opt, i) => (
          <Tile key={opt.id} index={i} icon={<Icon name={opt.icon} />} label={opt.label} note={opt.note} layout={layout} selected={value === opt.id} onClick={() => set(opt.id)} />
        ))}
      </div>
    </Frame>
  );

  let view: React.ReactNode = null;
  switch (screen) {
    case 'hi':
      view = <Hello onNext={next} signedIn={account} />;
      break;
    case 'party':
      view = (
        <Frame center bottom={<BottomBar><Button primary onClick={next}>Continue</Button></BottomBar>}>
          <div className={o.hello}>
            <Say tail="bottom" text="Let’s build your first circuit together! It only takes a few minutes." mood="excited" className={o.helloSay} />
            <MaxSpot size={280} />
          </div>
        </Frame>
      );
      break;
    case 'goal':
      view = choice('What would you love to build?', 'curious', GOALS, a.goal, v => answer({ goal: v }));
      break;
    case 'who':
      view = choice('Who’s learning today?', 'happy', WHO, a.role, v => answer({ role: v }));
      break;
    case 'class':
      view = choice('Are you setting StemGrid up for a class?', 'thinking', CLASS, classChoice ?? undefined, v => setClassChoice(v), 'row',
        () => (classChoice === 'school' ? router.push('/signup?as=institution') : next()));
      break;
    case 'heard':
      view = choice('How did you hear about StemGrid?', 'thinking', HEARD, a.heard, v => answer({ heard: v }));
      break;
    case 'level':
      view = choice('How much do you know about electronics?', 'curious', EXPERIENCE, a.level, v => answer({ level: v }), 'row');
      break;
    case 'plan':
      view = (
        <Frame center top={<TopBar progress={progress2} onBack={back} />} bottom={<BottomBar><Button primary onClick={next}>Let’s go!</Button></BottomBar>}>
          <div className={o.hello}>
            <Say tail="bottom" text={PLAN[a.level ?? 'new']} mood="present" className={o.helloSay} />
            <MaxSpot size={240} />
          </div>
        </Frame>
      );
      break;
    case 'lesson':
      view = <Lesson pics={pics} total={LESSON.length + 1} onExit={() => setLeaving(true)}
        onDone={ft => { setFirstTry(ft); next(); }} />;
      break;
    case 'build':
      view = <Build progress={LESSON.length / (LESSON.length + 1)} onExit={() => setLeaving(true)} onDone={() => {
        const r = finishLesson(learner, FIRST_LESSON, firstTry, LESSON.length, ['battery', 'led', 'wire']);
        update(r.learner); setNews(r.news); setResult({ gained: r.gained, accuracy: r.accuracy, levelUp: r.levelUp, sparks: r.sparks.total }); next();
        if (member) {
          track('lesson_complete', { lesson_id: FIRST_LESSON, accuracy: r.accuracy });
          recordLesson(FIRST_LESSON, firstTry, LESSON.length, timeZone()).then(res => { if (res.ok) setLearner(fromRow(res.row)); }).catch(() => {});
        }
      }} />;
      break;
    case 'complete':
      view = <Complete xp={result.gained} accuracy={result.accuracy} sparks={result.sparks} onNext={() => go(result.levelUp ? 'levelup' : 'streak')} />;
      break;
    case 'levelup':
      view = <LevelUp level={learner.level} onNext={next} />;
      break;
    case 'streak':
      view = <Streak learner={learner} news={news} onNext={() => (learner.streak.goal ? (member ? finish() : account ? toAccount() : go('save')) : go('streakgoal'))} />;
      break;
    case 'streakgoal':
      view = <GoalPick initial={learner.streak.goal} choices={goalChoices(learner)} reached={news?.reached ?? null} onPick={(g: StreakGoal) => {
        update(chooseGoal(learner, g));
        if (member) setStreakGoal(g).catch(() => {}).finally(finish); else if (account) toAccount(); else next();
      }} />;
      break;
    case 'save':
      view = <Save onCreate={() => { update({ ...learner, finished: true }); create(); }} onLater={() => { update({ ...learner, finished: true }); go('home'); }} />;
      break;
    case 'home':
      view = <Home learner={learner} onCreate={create} onRedo={() => { setFirstTry(0); go('lesson'); }} />;
      break;
  }

  return (
    <>
      <div key={screen} className={o.screen} onAnimationEnd={e => { if (e.target === e.currentTarget) bump(); }}>{view}</div>
      {leaving && (
        <div className={o.sheetBack} onClick={() => setLeaving(false)}>
          <div className={o.sheet} role="dialog" aria-modal="true" aria-labelledby="leave-h" onClick={e => e.stopPropagation()}>
            <h2 id="leave-h">Wait, don’t go!</h2>
            <p>You’re only a few minutes away from lighting up your first LED.</p>
            <Button primary kind="primary" onClick={() => setLeaving(false)}>Keep learning</Button>
            <Button kind="ghost" onClick={() => (member ? leaveMember() : router.push(HOME_HREF))}>Leave</Button>
          </div>
        </div>
      )}
    </>
  );
}

/* The very first screen. Max rides in from the left on his phone board, skids to a stop, hops off onto his spot with a
   spin and waves (useMax().show, the hello in party-stage), and only then says hi. A tap or Enter while he rides hurries
   him down. With no show (reduced motion, no 3D, or the 3D slow to load) he says hi straight away. */
function Hello({ onNext, signedIn }: { onNext: () => void; signedIn: boolean }) {
  const { guide, show, showOff } = useMax();
  const [stage, setStage] = useState<'wait' | 'ride' | 'here'>('wait');
  const now = useRef(stage); now.current = stage;
  const rode = useRef(false), live = useRef(show); live.current = show;

  useLayoutEffect(() => {
    if (now.current === 'ride') return;
    if (now.current === 'here') { if (!rode.current) guide?.enter('wave'); return; }   // the 3D came too late for the ride
    if (show) { rode.current = true; setStage('ride'); show.hello({ done: () => setStage('here') }); return; }
    if (showOff) { guide?.enter('wave'); setStage('here'); return; }
    const t = setTimeout(() => setStage(s => (s === 'wait' ? 'here' : s)), 2500);
    return () => clearTimeout(t);
  }, [show, showOff, guide]);
  // leaving the screen while he rides: stop the show (the page's own Max comes back)
  useLayoutEffect(() => () => { if (now.current === 'ride') live.current?.cancel('hello'); }, []);

  return (
    <Frame center bottom={<BottomBar left={signedIn ? undefined : <Link href="/login?next=/learn" className={o.linkBtn}>I already have an account</Link>}><Button primary onClick={() => (stage === 'ride' ? show?.skip() : onNext())}>Continue</Button></BottomBar>}>
      <div className={o.hello}>
        <Say tail="bottom" hold={stage !== 'here'} delay={rode.current ? 150 : 700} text="Hi there! I’m Max." mood="wave" className={o.helloSay} />
        <MaxSpot size={280} />
      </div>
      {stage === 'ride' && show && <button type="button" className={o.skipShow} aria-label="Skip" onClick={() => show.skip()} />}
    </Frame>
  );
}
