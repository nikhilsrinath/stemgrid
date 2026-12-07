'use client';

/* The learner's home (/learn), where every signed-in learner lands. Three columns on a white page:
   - left: the nav (a bottom tab bar on phones)
   - centre: the course as a winding path of lessons, unit by unit, with Max standing beside it and talking
   - right: streak, XP and Maker level, this week's streak, today's quests and the leagues teaser
   Only lessons marked live in course.ts can be played; the rest are locked and "coming soon". Progress comes from the
   learner_progress row (src/lib/learner.ts `fromRow`). Days are the learner's own local dates, so anything that
   depends on today waits for the browser (the first render uses the saved values). */

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { liveStreak, today, week, type Learner } from '@/lib/learner';
import { HOME_HREF } from '@/lib/hosts';
import { LINKS } from '@/lib/links';
import { MaxProvider, MaxSpot, Say } from '@/onboard/Max';
import { sfx } from '@/onboard/sound';
import type { Mood } from '@/onboard/stage';
import { Icon, type IconName } from '@/onboard/icons';
import o from '@/onboard/onboard.module.css';
import { COURSE, LIVE, sway, type Stop, type Unit } from './course';
import { Bolt, Check, Course, Crate, Flame, GlyphIcon, Lock, Medal, Nav, Trophy } from './art';
import Shell from './Shell';
import s from './learn.module.css';

const PER_LEVEL = 120;
const DAILY_XP = 10;

type State = 'done' | 'current' | 'locked';

export default function Learn({ learner, name, avatarUrl }: { learner: Learner; name: string; avatarUrl: string | null }) {
  const [day, setDay] = useState<string | null>(null);
  useEffect(() => setDay(today()), []);

  const streak = day ? liveStreak(learner, day) : learner.streak.count;
  const practisedToday = !!day && learner.streak.last === day;
  const level = Math.max(1, learner.level);
  const first = name.trim().split(/\s+/)[0] || 'there';

  // every stop's state: lessons done, the first playable lesson not done is "current", everything else locked
  const states = useMemo(() => {
    const m = new Map<string, State>();
    let current: string | null = null;
    for (const u of COURSE) for (const st of u.stops) {
      if (st.kind === 'lesson' && learner.lessons[st.id]) m.set(st.id, 'done');
      else if (!current && st.kind === 'lesson' && LIVE.has(st.id)) { current = st.id; m.set(st.id, 'current'); }
      else m.set(st.id, 'locked');
    }
    return m;
  }, [learner.lessons]);
  const hasCurrent = [...states.values()].includes('current');
  // when nothing is playable, the stop after the last one done says more is on the way
  const soonId = useMemo(() => {
    if (hasCurrent) return null;
    const all = COURSE.flatMap(u => u.stops);
    const last = all.map(st => states.get(st.id)).lastIndexOf('done');
    return all[last + 1]?.id ?? null;
  }, [hasCurrent, states]);

  const line = useMemo((): { text: string; mood: Mood } => {
    if (!learner.lessons['first-circuit']) return { text: `Hi ${first}! Tap Start and let’s build your first circuit.`, mood: 'wave' };
    if (practisedToday) return { text: `Great work today, ${first}! New lessons are on their way. I’m building them now!`, mood: 'love' };
    if (day && learner.streak.last && streak === 0) return { text: `Welcome back, ${first}! One lesson lights your streak again.`, mood: 'happy' };
    if (day && streak > 0) return { text: `Hi ${first}! Practise today to keep your ${streak}-day streak alive.`, mood: 'excited' };
    return { text: `Welcome back, ${first}! More lessons are coming soon.`, mood: 'wave' };
  }, [learner.lessons, practisedToday, day, streak, learner.streak.last, first]);

  const [open, setOpen] = useState<string | null>(null);
  const [guide, setGuide] = useState<Unit | null>(null);

  // close a stop's card on a tap elsewhere, or Escape
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => { if (!(e.target as HTMLElement).closest('[data-stop]')) setOpen(null); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
    addEventListener('pointerdown', down); addEventListener('keydown', key);
    return () => { removeEventListener('pointerdown', down); removeEventListener('keydown', key); };
  }, [open]);

  const stats = <Stats streak={streak} on={practisedToday} xp={learner.xp} level={level} />;

  return (
    <Shell name={name} avatarUrl={avatarUrl} active="/learn">
      <MaxProvider screen="learn">
        <div className={s.mtop}>{stats}</div>

        <div className={s.body}>
          <main className={s.center}>
            {COURSE.map(u => {
              const done = u.stops.filter(st => states.get(st.id) === 'done').length;
              const lessons = u.stops.filter(st => st.kind === 'lesson');
              const ready = lessons.some(st => LIVE.has(st.id));
              return (
                <section key={u.n} className={s.unit} data-tone={u.tone} aria-labelledby={`unit-${u.n}`}>
                  <div className={s.bannerWrap}>
                    <div className={s.banner}>
                      <div className={s.bannerText}>
                        <span className={s.kicker}>Unit {u.n} · {lessons.length} lessons{!ready && <i className={s.soonPill}>Coming soon</i>}</span>
                        <h2 id={`unit-${u.n}`}>{u.title}</h2>
                        <p>{u.blurb}</p>
                      </div>
                      <button type="button" className={s.guideBtn} onClick={() => { sfx.tap(); setGuide(u); }}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="15" height="18" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M9 8h7M9 12h7M9 16h4M3 7h3M3 12h3M3 17h3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                        <span>Guide</span>
                      </button>
                    </div>
                  </div>

                  <div className={s.path}>
                    {u.n === 1 && (
                      <div className={s.maxZone}>
                        <Say text={line.text} mood={line.mood} tail="bottom" delay={500} className={s.maxSay} />
                        <MaxSpot size={150} className={s.maxSpot} />
                      </div>
                    )}
                    {u.stops.map((st, i) => (
                      <StopView key={st.id} stop={st} unit={u} index={i} state={states.get(st.id)!} soon={st.id === soonId}
                        progress={lessons.length ? done / lessons.length : 0} result={learner.lessons[st.id]}
                        open={open === st.id} onToggle={() => { sfx.pick(); setOpen(cur => (cur === st.id ? null : st.id)); }} />
                    ))}
                  </div>
                </section>
              );
            })}
            <p className={s.endNote}>More units are on the way. Keep your streak going, and you’ll be first to try them.</p>
          </main>

          <aside className={s.right}>
            <div className={s.statsWide}>{stats}</div>
            <StreakCard learner={learner} day={day} streak={streak} on={practisedToday} />
            <Quests learner={learner} day={day} on={practisedToday} />
            <LeaguesCard />
            <Footer />
          </aside>
        </div>

        {guide && <Guidebook unit={guide} onClose={() => setGuide(null)} />}
      </MaxProvider>
    </Shell>
  );
}

