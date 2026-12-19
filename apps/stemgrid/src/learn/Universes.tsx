'use client';

/* The Universes map (/universes): every universe of the course as its planet, three in a row, in order (owner's request,
   15 Dec 2026; the StemGrid logo and the nav's Universes open it). A published universe with a live lesson is open:
   full colour, a ring lit per lesson done, tap it to go in. The rest are dimmed with a lock and "Coming soon". The
   learner's character stands on the universe they are in. Kept to almost no text, like /learn.
   Tapping an open planet plays the way in (about 2.5 s, `useEnter`): the other planets fade back, the tapped one glides
   to the middle of the window and grows while the character's board glides in, it hops on and rides one arc to the
   planet and dives into it (packages/mascot enter-stage.js); the planet's light fills the window (veil.ts) and /learn
   opens on that universe (?u=<n>) under the light, which fades away once it is drawn. A tap or any key hurries it; with
   reduced motion, without the 3D or on a modified click, the link just opens. Universes past the learner's own open
   too, for a look, with their lessons locked (owner's decision, 15 Dec 2026). */

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createPortal } from 'react-dom';
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import type { Learner } from '@/lib/learner';
import { MaxProvider, MaxSpot, useMax } from '@/onboard/Max';
import { sfx } from '@/onboard/sound';
import { loadOnboard, type Enter, type EnterEvent } from '@/onboard/stage';
import type { Course as CourseMap, Theme, Universe } from './course';
import { Lock } from './art';
import Planet from './Planet';
import Shell from './Shell';
import { useStanding } from './standing';
import { cover, lightOf } from './veil';
import s from './learn.module.css';
import m from './universes.module.css';

type Tile = { n: number; world: string; theme: Theme; u: Universe | null; lit: number };

/** `base`: where a universe opens (/learn; the dev preview passes its own). */
export default function Universes({ learner, name, avatarUrl, course, base = '/learn' }: {
  learner: Learner; name: string; avatarUrl: string | null; course: CourseMap; base?: string;
}) {
  const { states, home } = useStanding(course, learner.lessons);
  const published = new Map(course.universes.map(u => [u.n, u]));
  const litOf = (u: Universe) => u.stops.filter(st => st.kind === 'lesson' && states.get(st.id) === 'done').length;
  const playable = (u: Universe | undefined) => !!u && u.stops.some(st => st.live);
  // the plan of every universe (the atlas), with the published ones' own colours; published ones missing from it go too
  const tiles: Tile[] = (course.atlas.length ? course.atlas : course.universes.map(u => ({ n: u.n, world: u.world, part: u.part, c: u.theme.c })))
    .map(a => {
      const u = published.get(a.n);
      return u && playable(u)
        ? { n: a.n, world: u.world, theme: u.theme, u, lit: litOf(u) }
        : { n: a.n, world: u?.world ?? a.world, theme: u?.theme ?? { c: a.c, dk: a.c, c2: a.c, ink: '#000' }, u: null, lit: 0 };
    });
  const total = home.stops.filter(st => st.kind === 'lesson').length;

  return (
    <Shell name={name} avatarUrl={avatarUrl} active="/universes" space night
      where={{ n: home.n, world: home.world, part: home.part, theme: home.theme, lit: litOf(home), total }}>
      <MaxProvider screen="universes" character={learner.buddy}>
        <Grid tiles={tiles} home={home.n} base={base} />
      </MaxProvider>
    </Shell>
  );
}

