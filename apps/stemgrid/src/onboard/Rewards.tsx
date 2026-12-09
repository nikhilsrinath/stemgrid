'use client';

/* After the build: one reward per screen, each its own little moment (the lesson's numbers, the Maker level, the
   first day of the streak, a streak goal), then "Save your progress". The guest's home is in Home.tsx. */

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { GOAL_FREEZES, STREAK_GOALS, levelSparks, liveStreak, week, type Learner, type StreakGoal, type StreakNews } from '@/lib/learner';
import { Freeze, Spark } from '@/market/icons';
import { Embers, Sky } from './Backdrops';
import { MaxSpot, Say, useMax } from './Max';
import { BoxSky, MysteryBox, SparksPrize } from './MysteryBox';
import { sfx } from './sound';
import { BottomBar, Button, Frame, Tile } from './ui';
import o from './onboard.module.css';

/* counts up from 0, ticking, once run turns on; done fires when it gets there */
function useCount(to: number, delay = 300, ms = 700, run = true, done?: () => void) {
  const [n, setN] = useState(0);
  const fin = useRef(done); fin.current = done;
  useEffect(() => {
    if (!run) return;
    let raf = 0, last = -1; const t0 = performance.now() + delay;
    const go = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - t0) / ms)), v = Math.round(to * (1 - (1 - k) ** 3));
      if (v !== last) { if (v > 0) sfx.count(); last = v; setN(v); }
      if (k < 1) raf = requestAnimationFrame(go); else fin.current?.();
    };
    raf = requestAnimationFrame(go);
    return () => cancelAnimationFrame(raf);
  }, [to, delay, ms, run]);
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

/* The lesson is done. Max rides in on his phone board and hops off onto his spot (useMax().show, party-stage in packages/mascot), then the
   rewards come in. Continue sends him off into the distance before the next screen. A tap during either skips it.
   Everything is laid out from the start (just hidden) so his spot doesn't move while he flies to it. */
type Stage = 'fly' | 'show' | 'leave';

/* Max as big as the window allows: the rewards below him need about 330px of height */
const bigSpot = () => (typeof window === 'undefined' ? 280 : Math.round(Math.max(220, Math.min(360, window.innerHeight - 345, window.innerWidth - 30))));

/** sparks: the Sparks this lesson earned in all (lesson, perfect, level-up, streak); its card is left out when 0 (a replay) */
export function Complete({ xp, accuracy, sparks = 0, onNext }: { xp: number; accuracy: number; sparks?: number; onNext: () => void }) {
  const { show, showOff } = useMax();
  const [stage, setStage] = useState<Stage>('fly');
  const [size] = useState(bigSpot);
  const [hit, setHit] = useState({ xp: false, acc: false, sparks: false });
  const shown = stage !== 'fly', now = useRef(stage); now.current = stage;
  const x = useCount(xp, 1150, 800, shown, () => setHit(h => ({ ...h, xp: true })));
  const a = useCount(accuracy, 1350, 800, shown, () => setHit(h => ({ ...h, acc: true })));
  const sp = useCount(sparks, 1550, 800, shown && sparks > 0, () => setHit(h => ({ ...h, sparks: true })));

  useLayoutEffect(() => {
    if (show && now.current === 'fly') {
      show.arrive({ land: () => { setStage(s => (s === 'fly' ? 'show' : s)); sfx.fanfare(); } });
      return () => show.cancel('arrive');
    }
    // no show (reduced motion, no 3D): straight to the rewards; give the 3D a moment to load first
    const t = setTimeout(() => { setStage(s => (s === 'fly' ? 'show' : s)); sfx.fanfare(); }, showOff ? 0 : 1600);
    return () => clearTimeout(t);
  }, [show, showOff]);

  // the browser's Back while he's flying off: stop him, or he'd move the flow on from a screen that's gone
  const gone = useRef(false), live = useRef(show); live.current = show;
  useEffect(() => () => { if (now.current === 'leave' && !gone.current) live.current?.cancel('leave'); }, []);

  const next = () => {
    if (stage === 'leave') return;
    if (stage === 'fly') { show?.skip(); return; }      // Enter while he's still flying in: hurry him down
    setStage('leave');
    if (show) show.leave({ gone: () => { gone.current = true; onNext(); } }); else onNext();
  };
  const word = accuracy === 100 ? 'Amazing' : accuracy >= 80 ? 'Great' : accuracy >= 50 ? 'Good' : 'Accuracy';
  return (
    <Frame center backdrop={<Sky stage={stage} />}
      bottom={<BottomBar glass="light"><span className={o.partyGo} data-stage={stage}><Button primary onClick={next}>Continue</Button></span></BottomBar>}>
      <div className={`${o.reward} ${o.party}`} data-stage={stage}>
        {/* the square above his hat and below his feet is empty, so the words may tuck in closer */}
        <div className={o.partySpot} style={{ margin: `${-Math.round(size * 0.1)}px 0 ${-Math.round(size * 0.06)}px` }}>
          <div className={o.rays} aria-hidden="true" />
          <MaxSpot size={size} />
        </div>
        <h1 className={`${o.bigTitle} ${o.partyTitle} ${o.partyIn}`}>Build complete!</h1>
        <p className={`${o.lead} ${o.partyIn}`}>You learned 3 parts and lit up your first LED.</p>
        <div className={o.stats}>
          <div className={`${o.stat} ${o.statXp} ${o.partyCard} ${o.partyIn} ${hit.xp ? o.hit : ''}`}><span>Total XP</span><b><i aria-hidden="true">⚡</i>{x}</b></div>
          <div className={`${o.stat} ${o.statAcc} ${o.partyCard} ${o.partyIn} ${hit.acc ? o.hit : ''}`}><span>{word}</span><b><i aria-hidden="true">🎯</i>{a}%</b></div>
          {sparks > 0 && <div className={`${o.stat} ${o.statSparks} ${o.partyCard} ${o.partyIn} ${hit.sparks ? o.hit : ''}`} aria-label={`${sparks} Sparks earned`}><span>Sparks</span><b><Spark size={24} />+{sp}</b></div>}
        </div>
      </div>
      {(stage === 'fly' || stage === 'leave') && show && <button type="button" className={o.skipShow} aria-label="Skip" onClick={() => show.skip()} />}
    </Frame>
  );
}

