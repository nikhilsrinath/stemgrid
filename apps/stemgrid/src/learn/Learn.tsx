'use client';

/* The learner's home (/learn), where every signed-in learner lands. Deep space, and one thing to look at: the next
   step. Three columns:
   - left: the command deck (Shell): the nav, and a beacon saying which universe you're in
   - centre: the universe's name, then one card: its planet with Max beside it, the next lesson and a big Start button,
     and under it the universe's stops on one straight track (tap one to bring it into the card)
   - right: streak, hearts, Sparks and Maker level, then the streak card (this week, and today's one job) and the level card
   Hearts: a new lesson costs one, taken when Start is pressed (startLesson, while Max flies in). With none left, Start
   opens the hearts sheet instead (buy one for Sparks, or wait for tomorrow's 3); so does the hearts stat, and so does
   a lesson link opened with none left (the lesson page sends it back here with ?hearts=0).
   Only lessons marked live in course.ts can be played; the rest are locked and "coming soon". Progress comes from the
   learner_progress row (src/lib/learner.ts `fromRow`). Days are the learner's own local dates, so anything that
   depends on today waits for the browser (the first render uses the saved values). */

import Link from 'next/link';
import { isParked } from '@/lib/parked';
import type { ParentStatus } from '@/lib/parent';
import { useRouter } from 'next/navigation';
import { createPortal } from 'react-dom';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type MouseEvent, type ReactNode, type RefObject } from 'react';
import { FREEZE_PRICE, HEART_PRICE, HEARTS_BUY_DAY, HEARTS_DAY, HEARTS_MAX, LESSON_SPARKS, PERFECT_SPARKS, heartDue, liveHearts, liveStreak, timeZone, today, week, xpAt, xpToNext, type Learner } from '@/lib/learner';
import { startLesson, type StartResult } from '@/app/(app)/learn/actions';
import { buyItem } from '@/app/(app)/marketplace/actions';
import { LINKS } from '@/lib/links';
import { MaxProvider, MaxSpot, useMax } from '@/onboard/Max';
import { sfx } from '@/onboard/sound';
import { loadOnboard, type Mood, type Ride, type RideEvent, type Skate, type SkateEvent } from '@/onboard/stage';
import { Icon } from '@/onboard/icons';
import BrandLogo from '@/ui/BrandLogo';
import { Freeze, Heart, Spark } from '@/market/icons';
import o from '@/onboard/onboard.module.css';
import { PROLOGUE, type AtlasEntry, type Course as CourseMap, type Glyph, type Universe } from './course';
import { Check, Flame, GlyphIcon, Lock, Medal } from './art';
import Planet from './Planet';
import { BigPlanet, PartProp } from './World';
import Shell from './Shell';
import { useStanding, type State } from './standing';
import { useFreshOnReturn } from './fresh';
import { covered, uncover } from './veil';
import s from './learn.module.css';

/** A stop as the card shows it: the Prologue, a lesson or the ending project. */
type Step = { id: string; title: string; glyph: Glyph; kind: 'prologue' | 'lesson' | 'project'; n: number };

const themeVars = (u: Universe) => ({ '--tone': u.theme.c, '--tone-dk': u.theme.dk, '--tone-2': u.theme.c2, '--tone-ink': u.theme.ink }) as CSSProperties;

/** `course` is the map from the database (src/learn/content.ts). `look`: the universe to open on (?u=<n>, from the
    Universes map), any published one, so a learner can look ahead at one they haven't reached (its lessons locked). */
