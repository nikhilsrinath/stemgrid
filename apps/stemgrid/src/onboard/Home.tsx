'use client';

/* The guest's home: their lessons laid out as a live circuit board. A battery (their XP, charging towards the next
   Maker level) feeds a copper trace that runs through each lesson's part. Current flows up to the next lesson and
   waits there. Every part can be played with: the finished LED glows, the next lesson's push button closes the
   circuit while held (current runs on to lesson 3), and lesson 3's knob dims and brightens its own LED. Tapping a
   part opens a card with what it is and what to do next. */

import Link from 'next/link';
import { isParked } from '@/lib/parked';
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { FIRST_LESSON, liveStreak, week, xpAt, xpToNext, type Learner } from '@/lib/learner';
import type { Mood } from './stage';
import { MaxSpot, Say } from './Max';
import { sfx } from './sound';
import { BottomBar, Button, Frame, TopBar } from './ui';
import o from './onboard.module.css';
import h from './home.module.css';

const W = 340, H = 720;
type Id = 'battery' | 'l1' | 'l2' | 'l3' | 'goal';
const ORDER: Id[] = ['battery', 'l1', 'l2', 'l3', 'goal'];
const AT: Record<Id, { x: number; y: number }> = {
  battery: { x: 170, y: 56 }, l1: { x: 96, y: 200 }, l2: { x: 244, y: 352 }, l3: { x: 96, y: 504 }, goal: { x: 170, y: 640 },
};
const LESSONS = {
  l1: { n: 1, title: 'Your first circuit', note: 'Battery, LED and wire' },
  l2: { n: 2, title: 'Push the button', note: 'Make your LED light only when you press' },
  l3: { n: 3, title: 'Brighter and dimmer', note: 'What different resistors do' },
} as const;

/* a PCB-style trace: straight down, a 45° run across, straight down again; returns the path and its two bends */
function trace(a: { x: number; y: number }, b: { x: number; y: number }) {
  const d = Math.max(0, (b.y - a.y - Math.abs(b.x - a.x)) / 2);
  return { d: `M${a.x} ${a.y} V${a.y + d} L${b.x} ${b.y - d} V${b.y}`, bends: [[a.x, a.y + d], [b.x, b.y - d]] };
}
const TRACES = ORDER.slice(0, -1).map((id, i) => trace(AT[id], AT[ORDER[i + 1]]));

const ohms = (v: number) => { const r = 10000 * 0.01 ** v; return r >= 1000 ? `${(r / 1000).toFixed(1)} kΩ` : `${Math.round(r)} Ω`; };