/** Level up: a mystery box drops in; three taps open it and the level's Sparks (or, at level 1, the Maker badge) rise
    out of it. Continue shows once it's open. */
export function LevelUp({ level, onNext }: { level: number; onNext: () => void }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [hits, setHits] = useState(0);
  const sparks = levelSparks(level - 1, level);
  return (
    <Frame center backdrop={<BoxSky hits={hits} open={open} />}
      bottom={<BottomBar glass="dark">{done && <span className={o.boxGo}><Button primary kind="fire" onClick={onNext}>Continue</Button></span>}</BottomBar>}>
      <div className={`${o.reward} ${o.boxScreen}`} data-hits={hits}>
        <div className={o.boxLevel} data-open={open ? '' : undefined}><small>Level</small><b>{level}</b></div>
        <h1 className={o.bigTitle}>{open ? (sparks > 0 ? 'Your reward!' : 'You’re a Maker now!') : 'Level up!'}</h1>
        <MysteryBox onHit={setHits} onOpen={() => setOpen(true)} onDone={() => setDone(true)}>
          {sparks > 0
            ? <SparksPrize amount={sparks} run={open} />
            : <div className={o.badge} aria-label={`Maker level ${level}`}><span>Maker</span><b>{level}</b><small>Level</small></div>}
        </MysteryBox>
        {open && <Confetti count={60} />}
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

export function Streak({ learner, news, onNext }: { learner: Learner; news?: StreakNews | null; onNext: () => void }) {
  const freezes = learner.streak.freezes;
  const count = liveStreak(learner), n = useCount(count, 600, 500), days = week(learner);
  useEffect(() => { const t = setTimeout(() => sfx.flame(), 450); return () => clearTimeout(t); }, []);
  return (
    <Frame center backdrop={<Embers />} bottom={<BottomBar glass="dark"><span className={o.streakGo}><Button primary kind="fire" onClick={onNext}>Continue</Button></span></BottomBar>}>
      <div className={`${o.reward} ${o.hot} ${o.streakScreen}`}>
        <div className={o.flameWrap}><Flame size={150} /></div>
        <div className={o.streakNum}>{n}</div>
        <div className={o.streakLabel}>day streak</div>
        <div className={o.weekCard}>
          <div className={o.week}>
            {days.map(d => (
              <div key={d.date} className={`${o.day} ${d.done ? o.dayDone : ''} ${d.frozen ? o.dayFrozen : ''} ${d.today ? o.dayToday : ''}`}>
                <span>{d.letter}</span><i aria-hidden="true">{d.done ? '✓' : d.frozen ? '❄' : ''}</i>
              </div>
            ))}
          </div>
          {news?.used ? <p className={o.freezeNews}><Freeze size={28} />{news.used === 1 ? 'A streak freeze' : `${news.used} streak freezes`} saved your streak!</p> : null}
          {news?.reached ? (
            <p className={o.freezeNews}><Freeze size={28} />Goal reached: {news.reached} days!{news.won ? ` You won ${news.won} streak freeze${news.won > 1 ? 's' : ''}.` : ''}</p>
          ) : null}
          <p>{freezes
            ? <>You have <b>{freezes}</b> streak freeze{freezes > 1 ? 's' : ''}. Miss a day and one keeps your streak safe.</>
            : 'Learn a little every day and your streak grows. Reach your streak goal to win streak freezes!'}</p>
        </div>
      </div>
    </Frame>
  );
}

const GOAL_WORDS: Record<StreakGoal, string> = { 3: 'Good start', 7: 'Great', 14: 'Incredible', 30: 'Unstoppable' };
/** choices: the goals that may be picked now (bigger than the last one reached); reached: the goal just reached */
export function GoalPick({ initial, onPick, choices = STREAK_GOALS, reached = null }: {
  initial: StreakGoal | null; onPick: (g: StreakGoal) => void; choices?: StreakGoal[]; reached?: StreakGoal | null;
}) {
  const [g, setG] = useState<StreakGoal | null>(initial && choices.includes(initial) ? initial : null);
  return (
    <Frame bottom={<BottomBar><Button primary disabled={!g} onClick={() => { sfx.level(); onPick(g!); }}>I can do it!</Button></BottomBar>}>
      <div className={o.ask2}>
        <MaxSpot size={120} />
        <Say text={reached ? `You did ${reached} days in a row! Ready for a bigger goal?` : 'Let’s set a streak goal! How many days in a row will you build with me?'} mood="love" />
      </div>
      <div className={o.list}>
        {choices.map((d, i) => (
          <Tile key={d} index={i} layout="row" icon={<span className={o.goalDays}>{d}</span>} label={`${d} days in a row`}
            note={GOAL_FREEZES[d] ? `${GOAL_WORDS[d]} · wins ${GOAL_FREEZES[d]} streak freeze${GOAL_FREEZES[d] > 1 ? 's' : ''}` : GOAL_WORDS[d]}
            selected={g === d} onClick={() => setG(d)} />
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
