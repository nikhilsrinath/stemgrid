'use client';

/* The marketplace: a bright, game-like store where Sparks buy characters, suits for Max and more later. Everything on
   it comes from catalog.ts, laid out the same way for every section:
   - the top bar: the store's name and your Sparks
   - the featured item, big, on its display stand (live 3D when it has a model)
   - one tab per section; an open section shows its items as cards (topped up with mystery boxes, so a short shelf
     still looks like a store), a section that's coming soon shows locked mystery boxes
   - tapping an item opens its sheet (turn it around, try its poses, buy it); buying plays the unlock moment.
   Sparks and what you own come from wallet.ts (saved in Supabase). */

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { sfx } from '@/onboard/sound';
import { featuredItem, isOpen, RARITY, SECTIONS, sectionItems, type Item, type Section, type SectionId } from './catalog';
import { Lock, Mystery, SectionIcon, Spark, Tick } from './icons';
import { MODELS } from './models';
import Showroom from './Showroom';
import { HEARTS_BUY_DAY, HEARTS_DAY } from '@/lib/learner';
import { useWallet, type Wallet as WalletData } from './wallet';
import m from './market.module.css';

type Wallet = ReturnType<typeof useWallet>;

const rarityVars = (it: Item) => ({
  '--r': RARITY[it.rarity].color, '--r-dk': RARITY[it.rarity].deep,
  ...(it.stage && { '--s': it.stage.color, '--s-dk': it.stage.deep }),
}) as CSSProperties;

/** live: false is the dev preview, where buying only changes the page */
export default function Market({ wallet: initial, live = true }: { wallet: WalletData; live?: boolean }) {
  const wallet = useWallet(initial, live);
  const [tab, setTab] = useState<SectionId>(SECTIONS.find(isOpen)?.id ?? SECTIONS[0].id);
  const [open, setOpen] = useState<Item | null>(null);
  const [unlocked, setUnlocked] = useState<Item | null>(null);
  const featured = featuredItem();
  const section = SECTIONS.find(s => s.id === tab)!;

  const show = (it: Item) => { sfx.tap(); setOpen(it); };
  const bought = (it: Item) => { setOpen(null); setUnlocked(it); };

  return (
    <main className={m.market}>
      <div className={m.inner}>
        <header className={m.top}>
          <h1>Marketplace</h1>
          <Sparks n={wallet.sparks} ready={wallet.ready} />
        </header>

        {featured && <Featured item={featured} wallet={wallet} onOpen={() => show(featured)} />}

        <div className={m.tabs} role="tablist" aria-label="Store sections">
          {SECTIONS.map(s => {
            const on = s.id === tab, live = isOpen(s);
            return (
              <button key={s.id} type="button" role="tab" id={`tab-${s.id}`} aria-selected={on} aria-controls={`panel-${s.id}`}
                className={`${m.tab} ${on ? m.tabOn : ''}`} style={{ '--c': s.color } as CSSProperties}
                onClick={() => { if (!on) { sfx.pick(); setTab(s.id); } }}>
                <SectionIcon name={s.icon} />
                <span>{s.name}</span>
                {live ? <b>{sectionItems(s.id).length}</b> : <i><Lock size={13} />Soon</i>}
              </button>
            );
          })}
        </div>

        <section id={`panel-${section.id}`} role="tabpanel" aria-labelledby={`tab-${section.id}`} key={section.id} className={m.panel}>
          {isOpen(section) ? <Shelf section={section} wallet={wallet} onOpen={show} /> : <Soon section={section} />}
        </section>
      </div>

      {open && <Sheet item={open} wallet={wallet} onClose={() => setOpen(null)} onBought={bought} />}
      {unlocked && <Unlock item={unlocked} onDone={() => setUnlocked(null)} />}
    </main>
  );
}

