'use client';

/* The frame every page of the learner app shares: the side nav (icons only on laptops, a bottom tab bar on phones) on
   the onboarding's white page. Pages parked in src/lib/parked.ts are left out of the nav. */

import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { signOut } from '@/app/(auth)/actions';
import { HOME_HREF } from '@/lib/hosts';
import { isParked } from '@/lib/parked';
import Avatar from '@/ui/Avatar';
import BrandLogo from '@/ui/BrandLogo';
import o from '@/onboard/onboard.module.css';
import { Course, Nav, type NavIcon } from './art';
import s from './learn.module.css';

export default function Shell({ name, avatarUrl, active, children }: { name: string; avatarUrl: string | null; active: string; children: ReactNode }) {
  return (
    <div className={`${o.page} ${s.shell}`}>
      <SideNav name={name} avatarUrl={avatarUrl} active={active} />
      {children}
    </div>
  );
}

function SideNav({ name, avatarUrl, active }: { name: string; avatarUrl: string | null; active: string }) {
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
    { href: '/learn', label: 'Learn', icon: 'learn' },
    { href: '/simulator', label: 'Simulator', icon: 'sim' },
    { href: '/projects', label: 'Projects', icon: 'projects' },
  ] as { href: string; label: string; icon: NavIcon }[]).filter(it => !isParked(it.href));
  return (
    <nav className={s.side} aria-label="Main">
      <Link href="/learn" className={s.logo} aria-label="StemGrid home"><BrandLogo height={40} /></Link>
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
    </nav>
  );
}

