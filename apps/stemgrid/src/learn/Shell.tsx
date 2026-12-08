'use client';

/* The frame every page of the learner app shares: the side nav, a dark "command deck" in deep space (icons only on
   laptops, a bottom tab bar on phones). Under the nav a beacon says which universe you're in and how many of its rings
   are lit (`where`, given by /learn). `space` puts the page itself in deep space too (/learn); with `day` as well (or
   a day universe in `where`) it is the bright day sky instead (/marketplace). Without `space` the content stays on the
   onboarding's white page (/profile). Pages parked in src/lib/parked.ts are left out of the nav. */

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { signOut } from '@/app/(auth)/actions';
import { HOME_HREF } from '@/lib/hosts';
import { isParked } from '@/lib/parked';
import Avatar from '@/ui/Avatar';
import BrandLogo from '@/ui/BrandLogo';
import o from '@/onboard/onboard.module.css';
import { Course, Nav, type NavIcon } from './art';
import type { Theme } from './course';
import Planet from './Planet';
import s from './learn.module.css';

export type Where = { n: number; world: string; part: string; theme: Theme; lit: number; total: number };

export default function Shell({ name, avatarUrl, active, where, space, day, children }: {
  name: string; avatarUrl: string | null; active: string; where?: Where; space?: boolean; day?: boolean; children: ReactNode;
}) {
  return (
    <div className={`${o.page} ${s.shell} ${space ? s.space : ''} ${space && (day || where?.theme.day) ? s.day : ''}`}>
      {space && <div className={s.sky} aria-hidden="true" />}
      <SideNav name={name} avatarUrl={avatarUrl} active={active} where={where} />
      {children}
    </div>
  );
}

function SideNav({ name, avatarUrl, active, where }: { name: string; avatarUrl: string | null; active: string; where?: Where }) {
  const [more, setMore] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!more) return;
    const down = (e: PointerEvent) => { if (!moreRef.current?.contains(e.target as Node)) setMore(false); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setMore(false); };
    addEventListener('pointerdown', down); addEventListener('keydown', key);
    return () => { removeEventListener('pointerdown', down); removeEventListener('keydown', key); };
  }, [more]);

  const items = ([
    { href: '/learn', label: 'Universes', icon: 'learn' },
    { href: '/simulator', label: 'Simulator', icon: 'sim' },
    { href: '/projects', label: 'Projects', icon: 'projects' },
    { href: '/marketplace', label: 'Marketplace', icon: 'market' },
  ] as { href: string; label: string; icon: NavIcon }[]).filter(it => !isParked(it.href));
  return (
    <nav className={s.side} aria-label="Main">
      <div className={s.sideStars} aria-hidden="true" />
      <Link href="/learn" className={s.logo} aria-label="StemGrid home"><BrandLogo height={34} chip /></Link>
      <div className={s.navList}>
        {items.map(it => (
          <Link key={it.href} href={it.href} className={`${s.navItem} ${it.href === active ? s.navOn : ''}`} aria-current={it.href === active ? 'page' : undefined}>
            <Nav name={it.icon} /><span>{it.label}</span>
          </Link>
        ))}
        <span className={`${s.navItem} ${s.navSoon}`} aria-disabled="true" title="Leagues are coming soon">
          <Nav name="leagues" /><span>Leagues</span><i>Soon</i>
        </span>
        <Link href="/profile" className={`${s.navItem} ${active === '/profile' ? s.navOn : ''}`} aria-current={active === '/profile' ? 'page' : undefined}>
          <span className={s.navAvatar}><Avatar name={name} url={avatarUrl} size={34} /></span><span>Profile</span>
        </Link>
        <div className={s.moreWrap} ref={moreRef}>
          <button type="button" className={s.navItem} aria-expanded={more} aria-haspopup="menu" onClick={() => setMore(m => !m)}>
            <Nav name="more" /><span>More</span>
          </button>
          {more && (
            <div className={s.moreMenu} role="menu">
              {!isParked('/tinkerai') && <Link role="menuitem" href="/tinkerai"><Nav name="tinker" size={26} />TinkerAI tutorials</Link>}
              {!isParked('/course') && <Link role="menuitem" href="/course"><Course size={18} />Parts course</Link>}
              <a role="menuitem" href={HOME_HREF}><Nav name="learn" size={26} />StemGrid home</a>
              <Link role="menuitem" href="/profile"><Nav name="profile" size={26} />Settings</Link>
              <form action={signOut}><button type="submit" role="menuitem">Log out</button></form>
            </div>
          )}
        </div>
      </div>

      {where && (
        <Link href="/learn#universe" className={s.beacon} title={`You’re in Universe ${where.n}, ${where.world}`}
          style={{ '--tone': where.theme.c, '--tone-dk': where.theme.dk, '--tone-2': where.theme.c2 } as CSSProperties}>
          <span className={s.beaconPlanet}><Planet theme={where.theme} size={72} lit={where.lit} /></span>
          <span className={s.beaconText}>
            <small><i aria-hidden="true" />You’re in</small>
            <b>{where.world}</b>
            <span>Universe {where.n} · {where.part}</span>
            <span className={s.beaconBar} aria-label={`${where.lit} of ${where.total} lessons done`}>
              {Array.from({ length: where.total }, (_, i) => <i key={i} className={i < where.lit ? s.beaconLit : ''} />)}
            </span>
          </span>
        </Link>
      )}
    </nav>
  );
}