/* ---------------------------------------------------------------- your Sparks, counting when they change */
function Sparks({ n, ready }: { n: number; ready: boolean }) {
  const shown = useCount(n, ready);
  return (
    <div className={m.coins} aria-label={`${n} Sparks`} aria-live="polite">
      <Spark size={34} />
      <span>{ready ? shown.toLocaleString() : '–'}</span>
    </div>
  );
}

/* counts to a new value; the first real value (when the wallet has been read) just appears */
function useCount(target: number, live: boolean) {
  const [v, setV] = useState(target);
  const from = useRef(target), was = useRef(live);
  useEffect(() => {
    const start = from.current;
    if (!was.current || !live) { was.current = live; from.current = target; setV(target); return; }
    if (start === target) return;
    const t0 = performance.now(), dur = Math.min(900, 250 + Math.abs(target - start) * 2);
    let raf = 0, tick = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const next = Math.round(start + (target - start) * (1 - (1 - k) ** 3));
      if (t - tick > 70 && k < 1) { tick = t; sfx.count(); }
      from.current = next; setV(next);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, live]);
  return v;
}

/* ---------------------------------------------------------------- the featured item */
function Featured({ item, wallet, onOpen }: { item: Item; wallet: Wallet; onOpen: () => void }) {
  const r = RARITY[item.rarity], own = wallet.owns(item.id);
  return (
    <section className={m.featured} style={rarityVars(item)} aria-labelledby="featured-name">
      <div className={m.rays} aria-hidden="true" />
      <div className={m.featStage}>
        <Stand><Showroom item={item} picture={item.hero} pose={item.model ? MODELS[item.model]?.hero : undefined} /></Stand>
      </div>
      <div className={m.featText}>
        <span className={m.ribbon}>Featured{item.tag === 'new' ? ' · New' : ''}</span>
        <span className={m.rarity}>{r.label} {sectionName(item.section)}</span>
        <h2 id="featured-name">{item.name}</h2>
        <p>{item.line}</p>
        {own
          ? <button type="button" className={`${m.btn} ${m.btnOwned}`} onClick={onOpen}><Tick />Yours</button>
          : <button type="button" className={m.btn} onClick={onOpen}><Spark size={26} />{price(item)}</button>}
      </div>
    </section>
  );
}

const sectionName = (id: SectionId) => {
  const s = SECTIONS.find(x => x.id === id)!;
  return s.id === 'characters' ? 'character' : s.name.toLowerCase();
};
const price = (it: Item) => (it.price === 0 ? 'Free' : it.price.toLocaleString());

/* a display stand: the item stands on a round, glowing base */
function Stand({ children, small }: { children: ReactNode; small?: boolean }) {
  return (
    <div className={`${m.stand} ${small ? m.standSmall : ''}`}>
      {children}
      <div className={m.base} aria-hidden="true" />
    </div>
  );
}

/* ---------------------------------------------------------------- an open section */
const MIN_SLOTS = 4;

function Shelf({ section, wallet, onOpen }: { section: Section; wallet: Wallet; onOpen: (it: Item) => void }) {
  const items = sectionItems(section.id);
  const fill = Math.max(0, MIN_SLOTS - items.length);
  return (
    <div className={m.grid}>
      {items.map(it => <Card key={it.id} item={it} wallet={wallet} onOpen={() => onOpen(it)} />)}
      {Array.from({ length: fill }, (_, i) => <MysteryCard key={i} color={section.color} i={i} />)}
    </div>
  );
}