function Grid({ tiles, home, base }: { tiles: Tile[]; home: number; base: string }) {
  const enter = useEnter();
  const [going, setGoing] = useState<number | null>(null);
  const live = tiles.filter(t => t.u).length;
  // always named, even their own: /learn then forgets any universe looked at before
  const hrefOf = (n: number) => `${base}${base.includes('?') ? '&' : '?'}u=${n}`;
  return (
    <main className={`${m.map} ${going != null ? m.going : ''}`}>
      <header className={m.head}>
        <small>{live} open · {tiles.length - live} coming soon</small>
        <h1>Universes</h1>
      </header>
      <ol className={m.grid}>
        {tiles.map(t => {
          const here = t.n === home;
          const body = (
            <>
              <span className={m.orb}>
                {here && <MaxSpot size={120} className={m.spot} />}
                <span className={m.ball}><Planet theme={t.theme} size={180} rings={t.u ? t.u.stops.filter(st => st.kind === 'lesson').length || 4 : 4} lit={t.lit} /></span>
              </span>
              <small>Universe {t.n}</small>
              <b>{t.world}</b>
              {!t.u && <i className={m.soon}><Lock size={12} />Coming soon</i>}
            </>
          );
          const vars = { '--tone': t.theme.c, '--tone-dk': t.theme.dk, '--tone-2': t.theme.c2 } as CSSProperties;
          return (
            <li key={t.n} className={`${here ? m.here : ''} ${going === t.n ? m.picked : ''}`}>
              {t.u
                ? <Link href={hrefOf(t.n)} className={m.tile} style={vars}
                    aria-label={`Universe ${t.n}, ${t.world}${here ? ', you are here' : ''}`}
                    onClick={e => { const u = t.u!; if (going == null && enter.go(e, u, hrefOf(t.n))) setGoing(t.n); }}>{body}</Link>
                : <div className={`${m.tile} ${m.locked}`} style={vars} aria-label={`Universe ${t.n}, ${t.world}, coming soon`}>{body}</div>}
            </li>
          );
        })}
      </ol>
      {enter.canvas}
    </main>
  );
}

const SOUNDS: Record<EnterEvent, () => void> = { whoosh: sfx.zoom, hop: sfx.tap, land: sfx.pop, launch: sfx.whoosh, twinkle: sfx.twinkle };
const GLIDE = 1250;   // ms: the tapped planet's glide to the middle of the window

/** The way into a universe. `go` returns whether it started (a modified click just follows the link). */
function useEnter() {
  const router = useRouter();
  const { hide, character } = useMax();
  const ref = useRef<HTMLCanvasElement>(null), show = useRef<Enter | null>(null);
  const [on, setOn] = useState(false), [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let dead = false;
    loadOnboard().then(mod => {
      if (dead || !ref.current) return;
      try { show.current = mod.enter(ref.current, { onEvent: e => SOUNDS[e]?.(), character }); } catch { show.current = null; }
    }).catch(() => {});
    return () => { dead = true; show.current?.destroy(); show.current = null; };
  }, [mounted, character]);

  useEffect(() => {
    if (!on) return;
    const key = () => show.current?.skip();
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [on]);

  const go = (e: MouseEvent<HTMLAnchorElement>, u: Universe, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return false;
    e.preventDefault();
    sfx.tap();
    router.prefetch(href);
    const ball = e.currentTarget.querySelector<HTMLElement>(`.${m.ball}`);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const open = () => cover(lightOf(u.theme), reduced ? 200 : 380).then(() => router.push(href));
    if (!ball || reduced) { open(); return true; }

    // the planet glides to the middle of the window and grows (transform only, so it stays smooth)
    const r = ball.getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
    const dx = vw / 2 - (r.left + r.width / 2), dy = vh / 2 - (r.top + r.height / 2);
    const k = Math.min(vw * 0.62, vh * 0.62, 460) / r.width;
    const move = (scale: number, ms: number, ease: string) => {
      ball.style.transition = `transform ${ms}ms ${ease}`;
      ball.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
    };
    move(k, GLIDE, 'cubic-bezier(.55, 0, .2, 1)');

    const sh = show.current;
    if (!sh) { setTimeout(() => { move(k * 3, 600, 'cubic-bezier(.6, 0, .9, .5)'); open(); }, GLIDE - 200); return true; }
    if (sh.busy) return false;
    setOn(true);
    sh.play(() => document.querySelector(`.${m.spot}`)?.getBoundingClientRect(), () => ball.getBoundingClientRect(),
      { color: u.theme.c, color2: u.theme.c2, dark: u.theme.dk, day: u.theme.day },
      {
        swap: () => hide(true),
        // he's going in: the planet swells around him and its light fills the window, then the universe opens
        enter: () => { move(k * 3, 650, 'cubic-bezier(.6, 0, .9, .5)'); open(); },
      });
    return true;
  };

  // on <body>, so it covers the nav too
  const canvas = mounted && createPortal(<canvas ref={ref} className={`${s.warp} ${on ? s.warpOn : ''}`} aria-hidden="true" onClick={() => show.current?.skip()} />, document.body);
  return { go, canvas };
}
