/* The marketplace page body: a short header, then one shelf per kind of thing in catalog.ts. An open shelf shows its
   items as cards; a shelf that's coming soon shows glowing display pods with mystery silhouettes in them. */

import type { CSSProperties } from 'react';
import { Nav } from '@/learn/art';
import { RARITY, SHELVES, type Item, type Shelf } from './catalog';
import m from './market.module.css';

export default function Market() {
  return (
    <main className={m.market}>
      <div className={m.inner}>
        <header className={m.head}>
          <span className={m.headIcon}><Nav name="market" size={56} /></span>
          <div>
            <h1>Marketplace</h1>
            <p>Collect cool stuff for your adventures.</p>
          </div>
        </header>
        {SHELVES.map(shelf => <ShelfRow key={shelf.id} shelf={shelf} />)}
      </div>
    </main>
  );
}

function ShelfRow({ shelf }: { shelf: Shelf }) {
  const soon = shelf.soon || shelf.items.length === 0;
  return (
    <section className={`${m.shelf} ${soon ? m.shelfSoon : ''}`} style={{ '--c': shelf.color } as CSSProperties} aria-labelledby={`shelf-${shelf.id}`}>
      <div className={m.shelfHead}>
        <h2 id={`shelf-${shelf.id}`}>{shelf.name}</h2>
        {soon && <span className={m.tag}>Coming soon</span>}
      </div>
      <p className={m.shelfLine}>{shelf.line}</p>
      {soon ? <Pods /> : (
        <div className={m.grid}>{shelf.items.map(it => <ItemCard key={it.id} item={it} color={shelf.color} />)}</div>
      )}
    </section>
  );
}

/* ---------------------------------------------------------------- an item on sale */
function ItemCard({ item, color }: { item: Item; color: string }) {
  const r = RARITY[item.rarity];
  return (
    <article className={m.card} style={{ '--c': item.color ?? color, '--r': r.color } as CSSProperties}>
      <div className={m.cardArt}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.art} alt="" loading="lazy" />
      </div>
      <span className={m.rarity}>{r.label}</span>
      <h3>{item.name}</h3>
      <p>{item.line}</p>
      <button type="button" className={m.buy} disabled title="Buying opens soon">
        {item.price === 0 ? 'Free' : item.price.toLocaleString()}
      </button>
    </article>
  );
}

/* ---------------------------------------------------------------- coming soon: mystery characters in display pods */
const POD_COLORS = ['#8b5cf6', '#1c9bf0', '#f5a524', '#21a84a'];

function Pods() {
  return (
    <div className={m.pods} aria-hidden="true">
      {SILHOUETTES.map((shape, i) => (
        <div key={i} className={m.pod} style={{ '--p': POD_COLORS[i], '--d': `${i * -0.8}s` } as CSSProperties}>
          <div className={m.podGlass}>
            <svg viewBox="0 0 100 100" className={m.who}>{shape}</svg>
            <span className={m.q}>?</span>
          </div>
          <div className={m.podBase} />
        </div>
      ))}
    </div>
  );
}

/* four different shapes, so it's clear these are different characters, all hidden in shadow */
const SILHOUETTES = [
  // a round bot with an antenna
  <g key="a"><circle cx="50" cy="16" r="5" /><rect x="48" y="18" width="4" height="12" /><rect x="22" y="28" width="56" height="44" rx="22" /><rect x="32" y="70" width="10" height="20" rx="4" /><rect x="58" y="70" width="10" height="20" rx="4" /></g>,
  // a tall one with two little ears
  <g key="b"><path d="M30 34 26 12l14 12zM70 34l4-22-14 12z" /><rect x="28" y="22" width="44" height="40" rx="18" /><rect x="34" y="58" width="32" height="32" rx="12" /></g>,
  // a bulb-headed spark
  <g key="c"><circle cx="50" cy="36" r="24" /><rect x="38" y="56" width="24" height="12" rx="3" /><rect x="40" y="66" width="20" height="6" rx="2" /><path d="M36 72h28l-6 18H42z" /></g>,
  // a squat crab-bot with claws
  <g key="d"><rect x="26" y="40" width="48" height="34" rx="14" /><circle cx="16" cy="44" r="10" /><circle cx="84" cy="44" r="10" /><rect x="30" y="72" width="8" height="18" rx="3" /><rect x="62" y="72" width="8" height="18" rx="3" /><rect x="40" y="26" width="4" height="16" /><rect x="56" y="26" width="4" height="16" /></g>,
];
