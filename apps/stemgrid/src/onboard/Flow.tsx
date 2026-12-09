'use client';

/* The guest onboarding at /start, in five acts: Max says hi; a few tap-only questions; the first lesson and a real
   build; the rewards; and only then "Save your progress". Progress lives in src/lib/learner.ts (localStorage for
   guests). A guest who has finished sees their progress (Home) instead of the questions again.
   With `member` (a signed-in learner's progress, from /learn/<lesson>) it starts at the lesson, saves to the account
   through record_lesson() / set_streak_goal(), and ends back on /learn. */

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { HOME_HREF } from '@/lib/hosts';
import { recordLesson, setStreakGoal } from '@/app/(app)/learn/actions';
import {
  FIRST_LESSON, chooseGoal, finishLesson, fromRow, goalChoices, loadLearner, saveLearner, timeZone,
  type Answers, type Learner, type StreakGoal, type StreakNews,
} from '@/lib/learner';
import { AGES, AGE_ASK, CLASS, EXPERIENCE, GOALS, HEARD, LESSON, PLAN, PROMISES, WHO, type ClassChoice, type Option } from './content';
import Build from './Build';
import Lesson from './Lesson';
import { MaxProvider, MaxSpot, Say, useMax } from './Max';
import { Complete, GoalPick, LevelUp, Save, Streak } from './Rewards';
import { Home } from './Home';
import { sfx } from './sound';
import type { Mood, Pictures } from './stage';
import { BottomBar, Button, Frame, Tile, TopBar, useKeys } from './ui';
import { Icon } from './icons';
import iconStyles from './icons.module.css';
import o from './onboard.module.css';

type Screen =
  | 'hi' | 'party' | 'goal' | 'who' | 'age' | 'class' | 'heard' | 'promise' | 'level' | 'plan'
  | 'lesson' | 'build' | 'complete' | 'levelup' | 'streak' | 'streakgoal' | 'save' | 'home';

const ACT2: Screen[] = ['goal', 'who', 'age', 'class', 'heard', 'promise', 'level', 'plan'];

const MEMBER: Screen[] = ['lesson', 'build', 'complete', 'levelup', 'streak', 'streakgoal'];

function sequence(a: Answers, member: boolean): Screen[] {
  if (member) return MEMBER;
  return [
    'hi', 'party', 'goal', 'who',
    ...(a.role === 'student' || a.role === 'parent' ? ['age' as const] : []),
    ...(a.role === 'teacher' ? ['class' as const] : []),
    'heard', 'promise', 'level', 'plan', 'lesson', 'build', 'complete', 'levelup', 'streak', 'streakgoal', 'save', 'home',
  ];
}