function Card({ item, wallet, onOpen }: { item: Item; wallet: Wallet; onOpen: () => void }) {
  const r = RARITY[item.rarity], own = wallet.owns(item.id), short = !own && wallet.ready && wallet.sparks < item.price;
  return (
    <button type="button" className={`${m.card} ${own ? m.cardOwned : ''}`} style={rarityVars(item)} onClick={onOpen}
      aria-label={`${item.name}, ${r.label}, ${own ? 'yours' : `${price(item)} Sparks`}`}>
      {item.tag === 'new' && !own && <span className={m.newTag}>New</span>}
      <span className={m.cardArt}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.art} alt="" loading="lazy" draggable={false} />
      </span>
      <span className={m.cardRarity}>{r.label}</span>
      <span className={m.cardName}>{item.name}</span>
      {item.kind && <span className={m.cardRarity}>You have {wallet.held(item)}/{wallet.most(item)}</span>}
      {own
        ? <span className={`${m.price} ${m.priceOwned}`}><Tick size={16} />Yours</span>
        : <span className={`${m.price} ${short ? m.priceShort : ''}`}><Spark size={22} />{price(item)}</span>}
    </button>
  );
}

function MysteryCard({ color, i }: { color: string; i: number }) {
  return (
    <div className={m.mystery} style={{ '--c': color, '--d': `${i * -0.7}s` } as CSSProperties} aria-hidden="true">
      <span className={m.mysteryBox}><Mystery color={color} /></span>
      <span className={m.mysteryText}><Lock size={13} />Coming soon</span>
    </div>
  );
}

