'use client';

/* The profile page (owner's redesign, 11 Dec 2026: the old white settings page didn't match the app). Deep space,
   or the day sky in a day universe, in the colours of the universe the learner is in (Shell's `where`), like /learn.
   Top to bottom: the player card (picture ringed in the universe's colour, name, @username, role, bio, when they
   joined), four numbers (streak, level, Sparks, lessons), every published universe as a planet with a ring lit per
   lesson done, and the account settings, folded away until opened. Little to read, at the owner's request. */

import Link from 'next/link';
import { type CSSProperties } from 'react';
import type { Profile as ProfileT } from '@/lib/types';
import { xpAt, xpToNext } from '@/lib/learner';
import type { Theme } from '@/learn/course';
import { Flame, Medal } from '@/learn/art';
import Planet from '@/learn/Planet';
import { Spark } from '@/market/icons';
import { occupation } from '@/lib/profile-details';
import Avatar from '@/ui/Avatar';
import { ROLE_INFO } from '../ProfileFields';
import type { ParentRow } from '@/lib/parent';
import ProfileForms from './ProfileForms';
import s from './profile.module.css';

export type PlanetRow = { n: number; world: string; theme: Theme; lit: number; total: number; done: boolean };
type Stats = { streak: number; best: number; level: number; xp: number; sparks: number; lessons: number; universes: number };

export default function Profile({ profile, parent, name, usesPassword, planets, here, stats }: {
  profile: ProfileT; parent: ParentRow | null; name: string; usesPassword: boolean; planets: PlanetRow[]; here: number | null; stats: Stats;
}) {
  const at = planets.find(p => p.n === here) ?? planets[0];
  const tone = at ? ({ '--tone': at.theme.c, '--tone-dk': at.theme.dk, '--tone-2': at.theme.c2 } as CSSProperties) : undefined;
  const role = occupation(profile.occupation ?? '')?.label ?? ROLE_INFO.find(r => r.id === profile.role)?.name;
  const joined = new Date(profile.created_at).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  const p = Math.min(1, Math.max(0, (stats.xp - xpAt(stats.level)) / xpToNext(stats.level)));
  const toNext = Math.max(0, xpAt(stats.level + 1) - stats.xp);

  return (
    <main className={s.page} style={tone}>
      <div className={s.inner}>
        {/* the player card */}
        <section className={s.card} aria-label="Your profile">
          <div className={s.glow} aria-hidden="true" />
          <div className={s.pic}><Avatar name={name} url={profile.avatar_url} size={116} /></div>
          <div className={s.who}>
            <h1>{name}</h1>
            <p className={s.handle}>
              {profile.username && <span>@{profile.username}</span>}
              {role && <span className={s.chip}>{role}</span>}
            </p>
            {profile.bio && <p className={s.bio}>{profile.bio}</p>}
            <p className={s.joined}>Joined {joined}{at && <> · exploring <b>{at.world}</b></>}</p>
          </div>
          <a href="#settings" className={s.edit}>Edit profile</a>
        </section>

        {/* the numbers */}
        <ul className={s.stats} aria-label="Your numbers">
          <li className={s.streak}>
            <Flame on={stats.streak > 0} size={34} />
            <b>{stats.streak}</b><span>day streak</span>
            <small>Best {stats.best}</small>
          </li>
          <li className={s.level}>
            <Medal level={stats.level} size={34} />
            <b>Level {stats.level}</b>
            <span className={s.bar} style={{ '--p': p } as CSSProperties} aria-label={`${toNext} XP to level ${stats.level + 1}`}><i /></span>
            <small>{toNext} XP to level {stats.level + 1}</small>
          </li>
          <li className={s.sparks}>
            <Spark size={34} />
            <b>{stats.sparks.toLocaleString()}</b><span>Sparks</span>
            <small><Link href="/marketplace">Spend them</Link></small>
          </li>
          <li className={s.lessons}>
            <span className={s.lessonsIcon} aria-hidden="true">✓</span>
            <b>{stats.lessons}</b><span>lessons done</span>
            <small>{stats.universes} universe{stats.universes === 1 ? '' : 's'} complete</small>
          </li>
        </ul>

        {/* the planets */}
        {planets.length > 0 && (
          <section className={s.worlds} aria-labelledby="worlds-h">
            <h2 id="worlds-h">Your universes</h2>
            <ol className={s.planets}>
              {planets.map(pl => (
                <li key={pl.n} data-done={pl.done || undefined} data-here={pl.n === here || undefined} data-none={!pl.lit && !pl.done || undefined}
                  style={{ '--c': pl.theme.c } as CSSProperties}>
                  <Planet theme={pl.theme} size={150} rings={pl.total || 4} lit={pl.lit} dim={!pl.lit && !pl.done && pl.n !== here} className={s.planet} />
                  <b>{pl.world}</b>
                  <small>{pl.done ? 'Complete' : `${pl.lit} of ${pl.total} lessons`}</small>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* settings, folded away */}
        <section id="settings" className={s.settings} aria-labelledby="settings-h">
          <h2 id="settings-h">Settings</h2>
          <ProfileForms profile={profile} parent={parent} usesPassword={usesPassword} />
        </section>
      </div>
    </main>
  );
}
