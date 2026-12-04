'use client';

/* After the build: one reward per screen, each its own little moment (the lesson's numbers, the Maker level, the
   first day of the streak, a streak goal), then "Save your progress", and the guest's home. */

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { STREAK_GOALS, liveStreak, week, type Learner, type StreakGoal } from '@/lib/learner';
import { MaxSpot, Say, useMax } from './Max';
import { sfx } from './sound';
import { BottomBar, Button, Frame, TopBar, Tile } from './ui';
import o from './onboard.module.css';

/* counts up from 0, ticking */
function useCount(to: number, delay = 300, ms = 700) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf = 0, last = -1; const t0 = performance.now() + delay;
    const go = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - t0) / ms)), v = Math.round(to * (1 - (1 - k) ** 3));
      if (v !== last) { if (v > 0) sfx.count(); last = v; setN(v); }
      if (k < 1) raf = requestAnimationFrame(go);
    };
    raf = requestAnimationFrame(go);
    return () => cancelAnimationFrame(raf);
  }, [to, delay, ms]);
  return n;
}

export function Confetti({ count = 70 }: { count?: number }) {
  const bits = useMemo(() => Array.from({ length: count }, (_, i) => {
    const r = (n: number) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
    return { left: r(1) * 100, delay: r(2) * 0.5, dur: 1.6 + r(3) * 1.3, rot: r(4) * 720 - 360, drift: (r(5) - 0.5) * 160, color: ['#E3121B', '#FF8303', '#FFC928', '#22A447', '#1C9BF0', '#A855F7'][i % 6], w: 6 + r(6) * 6, round: r(7) > 0.7 };
  }), [count]);
  return (
    <div className={o.confetti} aria-hidden="true">
      {bits.map((b, i) => (
        <i key={i} style={{ left: `${b.left}%`, width: b.w, height: b.round ? b.w : b.w * 1.6, background: b.color, borderRadius: b.round ? '50%' : 2, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s`, ['--rot' as string]: `${b.rot}deg`, ['--drift' as string]: `${b.drift}px` }} />
      ))}
    </div>
  );
}

export function Complete({ xp, accuracy, onNext }: { xp: number; accuracy: number; onNext: () => void }) {
  const { guide } = useMax();
  const x = useCount(xp, 500), a = useCount(accuracy, 800);
  useEffect(() => { sfx.fanfare(); guide?.jump('celebrating'); }, [guide]);
  const word = accuracy === 100 ? 'Amazing' : accuracy >= 80 ? 'Great' : accuracy >= 50 ? 'Good' : 'Accuracy';
  return (
    <Frame center bottom={<BottomBar><Button primary onClick={onNext}>Continue</Button></BottomBar>}>
      <Confetti />
      <div className={o.reward}>
        <MaxSpot size={230} />
        <h1 className={o.bigTitle}>Build complete!</h1>
        <p className={o.lead}>You learned 4 parts and lit up your first LED.</p>
        <div className={o.stats}>
          <div className={`${o.stat} ${o.statXp}`}><span>Total XP</span><b><i aria-hidden="true">⚡</i>{x}</b></div>
          <div className={`${o.stat} ${o.statAcc}`}><span>{word}</span><b><i aria-hidden="true">🎯</i>{a}%</b></div>
        </div>
      </div>
    </Frame>
  );
}

export function LevelUp({ level, onNext }: { level: number; onNext: () => void }) {
  const { guide } = useMax();
  useEffect(() => { const t = setTimeout(() => { sfx.level(); guide?.jump('win'); }, 350); return () => clearTimeout(t); }, [guide]);
  return (
    <Frame center bottom={<BottomBar><Button primary kind="blue" onClick={onNext}>Continue</Button></BottomBar>}>
      <div className={o.reward}>
        <div className={o.podium}>
          <MaxSpot size={210} />
          <div className={o.badge} aria-hidden="true"><span>Maker</span><b>{level}</b><small>Level</small></div>
        </div>
        <h1 className={o.bigTitle}>You’re a Maker now!</h1>
        <p className={o.lead}>You unlocked <b>Maker Level {level}</b>. Every lesson and build takes you higher.</p>
      </div>
    </Frame>
  );
}

function Flame({ size = 120 }: { size?: number }) {
  return (
    <svg className={o.flame} width={size} height={size * 1.2} viewBox="0 0 100 120" aria-hidden="true">
      <defs>
        <linearGradient id="fl1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FF4B12" /><stop offset="1" stopColor="#FF9F1C" /></linearGradient>
        <linearGradient id="fl2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFB020" /><stop offset="1" stopColor="#FFE37A" /></linearGradient>
      </defs>
      <path className={o.flameOuter} d="M50 4c6 18 30 30 30 62a30 30 0 0 1-60 0c0-14 6-24 14-30-1 10 3 17 9 19C40 40 42 20 50 4z" fill="url(#fl1)" />
      <path className={o.flameInner} d="M50 50c4 10 16 16 16 32a16 16 0 0 1-32 0c0-8 4-13 8-16 0 6 3 9 6 10-2-9-1-17 2-26z" fill="url(#fl2)" />
    </svg>
  );
}

export function Streak({ learner, onNext }: { learner: Learner; onNext: () => void }) {
  const count = liveStreak(learner), n = useCount(count, 600, 500), days = week(learner);
  useEffect(() => { const t = setTimeout(() => sfx.flame(), 450); return () => clearTimeout(t); }, []);
  return (
    <Frame center bottom={<BottomBar><Button primary kind="blue" onClick={onNext}>Continue</Button></BottomBar>}>
      <div className={o.reward}>
        <Flame size={110} />
        <div className={o.streakNum}>{n}</div>
        <div className={o.streakLabel}>day streak</div>
        <div className={o.weekCard}>
          <div className={o.week}>
            {days.map(d => (
              <div key={d.date} className={`${o.day} ${d.done ? o.dayDone : ''} ${d.today ? o.dayToday : ''}`}>
                <span>{d.letter}</span><i aria-hidden="true">{d.done ? '✓' : ''}</i>
              </div>
            ))}
          </div>
          <p>Learn a little every day and your streak grows. Miss a day and it simply starts again, so no stress!</p>
        </div>
      </div>
    </Frame>
  );
}

const GOAL_WORDS: Record<StreakGoal, string> = { 3: 'Good start', 7: 'Great', 14: 'Incredible', 30: 'Unstoppable' };
export function GoalPick({ initial, onPick }: { initial: StreakGoal | null; onPick: (g: StreakGoal) => void }) {
  const [g, setG] = useState<StreakGoal | null>(initial);
  return (
    <Frame bottom={<BottomBar><Button primary disabled={!g} onClick={() => { sfx.level(); onPick(g!); }}>I can do it!</Button></BottomBar>}>
      <div className={o.ask2}>
        <MaxSpot size={120} />
        <Say text="Let’s set a streak goal! How many days in a row will you build with me?" mood="love" />
      </div>
      <div className={o.list}>
        {STREAK_GOALS.map((d, i) => (
          <Tile key={d} index={i} layout="row" icon={<span className={o.goalDays}>{d}</span>} label={`${d} days in a row`} note={GOAL_WORDS[d]} selected={g === d} onClick={() => setG(d)} />
        ))}
      </div>
    </Frame>
  );
}

export function Save({ onCreate, onLater }: { onCreate: () => void; onLater: () => void }) {
  const { guide } = useMax();
  useEffect(() => { guide?.mood('present'); const t = setTimeout(() => guide?.hop(0.3), 300); return () => clearTimeout(t); }, [guide]);
  return (
    <Frame center>
      <div className={o.reward}>
        <MaxSpot size={220} />
        <h1 className={o.bigTitle}>Save your progress!</h1>
        <p className={o.lead}>Create a free account to keep your circuit, your XP and your streak, and unlock the next lessons.</p>
        <div className={o.saveBtns}>
          <Button primary kind="primary" onClick={onCreate}>Create a free account</Button>
          <Button kind="outline" onClick={onLater}>Later</Button>
        </div>
      </div>
    </Frame>
  );
}

export function Home({ learner, onCreate, onRedo }: { learner: Learner; onCreate: () => void; onRedo: () => void }) {
  const streak = liveStreak(learner), days = week(learner);
  const back = learner.streak.last !== null && streak === 0;
  return (
    <Frame top={<TopBar />}>
      <div className={o.homeStats}>
        <span title="Day streak"><i aria-hidden="true">🔥</i>{streak}</span>
        <span title="Total XP"><i aria-hidden="true">⚡</i>{learner.xp} XP</span>
        <span title="Maker level"><i aria-hidden="true">🏅</i>Level {learner.level}</span>
      </div>
      <div className={o.ask2}>
        <MaxSpot size={120} />
        <Say text={back ? 'Welcome back! Your streak went out, but one lesson lights it again.' : streak ? 'Nice work! Save your progress and the next lesson is ready for you.' : 'Ready when you are!'} mood={back ? 'happy' : 'wave'} />
      </div>
      <div className={o.path}>
        <div className={`${o.unit} ${o.unitDone}`}>
          <span className={o.unitIcon} aria-hidden="true">✓</span>
          <div><b>Lesson 1 · Your first circuit</b><small>Battery, resistor, LED and wire</small></div>
          <button type="button" className={o.linkBtn} onClick={onRedo}>Practise again</button>
        </div>
        <div className={`${o.unit} ${o.unitNext}`}>
          <span className={o.unitIcon} aria-hidden="true">🔒</span>
          <div><b>Lesson 2 · Push the button</b><small>Make your LED light only when you press</small></div>
        </div>
        <div className={o.unit}>
          <span className={o.unitIcon} aria-hidden="true">🔒</span>
          <div><b>Lesson 3 · Brighter and dimmer</b><small>What different resistors do</small></div>
        </div>
      </div>
      <div className={o.homeCta}>
        <Button primary onClick={onCreate}>Create a free account to continue</Button>
        <Link href="/simulator" className={o.linkBtn}>Or play in the free simulator</Link>
      </div>
      <div className={o.weekMini} aria-label="This week">
        {days.map(d => <span key={d.date} className={`${o.dayMini} ${d.done ? o.dayDone : ''}`}>{d.letter}</span>)}
      </div>
    </Frame>
  );
}