/* ---------------------------------------------------------------- a section that isn't open yet */
function Soon({ section }: { section: Section }) {
  return (
    <div className={m.soon} style={{ '--c': section.color } as CSSProperties}>
      <div className={m.soonHead}>
        <SectionIcon name={section.icon} size={44} />
        <div>
          <h2>{section.name}</h2>
          <p><Lock size={14} />Coming soon</p>
        </div>
      </div>
      <div className={m.grid}>
        {Array.from({ length: MIN_SLOTS }, (_, i) => <MysteryCard key={i} color={section.color} i={i} />)}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- an item's sheet: look closer, then buy */
function Sheet({ item, wallet, onClose, onBought }: { item: Item; wallet: Wallet; onClose: () => void; onBought: (it: Item) => void }) {
  const r = RARITY[item.rarity], own = wallet.owns(item.id);
  const model = item.model ? MODELS[item.model] : undefined, poses = model?.poses ?? [];
  const [pose, setPose] = useState(model?.art ?? 'idle');
  const [live, setLive] = useState(false);   // poses only work on the 3D model, not the picture
  const [shake, setShake] = useState(false);
  const need = Math.max(0, item.price - wallet.sparks);
  const [busy, setBusy] = useState(false);
  const section = SECTIONS.find(s => s.id === item.section)!;
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', key);
    const was = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', key); document.body.style.overflow = was; };
  }, [onClose]);

  const buy = async () => {
    if (busy) return;
    setBusy(true);
    const res = await wallet.buy(item).catch(() => ({ ok: false as const, reason: 'error' as const }));
    setBusy(false);
    if (res.ok) { sfx.fanfare(); onBought(item); return; }
    sfx.wrong(); setShake(true); setTimeout(() => setShake(false), 500);
  };

  return (
    <div className={m.scrim} onClick={onClose}>
      <div className={m.sheet} style={rarityVars(item)} role="dialog" aria-modal="true" aria-labelledby="sheet-name" onClick={e => e.stopPropagation()}>
        <button ref={closeRef} type="button" className={m.close} onClick={onClose} aria-label="Close">×</button>
        <div className={m.sheetStage}>
          <div className={m.rays} aria-hidden="true" />
          <Stand><Showroom item={item} pose={pose} onLive={() => setLive(true)} /></Stand>
          {live && poses.length > 1 && (
            <div className={m.poses} role="group" aria-label="Poses">
              {poses.map(p => (
                <button key={p.id} type="button" aria-pressed={pose === p.id} onClick={() => { sfx.tap(); setPose(p.id); }}>{p.name}</button>
              ))}
            </div>
          )}
        </div>
        <div className={m.sheetText}>
          <span className={m.rarity}>{r.label} {sectionName(item.section)}</span>
          <h2 id="sheet-name">{item.name}</h2>
          <p>{item.line}</p>
          {item.kind === 'freeze' && <p className={m.need}>You have {wallet.held(item)} of {wallet.most(item)}. One is used for each day you miss.</p>}
          {item.kind === 'heart' && <p className={m.need}>You have {wallet.held(item)} of {wallet.most(item)}. A new lesson uses one, and you get {HEARTS_DAY} free every day.</p>}
          {wallet.full(item) ? (
            <span className={`${m.btn} ${m.btnOwned} ${m.btnStatic}`}><Tick />All {wallet.most(item)} full</span>
          ) : wallet.limited(item) ? (
            <>
              <span className={`${m.btn} ${m.btnOwned} ${m.btnStatic}`}><Tick />{HEARTS_BUY_DAY} bought today</span>
              <p className={m.need}>You can buy more tomorrow.</p>
            </>
          ) : own ? (
            section.wear
              ? <button type="button" className={`${m.btn} ${wallet.wears(item) ? m.btnOwned : ''}`} onClick={() => { sfx.pick(); wallet.wear(item); }}>
                  {wallet.wears(item) ? <><Tick />Wearing</> : 'Wear it'}
                </button>
              : <span className={`${m.btn} ${m.btnOwned} ${m.btnStatic}`}><Tick />In your crew</span>
          ) : need > 0 && wallet.ready ? (
            <>
              <button type="button" className={`${m.btn} ${m.btnShort} ${shake ? m.shake : ''}`} onClick={buy}>
                <Spark size={26} />{price(item)}
              </button>
              <p className={m.need}>{need.toLocaleString()} more Sparks to go. <Link href="/learn">Earn them in lessons</Link></p>
            </>
          ) : (
            <button type="button" className={m.btn} onClick={buy} disabled={!wallet.ready || busy}>
              Buy for <Spark size={26} />{price(item)}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- the unlock moment */
const CONFETTI = Array.from({ length: 36 }, (_, i) => ({
  x: (i * 37) % 100, d: (i * 0.07) % 1.2, s: 0.7 + ((i * 13) % 6) / 10, r: (i * 47) % 360,
  c: ['#e3121b', '#ffc42e', '#3b6df6', '#21a84a', '#a855f7', '#ff7a2e'][i % 6],
}));

function Unlock({ item, onDone }: { item: Item; onDone: () => void }) {
  const r = RARITY[item.rarity], section = SECTIONS.find(s => s.id === item.section)!;
  const go = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    go.current?.focus();
    const t = setTimeout(() => sfx.twinkle(), 450);
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onDone(); };
    addEventListener('keydown', key);
    return () => { clearTimeout(t); removeEventListener('keydown', key); };
  }, [onDone]);

  return (
    <div className={m.unlock} style={rarityVars(item)} role="dialog" aria-modal="true" aria-labelledby="unlock-title">
      <div className={m.unlockRays} aria-hidden="true" />
      <div className={m.confetti} aria-hidden="true">
        {CONFETTI.map((c, i) => (
          <i key={i} style={{ left: `${c.x}%`, background: c.c, animationDelay: `${c.d}s`, '--s': c.s, '--rot': `${c.r}deg` } as CSSProperties} />
        ))}
      </div>
      <div className={m.unlockBody}>
        <small className={m.unlockKicker}>{item.kind ? 'Got it!' : 'Unlocked!'}</small>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.hero ?? item.art} alt="" className={m.unlockArt} draggable={false} />
        <span className={m.rarity}>{r.label}</span>
        <h2 id="unlock-title">{item.name}</h2>
        <p>{item.kind === 'freeze' ? 'Miss a day and your streak stays safe.' : item.kind === 'heart' ? 'One more new lesson today!' : section.wear ? 'Ready for Max to wear.' : 'Joined your crew!'}</p>
        <button ref={go} type="button" className={m.btn} onClick={() => { sfx.tap(); onDone(); }}>Awesome!</button>
      </div>
    </div>
  );
}