export default function Learn({ learner, name, avatarUrl, course, outOfHearts, parent = null, look = null }: {
  learner: Learner; name: string; avatarUrl: string | null; course: CourseMap; outOfHearts?: boolean; parent?: ParentStatus; look?: number | null;
}) {
  const { universes: UNIVERSES, atlas: ATLAS } = course;
  const [day, setDay] = useState<string | null>(null);
  useEffect(() => setDay(today()), []);

  const streak = day ? liveStreak(learner, day) : learner.streak.count;
  const practisedToday = !!day && learner.streak.last === day;
  const level = Math.max(1, learner.level);

  // hearts as they stand today (a new day tops them up); a heart bought here updates them without a reload
  const [wallet, setWallet] = useState<{ hearts: number; bought: number; sparks: number } | null>(null);
  const live = day ? liveHearts(learner, day) : learner.hearts;
  const hearts = wallet?.hearts ?? live.count, heartsBought = wallet?.bought ?? live.bought, sparks = wallet?.sparks ?? learner.sparks;
  // the sheet each stat opens (hearts also opens when Start finds none left)
  const [sheet, setSheet] = useState<Sheet | null>(outOfHearts ? 'hearts' : null);
  const openSheet = (k: Sheet) => { sfx.tap(); setSheet(k); };
  // a sheet's "play a lesson": close it and bring Start into view, focused
  const playNow = () => {
    setSheet(null); setPicked(null);
    setTimeout(() => {                                // after the card has re-rendered with the next lesson
      const go = document.querySelector<HTMLElement>('[data-start]');
      go?.scrollIntoView({ behavior: 'smooth', block: 'center' }); go?.focus({ preventScroll: true });
    }, 60);
  };

  // where the learner stands: every stop's state and the universe they are in (shared with the Universes map)
  const { states, current, resume, open, ahead, before, done, home, entered } = useStanding(course, learner.lessons);
  const firstLoad = useFirstLoad();
  useFreshOnReturn();
  // the learner can look at any published universe: back at the ones before theirs (arrows beside the planet; Max
  // skates there and back), or ahead from the Universes map, its lessons locked ("Finish … first")
  const [view, setView] = useState<number | null>(look != null && look !== home.n ? look : null);
  const u = UNIVERSES.find(v => v.n === view) ?? home;
  // the arrows go between the first universe and the furthest of their own and the one in view
  const reached = UNIVERSES.slice(0, Math.max(UNIVERSES.indexOf(home), UNIVERSES.indexOf(u)) + 1);
  // a refresh keeps the universe the learner went to; a new visit opens their own (see VIEW below)
  const [restored, setRestored] = useState(false);
  useEffect(() => {
    if (look != null) {   // from the map: remember it like an arrow's, and tidy ?u= out of the address
      if (look !== home.n && UNIVERSES.some(v => v.n === look)) keepView(look); else forgetView();
      const url = new URL(location.href); url.searchParams.delete('u'); history.replaceState(history.state, '', url);
    } else {
      const n = readView();
      if (n != null && n !== home.n && UNIVERSES.some(v => v.n === n)) setView(n); else forgetView();
    }
    setRestored(true);
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps -- once, on load
  useEffect(() => { if (restored) delete document.documentElement.dataset.sgView; }, [restored]);
  const away = u !== home;
  const here = away ? null : done;               // the universe complete card shows only on the learner's own universe
  const at = reached.indexOf(u);
  const back = at > 0 ? reached[at - 1] : null, forth = at >= 0 && at < reached.length - 1 ? reached[at + 1] : null;
  // a universe past the learner's own that they haven't started: its lessons wait until the one before it is finished
  const gate = !open.has(u.n) && UNIVERSES.indexOf(u) > UNIVERSES.indexOf(home) ? UNIVERSES[UNIVERSES.indexOf(u) - 1] ?? null : null;
  // where Next universe goes: the next one you can play in, else the next planned one (coming soon)
  const after = done && (done === before ? ahead : UNIVERSES.find(v => v.n > done.n && v.stops.some(st => st.live)) ?? null);
  const coming = done && !after ? ATLAS.find(a => a.n > done.n) ?? null : null;
  const total = u.stops.filter(st => st.kind === 'lesson').length;
  const lit = u.stops.filter(st => st.kind === 'lesson' && states.get(st.id) === 'done').length;

  const steps = useMemo((): Step[] => {
    let n = 0;
    return u.stops.map(st => ({ id: st.id, title: st.title, glyph: st.glyph, kind: st.kind, n: st.kind === 'lesson' ? ++n : 0 }));
  }, [u]);
  // the track is lit from the first stop up to the current one (or the last one done)
  const reach = Math.max(0, steps.reduce((r, m, i) => (states.get(m.id) !== 'locked' ? i : r), -1));
  const prologue: Step = { id: PROLOGUE.id, title: PROLOGUE.title, glyph: 'led', kind: 'prologue', n: 0 };

  // the card shows where this universe carries on from (standing.ts `resume`): its first lesson not done, never lesson 1
  // while one is left to do (the Prologue first, on their own universe, if it's still to do); in a finished universe it
  // shows the universe complete, until a stop is tapped
  const next = here ? null : !away && current === PROLOGUE.id ? PROLOGUE.id : resume(u) ?? PROLOGUE.id;
  const [picked, setPicked] = useState<string | null>(null);
  const selId = picked ?? next;
  const sel = selId === PROLOGUE.id ? prologue : steps.find(m => m.id === selId) ?? steps[0] ?? prologue;
  const pick = (id: string) => { sfx.pick(); setPicked(id === next || id === picked ? null : id); };

  // he stands still here (owner's request, 16 Dec 2026: no looping hops); a tap on him plays a random emote (guide-stage.js)
  const mood: Mood = gate ? 'curious' : 'happy';
  const [arrived, setArrived] = useState(0);         // bumps when Max skates into a new universe: the page plays its arrival
  const skate = useRef<SkateTo | null>(null);
  const [guide, setGuide] = useState<Universe | null>(null);
  const uHead = useRef<HTMLElement>(null);
  // what the planet is about: shows while the pointer is over Max, his part or the planet; a tap toggles it on a phone
  const aboutCard = useRef<HTMLDivElement>(null);
  const [about, setAbout] = useAbout(aboutCard);
  useEffect(() => setAbout(false), [u, setAbout]);
  // a lesson is waiting on the card, so a sheet can send them to Start
  const canPlay = !here && next != null && states.get(next) === 'current';
  const stats = <Stats streak={streak} on={practisedToday} hearts={hearts} sparks={sparks} xp={learner.xp} level={level} onOpen={openSheet} />;

  return (<>
    {firstLoad && <script dangerouslySetInnerHTML={{ __html: VIEW_GATE }} />}
    <Shell name={name} avatarUrl={avatarUrl} active="/learn" space
      where={{ n: u.n, world: u.world, part: u.part, theme: u.theme, lit, total }}>
      <MaxProvider screen="learn" character={learner.buddy}>
        <MaxMood mood={mood} />
        <MaxTaps />
        <Landing onLand={() => setArrived(a => a + 1)} />
        <SkateLayer bind={skate} onEnter={n => {
          if (n > entered.n) entered.set(n);
          const went = n !== home.n && UNIVERSES.some(v => v.n === n) ? n : null;
          setView(went);
          if (went == null) forgetView(); else keepView(went);
          setPicked(null); setArrived(a => a + 1);
        }} />
        {/* narrower screens: a top bar with the stats (and, on a phone, the logo, as the side nav is a bottom bar there) */}
        <div className={s.mtop}>
          <div className={s.mtopIn}>
            <Link href="/universes" className={s.mlogo} aria-label="StemGrid: all universes"><BrandLogo height={26} /></Link>
            {stats}
          </div>
        </div>

        <PinnedTitle universe={u} total={ATLAS.length} head={uHead} cardHead={uHead} />

        <div className={s.body}>
          <main className={`${s.center} ${arrived ? s.arrive : ''}`} style={themeVars(u)}>
            {parent && (
              <Link href="/profile#parent" className={s.parentNote}>
                {parent.state === 'ask' ? 'Ask a parent to approve your account' : parent.sent ? `Waiting for your parent to approve (${parent.email})` : 'We couldn’t email your parent yet. Send it again'}
                <b aria-hidden="true">›</b>
              </Link>
            )}
            <section className={s.scene} aria-label="Your next step">
              {/* the universe's world fills the bottom of the window, behind the side nav and the dock */}
              <BigPlanet theme={u.theme} lit={lit} className={s.ground} />
              <div className={s.top}>
                <header className={s.uHead} ref={uHead}>
                  <small>Universe {u.n} of {ATLAS.length}</small>
                  <h1 id="universe">{u.world}</h1>
                </header>
                <button type="button" className={s.guideBtn} aria-label={`${u.world} field guide`} title="Field guide" onClick={() => { sfx.tap(); setGuide(u); }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="15" height="18" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M9 8h7M9 12h7M9 16h4M3 7h3M3 12h3M3 17h3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                </button>
                {/* the universe's stops: the lessons to light, tap one to bring it onto the planet */}
                <ol className={s.track} aria-label={`${u.world}: ${lit} of ${total} lessons done`} style={{ '--p': reach / Math.max(1, steps.length - 1) } as CSSProperties}>
                  {steps.map(m => {
                    const st = states.get(m.id)!;
                    const name = `${m.kind === 'project' ? 'Project' : `Lesson ${m.n}`}: ${m.title}`;
                    return (
                      <li key={m.id} className={`${st === 'done' ? s.tDone : st === 'current' ? s.tNow : s.tLocked} ${m.kind === 'project' ? s.tProject : ''}`}>
                        <button type="button" onClick={() => pick(m.id)} aria-pressed={sel.id === m.id} className={sel.id === m.id ? s.tSel : ''} title={name}
                          aria-label={`${name}${st === 'done' ? ', done' : st === 'locked' ? ', locked' : ''}`}>
                          {st === 'done' ? <Check size={20} /> : st === 'locked' ? <Lock size={16} /> : <GlyphIcon glyph={m.glyph} size={22} />}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className={s.stand}>
                {back && <Hop to={back} side="back" home={back === home} onGo={() => skate.current?.(u, back)} />}
                {forth && <Hop to={forth} side="forth" home={forth === home} onGo={() => skate.current?.(u, forth)} />}
                <div className={s.hero}>
                  <span className={s.shadow} aria-hidden="true" />
                  <MaxSpot size={200} className={s.stageMax} />
                  <PartProp part={u.part} theme={u.theme} lit={lit} className={s.prop} />
                </div>
                <About universe={u} open={about} card={aboutCard} onGuide={() => { sfx.tap(); setAbout(false); setGuide(u); }} />
              </div>

              <div className={s.face}>
                {here && !picked
                  ? <Complete universe={u} next={after} coming={coming} first={steps[0]?.id ?? PROLOGUE.id}
                      onNext={() => after && skate.current?.(u, after)} />
                  : <Next step={sel} state={states.get(sel.id)!} total={total} universe={u} gate={gate}
                      due={heartDue(learner, sel.id)} hearts={hearts} onNoHearts={() => setSheet('hearts')} />}
              </div>
            </section>
          </main>

          <aside className={s.right} style={themeVars(u)}>
            <div className={s.statsWide}>{stats}</div>
            <StreakCard learner={learner} day={day} streak={streak} on={practisedToday} />
            <LevelCard xp={learner.xp} level={level} />
            <Footer />
          </aside>
        </div>

        {guide && <FieldGuide universe={guide} onClose={() => setGuide(null)} />}
        {sheet === 'hearts' && <HeartSheet hearts={hearts} bought={heartsBought} sparks={sparks} onBought={setWallet} onClose={() => setSheet(null)} />}
        {sheet === 'streak' && <StreakSheet learner={learner} day={day} streak={streak} on={practisedToday} canPlay={canPlay} onPlay={playNow} onClose={() => setSheet(null)} />}
        {sheet === 'sparks' && <SparksSheet sparks={sparks} onClose={() => setSheet(null)} />}
        {sheet === 'level' && <LevelSheet xp={learner.xp} level={level} canPlay={canPlay} onPlay={playNow} onClose={() => setSheet(null)} />}
      </MaxProvider>
    </Shell>
  </>);
}

/** The universe's name, kept on screen (owner's request, 15 Dec 2026). The big title stays where it is; once it has
    scrolled out of sight (under the top bar, if there is one), a slim bar with the same name slides down and stays
    pinned at the top of the middle column (under the stats bar on narrower screens). Tapping it goes back to the top.
    It sits outside .body, in a row laid out like it, so it stays above Max's layer the way the stats bar does.
    It stands in for `head`, the heading above the card, or on a phone `cardHead`, the name inside the card. */
function PinnedTitle({ universe: u, total, head, cardHead }: { universe: Universe; total: number; head: RefObject<HTMLElement | null>; cardHead: RefObject<HTMLElement | null> }) {
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const phone = matchMedia('(max-width: 720px)');
    let io: IntersectionObserver | null = null;
    const watch = () => {
      io?.disconnect();
      const el = (phone.matches ? cardHead : head).current;
      if (!el) return;
      const stick = parseFloat(getComputedStyle(el).getPropertyValue('--stick')) || 0;
      io = new IntersectionObserver(([e]) => setPinned(!e.isIntersecting && e.boundingClientRect.top < stick), { rootMargin: `-${stick}px 0px 0px 0px` });
      io.observe(el);
    };
    watch();
    phone.addEventListener('change', watch);
    addEventListener('resize', watch);
    return () => { io?.disconnect(); phone.removeEventListener('change', watch); removeEventListener('resize', watch); };
  }, [head, cardHead]);
  const top = () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return (
    <div className={s.pin} aria-hidden={!pinned} style={themeVars(u)}>
      <div className={s.pinCol}><button type="button" className={`${s.pinBar} ${pinned ? s.pinOn : ''}`} tabIndex={pinned ? 0 : -1} onClick={top} aria-label={`${u.world}, universe ${u.n} of ${total}. Back to the top`}>
        <span className={s.pinPlanet} aria-hidden="true"><Planet theme={u.theme} size={34} /></span>
        <small>Universe {u.n} of {total}</small>
        <b>{u.world}</b>
      </button></div>
      <div className={s.pinSpare} />
    </div>
  );
}

/** Max is drawn very big here, so the empty top of his 3D layer reaches over the stops. The layer lets every tap
    through to the page, and a tap that lands on him (not on a button or link) is handed to his canvas, which checks
    it really hit him and plays an emote (guide-stage.js). */
function MaxTaps() {
  useEffect(() => {
    const tap = (e: globalThis.MouseEvent) => {
      if (!e.isTrusted || (e.target instanceof Element && e.target.closest('a, button, [role="dialog"]'))) return;
      const c = document.querySelector<HTMLCanvasElement>(`.${o.maxHost}:not([data-away]) canvas`), r = c?.getBoundingClientRect();
      if (!c || !r || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      c.dispatchEvent(new MouseEvent('click', { clientX: e.clientX, clientY: e.clientY }));
    };
    addEventListener('click', tap);
    return () => removeEventListener('click', tap);
  }, []);
  return <style>{`.${o.maxHost} { pointer-events: none !important; }`}</style>;
}

/** Whether the "about this planet" card is open. With a mouse, it shows while the pointer is over the universe's part
    (PartProp, the battery, LED… beside Max) or the card itself; on a touch screen a tap on the part toggles it and a
    tap anywhere else closes it (a tap on Max is his own: he plays an emote). Watched on the window, because Max's 3D
    sits on its own layer above the page and overlaps the part. */
function useAbout(card: RefObject<HTMLElement | null>) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const inside = (x: number, y: number, t: EventTarget | null) => {
      if (t instanceof Element && t.closest('a, button, [role="dialog"]') && !card.current?.contains(t)) return false;
      // only over the scene itself (or Max's own layer), never the nav, the dock or a bar laid over the planet
      if (t instanceof Element && !t.closest(`.${s.scene}`) && t.tagName !== 'CANVAS' && !card.current?.contains(t)) return false;
      const box = (el: Element | null | undefined) => { const r = el?.getBoundingClientRect(); return !!r && r.width > 0 && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; };
      // the card while it's open, with a margin so the pointer can cross the gap from the part to it
      const c = card.current?.dataset.open != null ? card.current.getBoundingClientRect() : null;
      if (c && x >= c.left - 18 && x <= c.right + 18 && y >= c.top - 18 && y <= c.bottom + 18) return true;
      // the part itself: the middle of its picture (its glow and shadow reach wider), from its top to its foot
      const p = document.querySelector(`.${s.prop}`)?.getBoundingClientRect();
      if (!p || !p.width) return false;
      return x >= p.left + p.width * .15 && x <= p.right - p.width * .1 && y >= p.top && y <= p.bottom;
    };
    // a mouse hovers; a finger (or pen) taps, whatever the screen says it can do
    const move = (e: PointerEvent) => { if (e.pointerType === 'mouse') setOpen(inside(e.clientX, e.clientY, e.target)); };
    const tap = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || card.current?.contains(e.target as Node)) return;
      const on = inside(e.clientX, e.clientY, e.target);
      setOpen(o => (on ? !o : false));
    };
    const away = () => setOpen(false);
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerup', tap);
    document.documentElement.addEventListener('mouseleave', away);
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerup', tap); document.documentElement.removeEventListener('mouseleave', away); };
  }, [card]);
  return [open, setOpen] as const;
}

/** What the planet is about: its part, its one-line hook and the four ideas its lessons teach, with the way into the
    field guide. Floats beside Max (above him on a narrow screen). */
function About({ universe: u, open, card, onGuide }: { universe: Universe; open: boolean; card: RefObject<HTMLDivElement | null>; onGuide: () => void }) {
  // it lives beside Max's 3D layer (which is drawn over the page), above it, so his head never covers it
  const [layer, setLayer] = useState<HTMLElement | null>(null);
  useEffect(() => setLayer(document.querySelector<HTMLElement>(`.${o.maxHost}`)?.parentElement ?? null), []);
  // placed from the real sizes each time it opens (and on resize): Max is drawn as big as the scene allows, so a fixed
  // formula pushed it off the top of the window
  useLayoutEffect(() => {
    if (!open) return;
    const fit = () => {
      const el = card.current, scene = document.querySelector(`.${s.scene}`), prop = document.querySelector(`.${s.prop}`);
      if (!el || !scene || !prop) return;
      const C = scene.getBoundingClientRect(), P = prop.getBoundingClientRect();
      const pad = 10, gap = 12, cx = P.left + P.width * .5, top = P.top + P.height * .06;
      const measure = (w: number, compact: boolean) => {
        el.style.width = `${w}px`;
        if (compact) el.dataset.compact = ''; else delete el.dataset.compact;
        return el.offsetHeight;
      };
      let x: number, y: number, t: number, side: 'right' | 'up';
      const left = P.right - P.width * .12 + gap, room = C.right - pad - left;
      const tall = C.height - 2 * pad;
      if (room >= 250) {
        // beside the part, level with its upper half
        const w = Math.min(300, room);
        let h = measure(w, false); if (h > tall) h = measure(w, true);
        const aim = P.top + P.height * .32;
        side = 'right'; x = left; y = Math.min(Math.max(aim - h / 2, C.top + pad), C.bottom - pad - h);
        t = Math.min(Math.max(aim - y, 24), h - 24);
      } else {
        // above the part, inside the scene; without the list if the full card won't fit over it
        const w = Math.min(320, C.width - 2 * pad), sky = top - gap - (C.top + pad);
        let h = measure(w, false); if (h > sky) h = measure(w, true);
        side = 'up'; x = Math.min(Math.max(cx - w / 2, C.left + pad), C.right - pad - w); y = Math.max(C.top + pad, top - gap - h);
        t = Math.min(Math.max(cx - x, 24), w - 24);
      }
      el.dataset.side = side;
      el.style.left = `${x}px`; el.style.top = `${y}px`; el.style.setProperty('--t', `${t}px`);
    };
    fit();
    addEventListener('resize', fit);
    addEventListener('scroll', fit, { passive: true });
    return () => { removeEventListener('resize', fit); removeEventListener('scroll', fit); };
  }, [open, u, card, layer]);
  if (!layer) return null;
  return createPortal(
    <div ref={card} className={`${s.about} ${open ? s.aboutOn : ''}`} style={themeVars(u)} data-open={open ? '' : undefined} role="note" aria-hidden={!open}>
      <small>The {u.part.toLowerCase()} planet</small>
      <b>{u.hook || `All about the ${u.part.toLowerCase()}`}</b>
      {u.guide.length > 0 && (
        <ul>{u.guide.map(it => <li key={it.title}><Icon name={it.icon} size={30} /><span>{it.title}</span></li>)}</ul>
      )}
      <button type="button" onClick={onGuide} tabIndex={open ? 0 : -1}>Field guide</button>
    </div>, layer);
}

/** Max's face follows how the day is going (he says nothing here: the card does the talking). */
function MaxMood({ mood }: { mood: Mood }) {
  const { guide } = useMax();
  useEffect(() => { rest.mood = mood; guide?.mood(mood); }, [guide, mood]);
  return null;
}

/** Arriving in a universe (from the map or another planet): one cool jump, shades on, then back to standing still in
    his usual mood (owner's request, 16 Dec 2026: no party hat and confetti that keep going). */
const rest: { mood: Mood; t?: ReturnType<typeof setTimeout> } = { mood: 'happy' };
function cheerOnce(guide: ReturnType<typeof useMax>['guide']) {
  if (!guide) return;
  guide.jump('cool');
  clearTimeout(rest.t);
  rest.t = setTimeout(() => guide.mood(rest.mood), 2400);
}

/* ---------------------------------------------------------------- the next step */
/** `due`: this lesson costs a heart (new, not paid for yet). With none left, Start opens the hearts sheet; otherwise
    the heart is taken (startLesson) while Max flies in, and the lesson opens once it's paid. */
function Next({ step: m, state, total, universe: u, gate, due, hearts, onNoHearts }: {
  step: Step; state: State; total: number; universe: Universe; gate: Universe | null; due: boolean; hearts: number; onNoHearts: () => void;
}) {
  const live = u.stops.find(st => st.id === m.id)?.live ?? false;
  const kicker = m.kind === 'prologue' ? 'Start here' : m.kind === 'project' ? 'Final project' : `Lesson ${m.n} of ${total}`;
  const launch = useWarpLaunch(u);
  const href = `/learn/${m.id}`;
  // the Prologue opens the onboarding's white lesson; every other lesson happens in the universe's sky (day or night)
  const end = m.kind === 'prologue' ? '#ffffff' : '#d8efff';   // every lesson is light (Player)
  const start = (e: MouseEvent) => {
    if (!due) return launch.go(e, href, end);
    if (hearts < 1) { e.preventDefault(); sfx.tap(); onNoHearts(); return; }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;   // a new tab: record_lesson takes the heart at the end
    launch.go(e, href, end, { pay: startLesson(m.id, timeZone()), refused: onNoHearts });
  };
  return (
    <>
      <div key={m.id} className={s.next}>
        <small>{kicker}</small>
        <h2>{m.title}</h2>
        {state === 'current' && <Link href={href} className={s.go} onClick={start} data-start="">Start</Link>}
        {state === 'done' && <Link href={href} className={`${s.go} ${s.goQuiet}`} onClick={e => launch.go(e, href, end)}>Practise again</Link>}
        {state === 'locked' && <span className={`${s.go} ${s.goOff}`}><Lock size={16} /> {gate && live ? `Finish ${gate.world} first` : m.kind === 'project' ? 'Locked' : 'Coming soon'}</span>}
      </div>
      {launch.canvas}
    </>
  );
}

/* ---------------------------------------------------------------- moving between universes */
/** Coming in from the Universes map: its light (veil.ts) is still on the window. Once the character is drawn here (or
    after a moment), the light fades away to show the universe, the planet comes in (`onLand`) and the character jumps
    for joy on it. */
function Landing({ onLand }: { onLand: () => void }) {
  const { guide, failed } = useMax();
  const [from] = useState(() => typeof window !== 'undefined' && covered());
  const landed = useRef(false);
  useEffect(() => {
    if (!from || landed.current) return;
    const land = () => {
      if (landed.current) return;
      landed.current = true; uncover(); onLand();
      setTimeout(() => cheerOnce(guide), 250);
    };
    if (failed || matchMedia('(prefers-reduced-motion: reduce)').matches) { land(); return; }
    // the character's scene loads with the page: wait for it (at most a second), then a beat for its first frame
    const late = setTimeout(land, 1000);
    if (guide) { const t = setTimeout(land, 120); return () => { clearTimeout(t); clearTimeout(late); }; }
    return () => clearTimeout(late);
  }, [from, guide, failed]);   // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/** A round arrow beside the planet, in the colours of the universe it goes to, with its name under it: back to an
    earlier universe, or forward (towards the learner's own universe, "Back to …"). Max skates there. */
function Hop({ to, side, home, onGo }: { to: Universe; side: 'back' | 'forth'; home?: boolean; onGo: () => void }) {
  const label = home ? `Back to ${to.world}, where you are` : side === 'back' ? `Go back to ${to.world}` : `Go to ${to.world}`;
  return (
    <button type="button" className={`${s.hop} ${side === 'back' ? s.hopBack : s.hopForth}`} style={themeVars(to)} onClick={onGo} aria-label={label} title={label}>
      <span className={s.hopBall}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={side === 'back' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
      <small>{to.world}</small>
    </button>
  );
}

/* ---------------------------------------------------------------- the universe being looked at
   When the learner goes back to an earlier universe, a refresh keeps it on screen (owner's request, 15 Dec 2026),
   but a new visit always opens the universe they are playing. So it lives in sessionStorage, which a refresh keeps
   and closing the tab or browser clears (a new tab starts without it), and it lapses after VIEW_FOR anyway (a tab
   left open, or reopened from history). Going back to their own universe forgets it. */
const VIEW = 'sg:view';
const VIEW_FOR = 30 * 60 * 1000;
function readView(): number | null {
  try {
    const v = JSON.parse(sessionStorage.getItem(VIEW) ?? 'null') as { n: number; at: number } | null;
    return v && typeof v.n === 'number' && Date.now() - v.at < VIEW_FOR ? v.n : null;
  } catch { return null; }
}
function keepView(n: number) { try { sessionStorage.setItem(VIEW, JSON.stringify({ n, at: Date.now() })); } catch {} }
function forgetView() { try { sessionStorage.removeItem(VIEW); } catch {} }
/** True only while this page is the HTML the browser loaded (and its hydration); false when the app opens it by a
    link (the map, the nav), where an inline script would never run and React warns about it. */
const useFirstLoad = () => useSyncExternalStore(() => () => {}, () => false, () => true);
/* Runs as the page's HTML arrives, before it is drawn: with a universe to restore, it hides the universe's part of the
   page (html[data-sg-view], see learn.module.css) until React has put the right one in, so the learner's own universe
   never flashes first. It shows again after 1.5 s whatever happens. */
const VIEW_GATE = `try{var v=JSON.parse(sessionStorage.getItem(${JSON.stringify(VIEW)})||'null');if(v&&Date.now()-v.at<${VIEW_FOR}){var d=document.documentElement.dataset;d.sgView='';setTimeout(function(){delete d.sgView},1500)}}catch(e){}`;

/* ---------------------------------------------------------------- a universe complete */
/** The card once every stop in a universe is done: its planet fully lit, Practise again (from its first lesson) and
    Next universe, in the next universe's own colours (onNext sends Max skating there, SkateLayer). When the next one
    isn't open yet it says so. */
function Complete({ universe: u, next, coming, first, onNext }: {
  universe: Universe; next: Universe | null; coming: AtlasEntry | null; first: string; onNext: () => void;
}) {
  const launch = useWarpLaunch(u);
  const href = `/learn/${first}`;
  const name = next?.world ?? coming?.world;
  return (
    <>
      <div className={s.next}>
        <small>Universe complete</small>
        <h2>All four rings lit!</h2>
        <div className={s.pair}>
          <Link href={href} className={`${s.go} ${s.goQuiet}`} onClick={e => launch.go(e, href, '#d8efff')}>Practise again</Link>
          {next
            ? <button type="button" className={`${s.go} ${s.goNext}`} style={themeVars(next)} onClick={onNext}>Next universe<Arrow /></button>
            : <span className={`${s.go} ${s.goOff}`}><Lock size={16} /> Coming soon</span>}
        </div>
        {name && <p className={s.nextName}>Next: <b style={{ color: next?.theme.dk ?? coming?.c }}>{name}</b></p>}
      </div>
      {launch.canvas}
    </>
  );
}

const Arrow = () => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>;

const SKATE_SOUNDS: Record<SkateEvent, () => void> = {
  whoosh: sfx.zoom, slam: sfx.land, hop: sfx.tap, land: sfx.pop, ignite: () => { sfx.ignite(); sfx.flame(); }, ollie: sfx.launch,
  launch: sfx.whoosh, portal: sfx.pass, grind: sfx.hum, jump: sfx.twinkle, slow: sfx.spiral, flash: sfx.fanfare,
};
type SkateTo = (from: Universe, to: Universe) => void;

/** Next universe: a burning skateboard crashes down beside Max, he rides it off the planet on a trail of fire, bursts
    through a portal into the next universe's colours, grinds its planet's ring and slams down on top (packages/mascot
    skate-stage.js, about 7.5 s). At the flash the page turns into the new universe
    (`onEnter`), and the light fades away to show it. A tap or any key skips to the landing. Without the show (reduced
    motion, or the 3D can't load) the page just turns. It sits above the card, which is gone once the page turns;
    `bind` gets the function that starts it. */
function SkateLayer({ bind, onEnter }: { bind: { current: SkateTo | null }; onEnter: (n: number) => void }) {
  const { hide, guide, character } = useMax();
  const ref = useRef<HTMLCanvasElement>(null), show = useRef<Skate | null>(null);
  const [on, setOn] = useState(false), [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let dead = false;
    loadOnboard().then(mod => {
      if (dead || !ref.current) return;
      try { show.current = mod.skate(ref.current, { onEvent: e => SKATE_SOUNDS[e]?.(), character }); } catch { show.current = null; }
    }).catch(() => {});
    return () => { dead = true; show.current?.destroy(); show.current = null; };
  }, [mounted, character]);

  useEffect(() => {
    if (!on) return;
    const key = () => show.current?.skip();
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [on]);

  bind.current = (from, to) => {
    sfx.tap();
    const sk = show.current;
    if (!sk) { onEnter(to.n); sfx.level(); return; }
    if (sk.busy) return;
    setOn(true);
    const look = (t: Universe['theme']) => ({ color: t.c, color2: t.c2, dark: t.dk, day: t.day });
    sk.play(() => document.querySelector('[data-max-spot]')?.getBoundingClientRect(), {
      from: look(from.theme), to: look(to.theme),
    }, {
      swap: () => hide(true),
      turn: () => onEnter(to.n),
      done: () => { setOn(false); hide(false); cheerOnce(guide); },
    });
  };

  // on <body>, so it covers the nav and the top bar too
  return mounted && createPortal(<canvas ref={ref} className={`${s.warp} ${on ? s.warpOn : ''}`} aria-hidden="true" onClick={() => show.current?.skip()} />, document.body);
}

/* ---------------------------------------------------------------- the flight into the universe */
const RIDE_SOUNDS: Record<RideEvent, () => void> = { whoosh: sfx.zoom, hop: sfx.tap, land: sfx.pop, launch: sfx.whoosh, twinkle: sfx.twinkle };

/** Starting a lesson: slow and simple, one camera behind him. Max's board glides in, he hops on, turns his back to
    us and rides into the universe through its own world and into its planet (packages/mascot ride-stage.js and
    ride-scenery.js, about 6 s); then the lesson opens. The scene is set up when the page opens, so it's ready the moment Start is pressed. A tap or
    any key skips to the end. Off with reduced motion, or if the 3D can't load: the link just opens the lesson. */
function useWarpLaunch(u: Universe) {
  const router = useRouter();
  const { hide, character } = useMax();
  const ref = useRef<HTMLCanvasElement>(null), warp = useRef<Ride | null>(null);
  const [on, setOn] = useState(false), [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let dead = false;
    loadOnboard().then(mod => {
      if (dead || !ref.current) return;
      try { warp.current = mod.ride(ref.current, { onEvent: e => RIDE_SOUNDS[e]?.(), character }); } catch { warp.current = null; }
    }).catch(() => {});
    return () => { dead = true; warp.current?.destroy(); warp.current = null; };
  }, [mounted, character]);

  useEffect(() => {
    if (!on) return;
    const key = () => warp.current?.skip();
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [on]);

  /* `gate`: a heart being paid for (startLesson). The lesson opens once it's settled; refused (none left), the light
     fades back to /learn and `refused` runs. A failed call still opens it: the lesson page and record_lesson check again. */
  const go = (e: MouseEvent, href: string, end: string, gate?: { pay: Promise<StartResult>; refused: () => void }) => {
    sfx.tap();
    const open = () => {
      if (!gate) return router.push(href);
      gate.pay.catch((): StartResult => ({ ok: false, reason: 'error' })).then(r => {
        if (r.ok || r.reason === 'error') router.push(href);
        else { warp.current?.clear(); setOn(false); hide(false); gate.refused(); }
      });
    };
    const w = warp.current;
    if (!w || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) {   // no show: the link opens the lesson
      if (gate) { e.preventDefault(); open(); }
      return;
    }
    e.preventDefault();
    if (w.busy) return;
    router.prefetch(href);
    setOn(true);
    w.play(() => document.querySelector('[data-max-spot]')?.getBoundingClientRect(),
      { color: u.theme.c, color2: u.theme.c2, dark: u.theme.dk, end, day: u.theme.day, world: u.part.toLowerCase() },
      { swap: () => hide(true), done: open });
  };

  // on <body>, so it covers the nav and the top bar too
  const canvas = mounted && createPortal(<canvas ref={ref} className={`${s.warp} ${on ? s.warpOn : ''}`} aria-hidden="true" onClick={() => warp.current?.skip()} />, document.body);
  return { go, canvas };
}

/* ---------------------------------------------------------------- right column
   Four stats, each its own coloured pill and each opening its own sheet (owner's request, 16 Dec 2026): the streak
   (it pulses gently while today's lesson is still to do), hearts, Sparks (with the way to the store) and the level,
   whose badge sits in a ring that fills with XP towards the next level, so the next one always looks close. */
type Sheet = 'streak' | 'hearts' | 'sparks' | 'level';
function Stats({ streak, on, hearts, sparks, xp, level, onOpen }: {
  streak: number; on: boolean; hearts: number; sparks: number; xp: number; level: number; onOpen: (k: Sheet) => void;
}) {
  const p = Math.min(1, Math.max(0, (xp - xpAt(level)) / xpToNext(level)));
  const risk = streak > 0 && !on;
  return (
    <div className={s.stats}>
      <button type="button" className={`${s.stat} ${s.statStreak} ${on ? '' : s.statOff} ${risk ? s.statRisk : ''}`} onClick={() => onOpen('streak')}
        title={risk ? `${streak} day streak: play a lesson today to keep it` : `${streak} day streak`} aria-label={`${streak} day streak, more about your streak`} aria-haspopup="dialog">
        <Flame on={on} size={26} /><b>{streak}</b>
      </button>
      <button type="button" className={`${s.stat} ${s.statHearts} ${hearts ? '' : s.statOff}`} onClick={() => onOpen('hearts')} aria-haspopup="dialog"
        title={`${hearts} heart${hearts === 1 ? '' : 's'}`} aria-label={`${hearts} heart${hearts === 1 ? '' : 's'} left, more about hearts`}>
        <Heart size={25} off={!hearts} /><b>{hearts}</b>
      </button>
      <button type="button" className={`${s.stat} ${s.statSparks}`} onClick={() => onOpen('sparks')} aria-haspopup="dialog"
        title={`${sparks} Sparks`} aria-label={`${sparks} Sparks, more about Sparks`}>
        <Spark size={25} /><b>{sparks.toLocaleString()}</b>
      </button>
      <button type="button" className={`${s.stat} ${s.statLevel}`} onClick={() => onOpen('level')} aria-haspopup="dialog"
        title={`Level ${level}: ${xpAt(level + 1) - xp} XP to level ${level + 1}`} aria-label={`Level ${level}, ${Math.round(p * 100)}% of the way to level ${level + 1}`}>
        <span className={s.ring} style={{ '--p': p } as CSSProperties}><Medal level={level} size={24} /></span><b>{level}</b>
      </button>
    </div>
  );
}

/** Time left in the learner's day ("11 h" or "40 min"), ticking each minute. */
function useDayLeft() {
  const [left, setLeft] = useState('');
  useEffect(() => {
    const tick = () => { const n = new Date(), end = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1), ms = +end - +n, h = Math.floor(ms / 3.6e6); setLeft(h > 0 ? `${h} h` : `${Math.ceil(ms / 6e4)} min`); };
    tick(); const t = setInterval(tick, 60_000); return () => clearInterval(t);
  }, []);
  return left;
}

/** The streak, and today's one job: a single line under it says whether today is done, and if not, how long is left
    (it took over from the daily quests, which asked for the same one lesson twice). */
function StreakCard({ learner, day, streak, on }: { learner: Learner; day: string | null; streak: number; on: boolean }) {
  const days = day ? week(learner, day) : week(learner);
  const goal = learner.streak.goal, left = useDayLeft();
  const status = on ? 'Done for today!' : streak > 0 ? `${left || '…'} left to keep it` : 'Play a lesson to start one';
  return (
    <section id="streak" className={`${s.card} ${s.streakCard} ${on ? s.streakOn : streak > 0 ? s.streakRisk : ''}`}>
      <div className={s.streakTop}>
        <div>
          <h3><b>{streak}</b> day streak</h3>
          <p className={s.streakStatus}>{on && <Check size={14} />}{status}</p>
        </div>
        <Flame on={on || streak > 0} size={54} />
      </div>
      <Week days={days} />
      {(goal || learner.streak.freezes > 0) && (
        <div className={s.streakFoot}>
          {goal && (
            <div className={s.goal}>
              <span>Goal {goal} days</span>
              <div className={s.bar}><i style={{ width: `${Math.min(100, (streak / goal) * 100)}%` }} /></div>
              <b>{Math.min(streak, goal)}/{goal}</b>
            </div>
          )}
          {learner.streak.freezes > 0 && (
            <p className={s.freezes} title="A streak freeze keeps your streak safe if you miss a day">
              <Freeze size={18} />{learner.streak.freezes}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

/** The Maker level: the badge, a bar of XP towards the next level and how much is left (the goal-gradient: the
    closer the next level looks, the more it pulls). */
function LevelCard({ xp, level }: { xp: number; level: number }) {
  const into = Math.max(0, xp - xpAt(level)), need = xpToNext(level);
  return (
    <section id="level" className={`${s.card} ${s.levelCard}`}>
      <span className={s.levelBadge}><Medal level={level} size={52} /></span>
      <div className={s.levelBody}>
        <div className={s.levelHead}><h3>Level {level}</h3><small>{need - into} XP to level {level + 1}</small></div>
        <div className={`${s.bar} ${s.barLevel}`} role="progressbar" aria-valuemin={0} aria-valuemax={need} aria-valuenow={into} aria-label={`XP towards level ${level + 1}`}>
          <i style={{ width: `${(into / need) * 100}%` }} />
        </div>
      </div>
    </section>
  );
}


/** This week's seven days: practised, frozen, today, still to come. */
function Week({ days }: { days: ReturnType<typeof week> }) {
  return (
    <ol className={s.week} aria-label="This week">
      {days.map(d => (
        <li key={d.date} className={`${d.done ? s.dayDone : ''} ${d.frozen ? s.dayFrozen : ''} ${d.today ? s.dayToday : ''} ${d.future ? s.dayFuture : ''}`}>
          <small>{d.letter}</small>
          <span aria-label={`${d.date}${d.done ? ', practised' : d.frozen ? ', frozen' : ''}`}>{d.done ? <Check size={16} /> : d.frozen ? '❄' : null}</span>
        </li>
      ))}
    </ol>
  );
}

/* ---------------------------------------------------------------- the stats' sheets
   Streak, Sparks and level each open a sheet like the hearts one: the thing big, what it means in a line or two, and
   one clear button (play today's lesson, go to the store, get a freeze), then a quiet way out. */
function useEscape(onClose: () => void) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [onClose]);
}
function StatSheet({ tone, id, hero, title, children, onClose }: {
  tone: string; id: string; hero: ReactNode; title: string; children: ReactNode; onClose: () => void;
}) {
  useEscape(onClose);
  return (
    <div className={s.modalBack} onClick={onClose}>
      <div className={`${s.modal} ${s.statModal} ${s[tone]}`} role="dialog" aria-modal="true" aria-labelledby={id} onClick={e => e.stopPropagation()}>
        <button type="button" className={`${s.modalX} ${s.heartX}`} aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
        </button>
        <div className={s.statHero}>{hero}</div>
        <h2 id={id} className={s.heartTitle}>{title}</h2>
        {children}
      </div>
    </div>
  );
}

function StreakSheet({ learner, day, streak, on, canPlay, onPlay, onClose }: {
  learner: Learner; day: string | null; streak: number; on: boolean; canPlay: boolean; onPlay: () => void; onClose: () => void;
}) {
  const days = day ? week(learner, day) : week(learner), left = useDayLeft();
  const { best, goal, freezes } = learner.streak;
  const line = on ? 'Done for today! Come back tomorrow to keep it going.'
    : streak > 0 ? `Play a lesson in the next ${left || '…'} to keep it.` : 'Play a lesson today to start one.';
  return (
    <StatSheet tone="toneStreak" id="streak-h" hero={<Flame on={on || streak > 0} size={86} />} onClose={onClose}
      title={streak ? `${streak} day streak` : 'No streak yet'}>
      <p className={s.heartLine}>{line}</p>
      <div className={s.sheetWeek}><Week days={days} /></div>
      <ul className={s.facts}>
        <li><b>{Math.max(best, streak)}</b><span>Best</span></li>
        <li><b>{goal ? `${Math.min(streak, goal)}/${goal}` : '–'}</b><span>Goal</span></li>
        <li><b className={s.factFreeze}><Freeze size={18} />{freezes}</b><span>Freezes</span></li>
      </ul>
      <p className={s.heartSoon}>A streak freeze keeps your streak safe on a day you miss.</p>
      {!on && canPlay
        ? <button type="button" className={s.statGo} onClick={onPlay}>Play today’s lesson</button>
        : <Link href="/marketplace?tab=power-ups" className={s.statGo}>Get a streak freeze <span><Spark size={22} />{FREEZE_PRICE}</span></Link>}
      {!on && canPlay
        ? <Link href="/marketplace?tab=power-ups" className={s.heartLater}>Get a streak freeze</Link>
        : <button type="button" className={s.heartLater} onClick={onClose}>Got it</button>}
    </StatSheet>
  );
}

function SparksSheet({ sparks, onClose }: { sparks: number; onClose: () => void }) {
  return (
    <StatSheet tone="toneSparks" id="sparks-h" hero={<Spark size={86} />} onClose={onClose}
      title={`${sparks.toLocaleString()} Spark${sparks === 1 ? '' : 's'}`}>
      <p className={s.heartLine}>Spend them in the Marketplace on new characters, hearts and streak freezes.</p>
      <ul className={s.earn} aria-label="How to earn Sparks">
        <li><span>A new lesson</span><b>+{LESSON_SPARKS}</b></li>
        <li><span>No mistakes in it</span><b>+{PERFECT_SPARKS}</b></li>
        <li><span>A new level or a streak milestone</span><b>Bonus</b></li>
      </ul>
      <Link href="/marketplace" className={s.statGo}>Go to the Marketplace</Link>
      <button type="button" className={s.heartLater} onClick={onClose}>Got it</button>
    </StatSheet>
  );
}

function LevelSheet({ xp, level, canPlay, onPlay, onClose }: { xp: number; level: number; canPlay: boolean; onPlay: () => void; onClose: () => void }) {
  const into = Math.max(0, xp - xpAt(level)), need = xpToNext(level), prize = Math.min(100, 10 * (level + 1));
  return (
    <StatSheet tone="toneLevel" id="level-h" hero={<Medal level={level} size={86} />} onClose={onClose} title={`Level ${level}`}>
      <p className={s.heartLine}>{need - into} XP to level {level + 1}. Every lesson you finish gives you XP.</p>
      <div className={s.sheetBar}>
        <div className={`${s.bar} ${s.barLevel}`} role="progressbar" aria-valuemin={0} aria-valuemax={need} aria-valuenow={into} aria-label={`XP towards level ${level + 1}`}>
          <i style={{ width: `${(into / need) * 100}%` }} />
        </div>
        <small>{into}/{need} XP</small>
      </div>
      <p className={s.heartSoon}>Reaching level {level + 1} gives you <b className={s.prize}><Spark size={16} />{prize}</b> Sparks.</p>
      {canPlay
        ? <button type="button" className={s.statGo} onClick={onPlay}>Play a lesson</button>
        : <Link href="/marketplace" className={s.statGo}>Spend your Sparks</Link>}
      <button type="button" className={s.heartLater} onClick={onClose}>Got it</button>
    </StatSheet>
  );
}

/* ---------------------------------------------------------------- hearts */
/** The hearts sheet: how many are left, when the next 3 come, and a heart from the store for HEART_PRICE Sparks (at
    most HEARTS_BUY_DAY a day, HEARTS_MAX held; buy_item checks the same). */
function HeartSheet({ hearts, bought, sparks, onBought, onClose }: {
  hearts: number; bought: number; sparks: number;
  onBought: (w: { hearts: number; bought: number; sparks: number }) => void; onClose: () => void;
}) {
  const [busy, setBusy] = useState(false), [pop, setPop] = useState(false), [left, setLeft] = useState('');
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [onClose]);
  useEffect(() => {
    const tick = () => { const n = new Date(), end = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1), ms = +end - +n, h = Math.floor(ms / 3.6e6); setLeft(h > 0 ? `${h} h` : `${Math.ceil(ms / 6e4)} min`); };
    tick(); const t = setInterval(tick, 60_000); return () => clearInterval(t);
  }, []);

  const why = hearts >= HEARTS_MAX ? 'full' : bought >= HEARTS_BUY_DAY ? 'limit' : sparks < HEART_PRICE ? 'sparks' : null;
  const buy = async () => {
    if (why || busy) return;
    sfx.tap(); setBusy(true);
    const res = await buyItem('heart').catch(() => null);
    setBusy(false);
    if (res?.ok) {
      const w = res.wallet;
      onBought({ hearts: w.hearts ?? hearts + 1, bought: w.heartsBought ?? bought + 1, sparks: w.sparks });
      sfx.fanfare(); setPop(true); setTimeout(() => setPop(false), 700);
    } else sfx.wrong();
  };
  const slots = Math.max(HEARTS_DAY, hearts);
  return (
    <div className={s.modalBack} onClick={onClose}>
      <div className={`${s.modal} ${s.heartModal}`} role="dialog" aria-modal="true" aria-labelledby="hearts-h" onClick={e => e.stopPropagation()}>
        <button type="button" className={`${s.modalX} ${s.heartX}`} aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
        </button>
        <ol className={`${s.heartRow} ${pop ? s.heartPop : ''}`} aria-label={`${hearts} of ${slots} hearts`}>
          {Array.from({ length: slots }, (_, i) => <li key={i}><Heart size={58} off={i >= hearts} /></li>)}
        </ol>
        <h2 id="hearts-h" className={s.heartTitle}>{hearts ? `${hearts} heart${hearts === 1 ? '' : 's'} left` : 'Out of hearts'}</h2>
        <p className={s.heartLine}>A new lesson uses one. Leave it halfway and starting again uses another. Practising again is free.</p>
        <p className={s.heartSoon}>{HEARTS_DAY} new hearts in <b>{left}</b></p>
        <button type="button" className={`${s.heartBuy} ${why ? s.heartBuyOff : ''}`} onClick={buy} disabled={!!why || busy}>
          {why === 'full' ? 'Hearts full' : why === 'limit' ? `${HEARTS_BUY_DAY} bought today` : <>Get a heart <span><Spark size={22} />{HEART_PRICE}</span></>}
        </button>
        {why === 'sparks' && <p className={s.heartNeed}>You need {HEART_PRICE} Sparks. You have {sparks}.</p>}
        {why === 'limit' && <p className={s.heartNeed}>You can buy more tomorrow.</p>}
        <button type="button" className={s.heartLater} onClick={onClose}>{hearts ? 'Got it' : 'Come back tomorrow'}</button>
      </div>
    </div>
  );
}

function Footer() {
  const links = [
    ...(isParked('/simulator') ? [] : [{ label: 'Simulator', href: '/simulator' }]),
    { label: 'Careers', href: LINKS.careers },
    { label: 'Terms', href: LINKS.terms },
    { label: 'Privacy', href: LINKS.privacy },
  ].filter(l => l.href);
  if (!links.length) return null;
  return <nav className={s.footer} aria-label="StemGrid">{links.map(l => <a key={l.label} href={l.href}>{l.label}</a>)}</nav>;
}


/* ---------------------------------------------------------------- field guide */
function FieldGuide({ universe: u, onClose }: { universe: Universe; onClose: () => void }) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [onClose]);
  return (
    <div className={s.modalBack} onClick={onClose}>
      <div className={s.modal} style={themeVars(u)} role="dialog" aria-modal="true" aria-labelledby="guide-h" onClick={e => e.stopPropagation()}>
        <div className={s.modalHead}>
          <small>Universe {u.n} field guide · {u.part}</small>
          <h2 id="guide-h">{u.world}</h2>
          <button type="button" className={s.modalX} aria-label="Close" onClick={onClose}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
          </button>
        </div>
        <ul className={s.ideas}>
          {u.guide.map(it => <li key={it.title}><Icon name={it.icon} size={44} /><div><b>{it.title}</b><p>{it.note}</p></div></li>)}
        </ul>
        <div className={s.myth}>
          <p><span>Myth</span>{u.myth.wrong}</p>
          <p><span>Truth</span>{u.myth.right}</p>
        </div>
        <button type="button" className={`${o.btn} ${o.btn_primary} ${s.modalBtn}`} onClick={onClose}>Got it</button>
      </div>
    </div>
  );
}