/* ---------------------------------------------------------------- the path */
function StopView({ stop, unit, index, state, soon, progress, result, open, onToggle }: {
  stop: Stop; unit: Unit; index: number; state: State; soon: boolean; progress: number;
  result?: { xp: number; accuracy: number }; open: boolean; onToggle: () => void;
}) {
  const x = sway(index);
  const lessonNo = unit.stops.slice(0, index + 1).filter(st => st.kind === 'lesson').length;
  const total = unit.stops.filter(st => st.kind === 'lesson').length;
  const label = stop.kind === 'lesson' ? `${stop.title}, ${state === 'done' ? 'done' : state === 'current' ? 'start' : 'locked'}` : `${stop.title}, locked`;

  return (
    <div className={s.stop} style={{ ['--x' as string]: `${x}px` }} data-stop>
      {state === 'current' && <span className={s.tip}>Start</span>}
      {soon && <span className={`${s.tip} ${s.tipSoon}`}>More soon</span>}

      {stop.kind === 'lesson' ? (
        <div className={s.nodeWrap}>
          {state === 'current' && <span className={s.ring} style={{ ['--p' as string]: Math.max(0.06, progress) }} aria-hidden="true" />}
          <button type="button" aria-label={label} aria-expanded={open} onClick={onToggle}
            className={`${s.node} ${state === 'done' ? s.nodeDone : state === 'locked' ? s.nodeLocked : s.nodeCurrent}`}>
            {state === 'done' ? <Check /> : state === 'locked' ? <span className={s.nodeGlyphLocked}><GlyphIcon glyph={stop.glyph} size={30} /><span className={s.miniLock}><Lock size={14} /></span></span> : <GlyphIcon glyph={stop.glyph} />}
          </button>
        </div>
      ) : (
        <button type="button" aria-label={label} aria-expanded={open} onClick={onToggle} className={s.prize}>
          {stop.kind === 'chest' ? <Crate locked /> : <Trophy locked />}
        </button>
      )}

      {open && (
        <div className={`${s.pop} ${state === 'locked' ? s.popLocked : state === 'done' ? s.popDone : ''}`} role="dialog" aria-label={stop.title}>
          {stop.kind === 'lesson' ? <>
            <small className={s.popKicker}>Lesson {lessonNo} of {total}</small>
            <h3>{stop.title}</h3>
            <p>{state === 'locked' ? `${stop.note}. Max is still building this one, and it opens here when it’s ready.` : stop.note}</p>
            {state === 'done' && result && <div className={s.popStats}><span><Bolt size={18} /> {result.xp} XP</span><span>{result.accuracy}% right first time</span></div>}
            {state === 'current' && <Link href={`/learn/${stop.id}`} className={s.popBtn} onClick={() => sfx.tap()}>Start <b>+15 XP</b></Link>}
            {state === 'done' && <Link href={`/learn/${stop.id}`} className={s.popBtn} onClick={() => sfx.tap()}>Practise again</Link>}
            {state === 'locked' && <span className={`${s.popBtn} ${s.popBtnOff}`}><Lock size={16} /> Coming soon</span>}
          </> : <>
            <h3>{stop.title}</h3>
            <p>{stop.kind === 'chest'
              ? 'A surprise for finishing the lessons above it. It unlocks once those lessons are out.'
              : `Finish every lesson in Unit ${unit.n} to earn this badge.`}</p>
            <span className={`${s.popBtn} ${s.popBtnOff}`}><Lock size={16} /> Locked</span>
          </>}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- right column */
function Stats({ streak, on, xp, level }: { streak: number; on: boolean; xp: number; level: number }) {
  return (
    <div className={s.stats}>
      <span className={s.stat} title="Electronics course"><Course size={24} /></span>
      <span className={`${s.stat} ${s.statStreak} ${on ? '' : s.statOff}`} title={`${streak} day streak`}><Flame on={on} /><b>{streak}</b></span>
      <span className={`${s.stat} ${s.statXp}`} title={`${xp} XP`}><Bolt /><b>{xp}</b></span>
      <span className={`${s.stat} ${s.statLevel}`} title={`Maker level ${level}`}><Medal level={level} /><b>Lv {level}</b></span>
    </div>
  );
}

function StreakCard({ learner, day, streak, on }: { learner: Learner; day: string | null; streak: number; on: boolean }) {
  const days = day ? week(learner, day) : week(learner);
  const goal = learner.streak.goal;
  return (
    <section className={`${s.card} ${s.streakCard} ${on ? s.streakOn : ''}`}>
      <div className={s.streakTop}>
        <div>
          <h3><b>{streak}</b> day streak</h3>
          <p>{on ? 'You’ve practised today. See you tomorrow!' : streak > 0 ? 'Do a lesson today to keep it going.' : 'Do a lesson to start a new streak.'}</p>
        </div>
        <Flame on={on || streak > 0} size={54} />
      </div>
      <ol className={s.week} aria-label="This week">
        {days.map(d => (
          <li key={d.date} className={`${d.done ? s.dayDone : ''} ${d.today ? s.dayToday : ''} ${d.future ? s.dayFuture : ''}`}>
            <small>{d.letter}</small>
            <span aria-label={`${d.date}${d.done ? ', practised' : ''}`}>{d.done && <Check size={16} />}</span>
          </li>
        ))}
      </ol>
      {goal && (
        <div className={s.goal}>
          <span>Goal: {goal} days</span>
          <div className={s.bar}><i style={{ width: `${Math.min(100, (streak / goal) * 100)}%` }} /></div>
          <b>{Math.min(streak, goal)}/{goal}</b>
        </div>
      )}
    </section>
  );
}

function Quests({ learner, day, on }: { learner: Learner; day: string | null; on: boolean }) {
  const [left, setLeft] = useState('');
  useEffect(() => {
    const tick = () => { const n = new Date(), end = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1); const h = Math.floor((+end - +n) / 3.6e6); setLeft(h > 0 ? `${h} h left` : `${Math.ceil((+end - +n) / 6e4)} min left`); };
    tick(); const t = setInterval(tick, 60_000); return () => clearInterval(t);
  }, []);
  // XP earned today, from lessons finished today (the learner's own date)
  const xpToday = day ? Object.values(learner.lessons).filter(r => r.at && localDay(r.at) === day).reduce((n, r) => n + r.xp, 0) : 0;
  const quests = [
    { icon: <Bolt size={34} />, title: `Earn ${DAILY_XP} XP`, have: Math.min(DAILY_XP, xpToday), need: DAILY_XP },
    { icon: <Flame on size={34} />, title: 'Practise one lesson', have: on ? 1 : 0, need: 1 },
  ];
  return (
    <section className={s.card}>
      <div className={s.cardHead}><h3>Daily quests</h3><small>{left}</small></div>
      <ul className={s.quests}>
        {quests.map(q => (
          <li key={q.title}>
            <span className={s.questIcon}>{q.icon}</span>
            <div className={s.questBody}>
              <b>{q.title}</b>
              <div className={`${s.bar} ${s.barQuest}`}><i style={{ width: `${(q.have / q.need) * 100}%` }} /><span>{q.have} / {q.need}</span></div>
            </div>
            <span className={`${s.questPrize} ${q.have >= q.need ? s.questPrizeOn : ''}`}><Nav name="quests" size={34} /></span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const localDay = (iso: string) => { const d = new Date(iso); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

function LeaguesCard() {
  return (
    <section className={s.card}>
      <div className={s.cardHead}><h3>Leagues are coming!</h3></div>
      <div className={s.league}>
        <span className={s.leagueBadge}><Nav name="leagues" size={52} /><span className={s.leagueLock}><Lock size={16} /></span></span>
        <p>Soon you’ll climb eight weekly leagues against learners like you. Every bit of XP you earn now gives you a head start.</p>
      </div>
    </section>
  );
}

function Footer() {
  const links = [
    { label: 'About', href: HOME_HREF },
    { label: 'Lab on Wheels', href: LINKS.site },
    { label: 'Simulator', href: '/simulator' },
    { label: 'Careers', href: LINKS.careers },
    { label: 'Terms', href: LINKS.terms },
    { label: 'Privacy', href: LINKS.privacy },
  ].filter(l => l.href);
  return <nav className={s.footer} aria-label="StemGrid">{links.map(l => <a key={l.label} href={l.href}>{l.label}</a>)}</nav>;
}

/* ---------------------------------------------------------------- guidebook */
const GUIDE: Record<number, { icon: IconName; title: string; note: string }[]> = {
  1: [
    { icon: 'battery', title: 'The battery gives the push', note: 'Electricity leaves from one end, goes round, and comes back to the other.' },
    { icon: 'led', title: 'An LED turns current into light', note: 'It only works one way round: the long leg goes towards +.' },
    { icon: 'resistor', title: 'A resistor protects the LED', note: 'It slows the current so the LED doesn’t burn out. Pop!' },
    { icon: 'compass', title: 'A circuit is a closed loop', note: 'Any gap, like an open switch, and the current stops.' },
  ],
};

function Guidebook({ unit, onClose }: { unit: Unit; onClose: () => void }) {
  const ideas = GUIDE[unit.n];
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [onClose]);
  return (
    <div className={s.modalBack} onClick={onClose}>
      <div className={s.modal} data-tone={unit.tone} role="dialog" aria-modal="true" aria-labelledby="guide-h" onClick={e => e.stopPropagation()}>
        <div className={s.modalHead}>
          <small>Unit {unit.n} guide</small>
          <h2 id="guide-h">{unit.title}</h2>
          <button type="button" className={s.modalX} aria-label="Close" onClick={onClose}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
          </button>
        </div>
        {ideas ? (
          <ul className={s.ideas}>
            {ideas.map(it => <li key={it.title}><Icon name={it.icon} size={44} /><div><b>{it.title}</b><p>{it.note}</p></div></li>)}
          </ul>
        ) : (
          <p className={s.modalEmpty}>This unit’s guide arrives with its lessons. {unit.blurb}, coming soon!</p>
        )}
        <button type="button" className={`${o.btn} ${o.btn_primary} ${s.modalBtn}`} onClick={onClose}>Got it</button>
      </div>
    </div>
  );
}