export default function Flow({ member }: { member?: Learner }) {
  const [learner, setLearner] = useState<Learner | null>(member ?? null);
  const [screen, setScreen] = useState<Screen>(member ? 'lesson' : 'hi');
  const [sub, setSub] = useState(0);                 // bumps when a screen changes inside (so Max re-finds his spot)

  useEffect(() => {
    if (member) return;
    const l = loadLearner(); setLearner(l);
    if (l.finished) setScreen('home');
    // development only: /start?at=build jumps to a screen
    const at = process.env.NODE_ENV === 'development' ? new URLSearchParams(location.search).get('at') : null;
    if (at) setScreen(at as Screen);
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={o.page}>
      <MaxProvider party screen={`${screen}:${sub}`}>
        {learner && <Screens member={!!member} learner={learner} setLearner={setLearner} screen={screen} setScreen={setScreen} bump={() => setSub(s => s + 1)} />}
      </MaxProvider>
    </div>
  );
}

function Screens({ member, learner, setLearner, screen, setScreen, bump }: {
  member: boolean; learner: Learner; setLearner: (l: Learner) => void; screen: Screen; setScreen: (s: Screen) => void; bump: () => void;
}) {
  const router = useRouter();
  const { guide, mod } = useMax();
  const [pics, setPics] = useState<Pictures>({});
  const [firstTry, setFirstTry] = useState(0);
  const [result, setResult] = useState({ gained: 0, accuracy: 100, levelUp: false, sparks: 0 });
  const [news, setNews] = useState<StreakNews | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [classChoice, setClassChoice] = useState<ClassChoice | null>(null);
  useKeys();

  const a = learner.answers, seq = sequence(a, member);
  const update = useCallback((l: Learner) => { setLearner(l); if (!member) saveLearner(l); }, [setLearner, member]);
  const finish = () => router.replace('/learn');
  const answer = (patch: Answers) => update({ ...learner, answers: { ...learner.answers, ...patch } });
  const go = (s: Screen) => { setScreen(s); window.scrollTo({ top: 0 }); };
  const next = () => { const i = seq.indexOf(screen); go(seq[Math.min(seq.length - 1, i + 1)]); };
  const back = () => { const i = seq.indexOf(screen); if (i > 0) go(seq[i - 1]); };
  const create = () => router.push('/signup?next=' + encodeURIComponent('/start/saved'));

  // the part pictures, drawn while the learner answers the questions
  useEffect(() => {
    if (!mod || pics.battery) return;
    const idle = (window as unknown as { requestIdleCallback?: (f: () => void) => number }).requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 200));
    idle(() => { try { setPics(mod.portraits(320, ['battery', 'led', 'resistor', 'wire'])); } catch { /* the cards fall back to icons */ } });
  }, [mod, pics.battery]);

  // Max drops in on the very first screen
  useEffect(() => { if (screen === 'hi') guide?.enter('wave'); }, [guide, screen]);
  // and hops a little as each new question comes up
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
    case 'party':
      view = (
        <Frame center bottom={<BottomBar><Button primary onClick={next}>Continue</Button></BottomBar>}>
          <div className={o.hello}>
            <Say key={screen} tail="bottom" delay={screen === 'hi' ? 700 : 0}
              text={screen === 'hi' ? 'Hi there! I’m Max.' : 'Let’s build your first circuit together! It only takes a few minutes.'}
              mood={screen === 'hi' ? 'wave' : 'excited'} className={o.helloSay} />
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
    case 'age':
      view = choice(AGE_ASK[a.role ?? 'student'] ?? 'How old are you?', 'curious', AGES, a.age, v => answer({ age: v }));
      break;
    case 'class':
      view = choice('Are you setting StemGrid up for a class?', 'thinking', CLASS, classChoice ?? undefined, v => setClassChoice(v), 'row',
        () => (classChoice === 'school' ? router.push('/signup?as=institution') : next()));
      break;
    case 'heard':
      view = choice('How did you hear about StemGrid?', 'thinking', HEARD, a.heard, v => answer({ heard: v }));
      break;
    case 'promise':
      view = (
        <Frame top={<TopBar progress={progress2} onBack={back} />} bottom={<BottomBar><Button primary onClick={next}>Continue</Button></BottomBar>}>
          <div className={o.ask2}>
            <MaxSpot size={120} />
            <Say text="Here’s what you’ll be able to do!" mood="present" />
          </div>
          <ul className={o.promises}>
            {PROMISES(a).map((p, i) => (
              <li key={p.title} style={{ animationDelay: `${0.5 + i * 0.25}s` }} onAnimationStart={() => setTimeout(() => sfx.pick(), 0)}>
                <span aria-hidden="true" className={iconStyles.once} style={{ '--d': `${0.7 + i * 0.25}s` } as React.CSSProperties}><Icon name={p.icon} size={36} /></span><div><b>{p.title}</b><small>{p.note}</small></div>
              </li>
            ))}
          </ul>
        </Frame>
      );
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
        const r = finishLesson(learner, FIRST_LESSON, firstTry, LESSON.length, ['battery', 'led', 'resistor', 'wire']);
        update(r.learner); setNews(r.news); setResult({ gained: r.gained, accuracy: r.accuracy, levelUp: r.levelUp, sparks: r.sparks.total }); next();
        if (member) recordLesson(FIRST_LESSON, firstTry, LESSON.length, timeZone()).then(res => { if (res.ok) setLearner(fromRow(res.row)); }).catch(() => {});
      }} />;
      break;
    case 'complete':
      view = <Complete xp={result.gained} accuracy={result.accuracy} sparks={result.sparks} onNext={() => go(result.levelUp ? 'levelup' : 'streak')} />;
      break;
    case 'levelup':
      view = <LevelUp level={learner.level} onNext={next} />;
      break;
    case 'streak':
      view = <Streak learner={learner} news={news} onNext={() => (learner.streak.goal ? (member ? finish() : go('save')) : go('streakgoal'))} />;
      break;
    case 'streakgoal':
      view = <GoalPick initial={learner.streak.goal} choices={goalChoices(learner)} reached={news?.reached ?? null} onPick={(g: StreakGoal) => {
        update(chooseGoal(learner, g));
        if (member) setStreakGoal(g).catch(() => {}).finally(finish); else next();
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
            <Button kind="ghost" onClick={() => (member ? finish() : router.push(HOME_HREF))}>Leave</Button>
          </div>
        </div>
      )}
    </>
  );
}