export function Home({ learner, onCreate, onRedo }: { learner: Learner; onCreate: () => void; onRedo: () => void }) {
  const uid = useId().replace(/:/g, '');
  const streak = liveStreak(learner), days = week(learner);
  const back = learner.streak.last !== null && streak === 0;
  const done1 = !!learner.lessons[FIRST_LESSON], result = learner.lessons[FIRST_LESSON];
  const reach = done1 ? 2 : 1;                                  // the node in ORDER the current reaches and waits at
  const level = Math.max(1, learner.level), toNext = Math.max(0, xpAt(level + 1) - learner.xp);
  const charge = Math.min(1, Math.max(0.04, (learner.xp - xpAt(level)) / xpToNext(level)));

  const idle = back ? 'Welcome back! Your streak went out, but one lesson lights it again.'
    : done1 ? 'Look, your circuit is live! Press the next part, or save your progress to start lesson 2.' : 'Ready when you are! Tap your first lesson to start.';
  const [line, setLine] = useState<{ text: string; mood: Mood }>({ text: idle, mood: back ? 'happy' : 'wave' });
  const said = useRef(new Set<string>());
  const say = (key: string, text: string, mood: Mood) => { if (said.current.has(key)) return; said.current.add(key); setLine({ text, mood }); };

  const [open, setOpen] = useState<Id | null>(null);
  const [pressed, setPressed] = useState(false);
  const [presses, setPresses] = useState(0);
  const [knob, setKnob] = useState(0.6);
  const board = useRef<HTMLDivElement>(null);
  const [wideScreen, setWide] = useState(false);
  useEffect(() => { const m = matchMedia('(min-width: 900px)'); const on = () => setWide(m.matches); on(); m.addEventListener('change', on); return () => m.removeEventListener('change', on); }, []);
  const toggle = (id: Id) => { setOpen(cur => (cur === id ? null : id)); };

  // bring an opened card into view (it can open below the fold), clear of the bottom bar
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => document.querySelector('[data-pop]')?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), 60);
    return () => clearTimeout(t);
  }, [open]);

  // close the card on a tap outside the board's parts, or Escape
  useEffect(() => {
    if (!open) return;
    const down = (e: globalThis.PointerEvent) => { if (!(e.target as HTMLElement).closest('[data-part], [data-pop]')) setOpen(null); };
    const key = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
    addEventListener('pointerdown', down); addEventListener('keydown', key);
    return () => { removeEventListener('pointerdown', down); removeEventListener('keydown', key); };
  }, [open]);

  /* lesson 2's push button: held = circuit closed */
  const press = (on: boolean) => {
    if (on === pressed) return;
    setPressed(on);
    if (on) {
      sfx.click(); sfx.zap(); setPresses(p => p + 1);
      say('press', 'Click! Pressing closes the circuit, so the current flows on. In lesson 2 you wire one up yourself.', 'excited');
    } else sfx.unclick();
  };

  /* lesson 3's knob: drag round it, or arrow keys */
  const drag = useRef<{ moved: boolean; last: number } | null>(null);
  const knobEl = useRef<HTMLButtonElement>(null);
  const turnTo = (v: number) => {
    const c = Math.min(1, Math.max(0, v));
    setKnob(prev => { if (Math.floor(prev * 20) !== Math.floor(c * 20)) sfx.tick(); return c; });
    say('knob', 'Less resistance, more light. Lesson 3 shows you why resistors work like this.', 'curious');
  };
  const angleAt = (e: PointerEvent) => {
    const r = knobEl.current!.getBoundingClientRect();
    const deg = (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
    return (Math.min(135, Math.max(-135, deg)) + 135) / 270;
  };
  const knobDown = (e: PointerEvent<HTMLButtonElement>) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { moved: false, last: angleAt(e) }; };
  const knobMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current; if (!d) return;
    const v = angleAt(e);
    if (!d.moved && Math.abs(v - d.last) < 0.04) return;
    d.moved = true; d.last = v; turnTo(v);
  };
  const knobUp = () => { const d = drag.current; drag.current = null; if (d && !d.moved) { sfx.pick(); toggle('l3'); } };
  const knobKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowRight: 0.05, ArrowUp: 0.05, ArrowLeft: -0.05, ArrowDown: -0.05, PageUp: 0.2, PageDown: -0.2 }[e.key];
    if (step) { e.preventDefault(); turnTo(knob + step); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle('l3'); }
  };

  const lit = (i: number) => i + 1 <= reach || (i === 2 && reach === 2 && pressed);
  const DRAW = 0.55;                                           // seconds per trace in the power-up on arrival

  return (
    <Frame top={<TopBar />} bottom={
      <BottomBar left={isParked('/simulator') ? undefined : <Link href="/simulator" className={`${o.linkBtn} ${h.simWide}`}>Or play in the free simulator</Link>}>
        <Button primary onClick={onCreate}>Save and continue</Button>
      </BottomBar>
    } wide>
      <div className={h.layout}>
      <aside className={h.side}>
      <div className={h.hud}>
        <div className={h.chip} title="Day streak">
          <span className={h.flame} aria-hidden="true">🔥</span><b>{streak}</b><span className={h.chipSub}>day streak</span>
          <span className={h.leds} role="img" aria-label={`This week: ${days.filter(d => d.done).length} of 7 days`}>
            {days.map(d => <i key={d.date} title={d.letter} className={`${h.led} ${d.done ? h.ledOn : ''} ${d.today ? h.ledToday : ''}`} />)}
          </span>
        </div>
        <div className={h.chip} title="Maker level"><span aria-hidden="true">🏅</span><b>Maker level {level}</b></div>
      </div>

      <div className={`${o.ask2} ${h.ask}`}>
        <MaxSpot size={wideScreen ? 150 : 110} />
        <Say text={line.text} mood={line.mood} />
      </div>
      </aside>

      <div className={h.boardWrap}>
        <div className={h.board} ref={board} style={{ width: W, height: H }}>
          <svg className={h.traces} width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            <defs>
              {TRACES.map((t, i) => <path key={i} id={`${uid}t${i}`} d={t.d} />)}
            </defs>
            {TRACES.map((t, i) => <path key={i} d={t.d} className={`${h.tr} ${h.trBase}`} />)}
            {TRACES.map((t, i) => {
              const on = lit(i), live = i + 1 <= reach;
              const style = live ? { animationDelay: `${i * DRAW}s`, animationDuration: `${DRAW}s` } : undefined;
              return (
                <g key={i} className={`${h.trLit} ${live ? h.trDraw : on ? h.trOn : h.trOff}`}>
                  <path d={t.d} pathLength={1} className={`${h.tr} ${h.trCopper}`} style={style} />
                  <path d={t.d} pathLength={1} className={`${h.tr} ${h.trShine}`} style={style} />
                </g>
              );
            })}
            {TRACES.flatMap((t, i) => t.bends.map(([x, y], k) => <circle key={`${i}${k}`} cx={x} cy={y} r={6} className={`${h.via} ${lit(i) ? h.viaLit : ''}`} />))}
            {TRACES.map((_, i) => lit(i) && (
              <g key={`e${i}${i === 2 ? presses : ''}`} className={h.electrons}>
                {[0, 1, 2].map(k => {
                  const dur = 1.5, start = i + 1 <= reach ? (i + 1) * DRAW : 0;
                  return (
                    <circle key={k} r={3.6} className={h.electron} opacity={0}>
                      <set attributeName="opacity" to="1" begin={`${start + (k * dur) / 3}s`} />
                      <animateMotion dur={`${dur}s`} begin={`${start + (k * dur) / 3}s`} repeatCount="indefinite" fill="freeze">
                        <mpath href={`#${uid}t${i}`} />
                      </animateMotion>
                    </circle>
                  );
                })}
              </g>
            ))}
          </svg>

          {/* battery: the learner's XP as charge */}
          <div className={h.node} style={{ left: AT.battery.x, top: AT.battery.y }}>
            <button type="button" data-part className={h.battery} aria-label={`${learner.xp} XP. ${toNext} XP to Maker level ${level + 1}`}
              aria-expanded={open === 'battery'} onClick={() => { sfx.pick(); toggle('battery'); }}>
              <span className={h.charge} style={{ width: `${charge * 100}%` }} />
              <span className={h.batteryText}>{learner.xp} XP</span>
            </button>
            <span className={`${h.label} ${h.labelR} ${h.labelSmall}`}>{toNext} XP to level {level + 1}</span>
          </div>

          {/* lesson 1: an LED, lit once the lesson is done */}
          <div className={h.node} style={{ left: AT.l1.x, top: AT.l1.y }}>
            <button type="button" data-part aria-expanded={open === 'l1'} aria-label={`Lesson 1, ${LESSONS.l1.title}${done1 ? ', done' : ''}`}
              className={`${h.pad} ${done1 ? h.padDone : h.padNext}`} onClick={() => { sfx.pick(); toggle('l1'); if (done1) say('l1', 'You built this one! Your LED is still glowing. Practise it again any time.', 'love'); }}>
              <Led lit={done1} delay={DRAW} />
              {done1 && <span className={h.tick} aria-hidden="true">✓</span>}
            </button>
            {!done1 && <span className={h.nextTag}>Start</span>}
            <Label id="l1" side="R" />
          </div>

          {/* lesson 2: a push button that really closes the circuit */}
          <div className={h.node} style={{ left: AT.l2.x, top: AT.l2.y }}>
            <button type="button" data-part aria-expanded={open === 'l2'} aria-label={`Lesson 2, ${LESSONS.l2.title}. Hold to press the button`}
              className={`${h.pad} ${done1 ? h.padNext : ''} ${pressed ? h.padPressed : ''}`}
              onPointerDown={() => press(true)} onPointerUp={() => press(false)} onPointerLeave={() => press(false)} onPointerCancel={() => press(false)}
              onKeyDown={e => { if (e.key === ' ' && !e.repeat) press(true); }} onKeyUp={e => { if (e.key === ' ') press(false); }}
              onClick={() => toggle('l2')}>
              <PushButton down={pressed} />
              <span className={h.lock} aria-hidden="true"><LockIcon /></span>
              {presses > 0 && <Sparks key={presses} />}
            </button>
            <span className={`${h.stub} ${h.stubR}`} aria-hidden="true" />
            <span className={`${h.mini} ${h.miniR}`} style={{ ['--b' as string]: pressed ? 1 : 0 }} aria-hidden="true" />
            {done1 && <span className={h.nextTag}>Next</span>}
            <Label id="l2" side="L" />
          </div>

          {/* lesson 3: a knob that dims its own LED */}
          <div className={h.node} style={{ left: AT.l3.x, top: AT.l3.y }}>
            <button type="button" ref={knobEl} data-part role="slider" aria-label={`Lesson 3, ${LESSONS.l3.title}. Turn the knob`}
              aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(knob * 100)} aria-valuetext={`${ohms(knob)} resistance`}
              aria-expanded={open === 'l3'} className={`${h.pad} ${h.padKnob}`}
              onPointerDown={knobDown} onPointerMove={knobMove} onPointerUp={knobUp} onPointerCancel={() => { drag.current = null; }} onKeyDown={knobKey}>
              <Knob v={knob} />
              <span className={h.lock} aria-hidden="true"><LockIcon /></span>
            </button>
            <span className={`${h.stub} ${h.stubL}`} aria-hidden="true" />
            <span className={`${h.mini} ${h.miniL}`} style={{ ['--b' as string]: knob ** 1.4 }} aria-hidden="true" />
            <Label id="l3" side="R" extra={<span className={h.ohms}>{ohms(knob)}</span>} />
          </div>

          {/* the goal: the next Maker level */}
          <div className={h.node} style={{ left: AT.goal.x, top: AT.goal.y }}>
            <button type="button" data-part aria-expanded={open === 'goal'} aria-label={`Maker level ${level + 1}`} className={h.goal}
              onClick={() => { sfx.pick(); toggle('goal'); }}>
              <span>{level + 1}</span>
            </button>
            <span className={`${h.label} ${h.labelBelow}`}><b>Maker level {level + 1}</b></span>
          </div>

          {open && (
            <Pop at={AT[open]} onClose={() => setOpen(null)}>
              {open === 'battery' && <>
                <h3>{learner.xp} XP charged</h3>
                <p>Every lesson charges you up. {toNext} more XP and you reach Maker level {level + 1}.</p>
              </>}
              {open === 'l1' && <>
                <h3>Lesson 1: {LESSONS.l1.title}</h3>
                <p>{LESSONS.l1.note}</p>
                {result && <div className={h.popStats}><span>+{result.xp} XP</span><span>{result.accuracy}% right</span></div>}
                <Button kind={done1 ? 'blue' : 'primary'} onClick={onRedo}>{done1 ? 'Practise again' : 'Start lesson'}</Button>
              </>}
              {open === 'l2' && <>
                <h3>Lesson 2: {LESSONS.l2.title}</h3>
                <p>{LESSONS.l2.note}. Save your progress to start it.</p>
                <Button onClick={onCreate}>Save and start</Button>
              </>}
              {open === 'l3' && <>
                <h3>Lesson 3: {LESSONS.l3.title}</h3>
                <p>{LESSONS.l3.note}. It opens after lesson 2. Turn the knob to get a feel for it.</p>
              </>}
              {open === 'goal' && <>
                <h3>Maker level {level + 1}</h3>
                <p>Reach {xpAt(level + 1)} XP to level up. You have {learner.xp}, so {toNext} to go.</p>
              </>}
            </Pop>
          )}
        </div>
        {!isParked('/simulator') && <Link href="/simulator" className={`${o.linkBtn} ${h.simNarrow}`}>Or play in the free simulator</Link>}
      </div>
      </div>
    </Frame>
  );
}

function Label({ id, side, extra }: { id: 'l1' | 'l2' | 'l3'; side: 'L' | 'R'; extra?: React.ReactNode }) {
  const l = LESSONS[id];
  return (
    <span className={`${h.label} ${side === 'L' ? h.labelL : h.labelR}`}>
      <small>Lesson {l.n}</small><b>{l.title}</b>{extra}
    </span>
  );
}

function Pop({ at, children, onClose }: { at: { x: number; y: number }; children: React.ReactNode; onClose: () => void }) {
  const w = 268, left = Math.min(W - w, Math.max(0, at.x - w / 2));
  return (
    <div className={h.pop} data-pop role="dialog" style={{ left, top: at.y + 64, width: w, ['--ax' as string]: `${at.x - left}px` }}>
      <button type="button" className={h.popX} aria-label="Close" onClick={onClose}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
      </button>
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------- the parts, drawn */
function Led({ lit, delay }: { lit: boolean; delay: number }) {
  return (
    <svg viewBox="0 0 60 76" className={`${h.ledPart} ${lit ? h.ledLit : ''}`} style={{ animationDelay: `${delay}s` }} aria-hidden="true">
      <defs>
        <radialGradient id="ledDome" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#ffd9d9" /><stop offset=".45" stopColor="#ff4148" /><stop offset="1" stopColor="#c20d16" /></radialGradient>
      </defs>
      <path d="M24 58v16M36 58v12" stroke="#a7a7b0" strokeWidth="3" strokeLinecap="round" />
      <rect x="11" y="52" width="38" height="7" rx="2.5" fill="#c20d16" />
      <path d="M15 53V27a15 15 0 0 1 30 0v26z" fill="url(#ledDome)" />
      <path d="M21 27a9 9 0 0 1 6-8.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".75" />
    </svg>
  );
}

function PushButton({ down }: { down: boolean }) {
  return (
    <svg viewBox="0 0 60 60" className={h.pushPart} aria-hidden="true">
      <path d="M4 18h6M4 42h6M50 18h6M50 42h6" stroke="#a7a7b0" strokeWidth="3" strokeLinecap="round" />
      <rect x="9" y="9" width="42" height="42" rx="7" fill="#2f2f36" />
      {[[15, 15], [45, 15], [15, 45], [45, 45]].map(([x, y]) => <circle key={x * 100 + y} cx={x} cy={y} r="2.4" fill="#55555e" />)}
      <circle cx="30" cy="30" r="14" fill="#1d1d22" />
      <g className={h.cap} style={{ transform: down ? 'scale(.86)' : undefined }}>
        <circle cx="30" cy="30" r="12" fill={down ? '#b20912' : '#e3121b'} />
        <path d="M23 26a8 8 0 0 1 6-5" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity={down ? 0.25 : 0.6} />
      </g>
    </svg>
  );
}

function Knob({ v }: { v: number }) {
  return (
    <svg viewBox="0 0 60 60" className={h.knobPart} aria-hidden="true">
      <path d="M12 47a24 24 0 1 1 36 0" stroke="#ececf0" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M12 47a24 24 0 1 1 36 0" stroke="#ffb020" strokeWidth="4" strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={`${v} 1`} />
      <circle cx="30" cy="30" r="17" fill="#3a3a42" />
      <circle cx="30" cy="30" r="17" fill="none" stroke="#55555e" strokeWidth="3" strokeDasharray="2 3" />
      <g style={{ transform: `rotate(${v * 270 - 135}deg)`, transformOrigin: '30px 30px' }}>
        <circle cx="30" cy="30" r="12" fill="#ececf0" />
        <path d="M30 21v7" stroke="#e3121b" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function LockIcon() {
  return <svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" stroke="currentColor" strokeWidth="2.4" fill="none" /></svg>;
}

function Sparks() {
  return (
    <span className={h.sparks} aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => <i key={i} style={{ ['--a' as string]: `${i * 36 + (i % 2) * 14}deg`, ['--d' as string]: `${46 + (i % 3) * 10}px` }} />)}
    </span>
  );
}
