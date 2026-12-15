'use client';

/* The marketplace: a bright, game-like store where Sparks buy characters, suits for Max and more later. Everything on
   it comes from catalog.ts. On top: the store's name and your Sparks, then its tabs, Home first, then one per section.
   - Home: the featured item big on its display stand (live 3D when it has a model), then each section's shelf
     (cards topped up with mystery boxes; a section that's coming soon shows locked mystery boxes).
   - Characters: the character select. Every character as a tile on the left (Max first, everyone's from the start),
     the one you're looking at big and live in 3D on the right, with its poses and one button: Pick it, Buy it, or
     Picked. A tick marks the character you picked (learner_progress.buddy; Max until you pick another). On a phone or
     small tablet (≤ 860px) the tab shows only the roster, and tapping a character slides up a sheet from the bottom
     with all of the right-hand side: it live in 3D, its name, poses and the button (drag it down or tap outside to close).
   - Any other section: its shelf; tapping an item opens its sheet (turn it, try its poses, buy it).
   Buying plays the unlock moment. Sparks and what you own come from wallet.ts (saved in Supabase). */

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import { MaxProvider, useMax } from '@/onboard/Max';
import type { Mood } from '@/onboard/stage';
import { sfx } from '@/onboard/sound';
import { featuredItem, isOpen, RARITY, SECTIONS, sectionItems, shelfItems, type Item, type Section, type SectionId } from './catalog';
import { Lock, Mystery, SectionIcon, Shop, Spark, Tick } from './icons';
import { MAX_POSES, MODELS } from './models';
import Showroom from './Showroom';
import { HEARTS_BUY_DAY, HEARTS_DAY } from '@/lib/learner';
import { useWallet, type Wallet as WalletData } from './wallet';
import m from './market.module.css';

type Wallet = ReturnType<typeof useWallet>;
type Tab = 'home' | SectionId;

const rarityVars = (it: Item) => ({
  '--r': RARITY[it.rarity].color, '--r-dk': RARITY[it.rarity].deep,
  ...(it.stage && { '--s': it.stage.color, '--s-dk': it.stage.deep }),
}) as CSSProperties;

const HOME = { color: '#ff8303' };

/* phones and small tablets, where the character select is the roster plus a bottom sheet */
const PHONE = '(max-width: 860px)';
const onMedia = (cb: () => void) => { const q = matchMedia(PHONE); q.addEventListener('change', cb); return () => q.removeEventListener('change', cb); };
const usePhone = () => useSyncExternalStore(onMedia, () => matchMedia(PHONE).matches, () => false);

/** live: false is the dev preview, where buying only changes the page */
export default function Market({ wallet: initial, live = true }: { wallet: WalletData; live?: boolean }) {
  const wallet = useWallet(initial, live);
  const [tab, setTab] = useState<Tab>('home');
  const [open, setOpen] = useState<Item | null>(null);
  const [unlocked, setUnlocked] = useState<Item | null>(null);
  // the character on show in the Characters tab: the picked one, until another is tapped
  const [look, setLook] = useState<string>(wallet.buddy);
  const [charSheet, setCharSheet] = useState(false);   // on a phone: the character's sheet is up
  const phone = usePhone();
  const featured = featuredItem();
  const section = SECTIONS.find(s => s.id === tab);

  const go = (t: Tab) => { if (t !== tab) { sfx.pick(); setTab(t); scrollTo({ top: 0, behavior: 'smooth' }); } };
  // ?tab=<section id> opens that tab (the Sparks and streak sheets on /learn link straight to it); tidied out of the address
  useEffect(() => {
    const url = new URL(location.href), t = url.searchParams.get('tab');
    if (!t) return;
    if (SECTIONS.some(x => x.id === t)) setTab(t as Tab);
    url.searchParams.delete('tab'); history.replaceState(history.state, '', url);
  }, []);
  // a character opens in the Characters tab; anything else in its sheet
  const show = (it: Item) => {
    if (it.section === 'characters') { setLook(it.id); go('characters'); if (phone) setCharSheet(true); return; }
    sfx.tap(); setOpen(it);
  };
  const bought = (it: Item) => { setOpen(null); setUnlocked(it); };

  return (
    <main className={`${m.market} ${tab === 'characters' && !phone ? m.fit : ''}`}>
      <div className={m.inner}>
        <header className={m.top}>
          <h1>Marketplace</h1>
          <Sparks n={wallet.sparks} ready={wallet.ready} />
        </header>

        <div className={m.tabs} role="tablist" aria-label="Store">
          <TabButton id="home" on={tab === 'home'} color={HOME.color} onClick={() => go('home')} icon={<Shop />} name="Home" />
          {SECTIONS.map(s => (
            <TabButton key={s.id} id={s.id} on={s.id === tab} color={s.color} onClick={() => go(s.id)}
              icon={<SectionIcon name={s.icon} />} name={s.name}
              badge={isOpen(s) ? <b>{sectionItems(s.id).length}</b> : <i><Lock size={13} />Soon</i>} />
          ))}
        </div>

        <section id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab} className={m.panel}>
          {tab === 'home' ? (
            <>
              {featured && <Featured item={featured} wallet={wallet} onOpen={() => show(featured)} />}
              {SECTIONS.map(s => (
                <div key={s.id} className={m.row}>
                  <div className={m.rowHead} style={{ '--c': s.color } as CSSProperties}>
                    <SectionIcon name={s.icon} size={34} />
                    <h2>{s.name}</h2>
                    <button type="button" onClick={() => go(s.id)}>See all<span aria-hidden="true">›</span></button>
                  </div>
                  {isOpen(s) ? <Shelf section={s} wallet={wallet} onOpen={show} /> : <Boxes section={s} />}
                </div>
              ))}
            </>
          ) : section?.id === 'characters' ? (
            phone
              ? <Characters wallet={wallet} look={look} onLook={setLook} onBought={bought} sheet={charSheet} onSheet={setCharSheet} />
              : <MaxProvider screen="market"><Characters wallet={wallet} look={look} onLook={setLook} onBought={bought} /></MaxProvider>
          ) : section && isOpen(section) ? <Shelf section={section} wallet={wallet} onOpen={show} />
            : section && <Soon section={section} />}
        </section>
      </div>

      {open && <Sheet item={open} wallet={wallet} onClose={() => setOpen(null)} onBought={bought} />}
      {unlocked && <Unlock item={unlocked} onDone={() => setUnlocked(null)} />}
    </main>
  );
}

function TabButton({ id, on, color, onClick, icon, name, badge }: {
  id: string; on: boolean; color: string; onClick: () => void; icon: ReactNode; name: string; badge?: ReactNode;
}) {
  return (
    <button type="button" role="tab" id={`tab-${id}`} aria-selected={on} aria-controls={`panel-${id}`}
      className={`${m.tab} ${on ? m.tabOn : ''}`} style={{ '--c': color } as CSSProperties} onClick={onClick}>
      {icon}
      <span>{name}</span>
      {badge}
    </button>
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
  const items = shelfItems(section.id);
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
      <Boxes section={section} />
    </div>
  );
}

function Boxes({ section }: { section: Section }) {
  return (
    <div className={`${m.grid} ${m.boxes}`}>
      {Array.from({ length: MIN_SLOTS }, (_, i) => <MysteryCard key={i} color={section.color} i={i} />)}
    </div>
  );
}

/* ---------------------------------------------------------------- the character select
   Modelled on a game's: the roster on the left, every character as a portrait card (its headshot on a sunburst in
   its own colour, like StemGrid's app icon), and on the right, with no box round it, the one you're looking at,
   standing live on a glowing podium under its name, with its poses and one big button. */
const ROSTER_SLOTS = 6;

function Characters({ wallet, look, onLook, onBought, sheet, onSheet }: {
  wallet: Wallet; look: string; onLook: (id: string) => void; onBought: (it: Item) => void;
  /** on a phone only: whether the character's bottom sheet is up, and how to raise or close it */
  sheet?: boolean; onSheet?: (up: boolean) => void;
}) {
  const items = sectionItems('characters');
  const item = items.find(it => it.id === look) ?? items[0];
  const section = SECTIONS.find(s => s.id === 'characters')!;
  const mine = items.filter(it => wallet.owns(it.id)).length;
  const fill = Math.max(0, ROSTER_SLOTS - items.length);

  return (
    <div className={m.roster}>
      <div className={m.rosterList}>
        <div className={m.rosterHead}>
          <h2>Characters</h2>
          <span className={m.rosterCount}>Yours <b>{mine}</b>/{items.length}</span>
        </div>
        <div className={m.rosterGrid} role="listbox" aria-label="Characters">
          {items.map((it, i) => {
            const own = wallet.owns(it.id), picked = wallet.buddy === it.id, on = it.id === item.id;
            return (
              <button key={it.id} type="button" role="option" aria-selected={on} style={{ ...rarityVars(it), '--i': i } as CSSProperties}
                className={`${m.tile} ${on ? m.tileOn : ''}`}
                aria-label={`${it.name}${picked ? ', picked' : own ? ', yours' : `, ${price(it)} Sparks`}`}
                onClick={() => {
                  if (onSheet) { sfx.tap(); onLook(it.id); onSheet(true); return; }
                  if (!on) { sfx.tap(); onLook(it.id); }
                }}>
                <Portrait item={it} />
                <span className={m.tileName}>{it.name}</span>
                {picked
                  ? <span className={m.tilePicked} aria-hidden="true"><Tick size={20} /></span>
                  : !own && <span className={m.tileLock} aria-hidden="true"><Lock size={15} /></span>}
                {!own && <span className={m.tilePrice}><Spark size={17} />{price(it)}</span>}
              </button>
            );
          })}
          {Array.from({ length: fill }, (_, i) => (
            <div key={i} className={m.tileSoon} style={{ '--c': section.color, '--d': `${i * -0.7}s` } as CSSProperties} aria-hidden="true">
              <span className={m.tileSoonArt}><span className={m.mysteryBox}><Mystery color={section.color} /></span></span>
              <span className={m.tileName}><Lock size={12} />Soon</span>
            </div>
          ))}
        </div>
      </div>

      {onSheet
        ? sheet && <CharSheet item={item} wallet={wallet} onClose={() => onSheet(false)} onBought={it => { onSheet(false); onBought(it); }} />
        : <Showcase key={item.id} item={item} wallet={wallet} onBought={onBought} />}
    </div>
  );
}

/** On a phone: the character's sheet, sliding up from the bottom with everything the right-hand side shows on a
    computer. It has its own Max (MaxProvider), so he stands in the sheet and moves with it. Drag the handle down, tap
    outside, press Escape or × to close. */
function CharSheet({ item, wallet, onClose, onBought }: { item: Item; wallet: Wallet; onClose: () => void; onBought: (it: Item) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ y: number; id: number } | null>(null);
  const [dy, setDy] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', key);
    const was = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', key); document.body.style.overflow = was; };
  }, [onClose]);

  const down = (e: React.PointerEvent) => { drag.current = { y: e.clientY, id: e.pointerId }; e.currentTarget.setPointerCapture(e.pointerId); setHeld(true); };
  const move = (e: React.PointerEvent) => { if (drag.current?.id === e.pointerId) setDy(Math.max(0, e.clientY - drag.current.y)); };
  const up = (e: React.PointerEvent) => {
    if (drag.current?.id !== e.pointerId) return;
    drag.current = null; setHeld(false);
    if (dy > 110) onClose(); else setDy(0);
  };

  return (
    <div className={m.charScrim} onClick={onClose} style={{ opacity: dy ? Math.max(0.4, 1 - dy / 500) : undefined }}>
      <div className={m.charSheet} role="dialog" aria-modal="true" aria-label={item.name} onClick={e => e.stopPropagation()}
        style={{ ...rarityVars(item), transform: dy ? `translateY(${dy}px)` : undefined, transition: held ? 'none' : undefined }}>
        <div className={m.grab} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} aria-hidden="true"><span /></div>
        <button ref={closeRef} type="button" className={`${m.close} ${m.charClose}`} onClick={onClose} aria-label="Close">×</button>
        <div className={m.charSheetBody}>
          <MaxProvider screen="market-sheet">
            <Showcase key={item.id} item={item} wallet={wallet} onBought={onBought} />
          </MaxProvider>
        </div>
      </div>
    </div>
  );
}

/** A character's portrait, as in StemGrid's app icon: its headshot (a white sticker outline round it) on a sunburst
    in the character's own colour, with a little electricity. The colour comes from the item (`stage`), so every
    character matches without new art beyond its headshot. */
export function Portrait({ item, className = '' }: { item: Item; className?: string }) {
  return (
    <span className={`${m.portrait} ${className}`} style={rarityVars(item)}>
      <span className={m.portraitRays} aria-hidden="true" />
      <svg className={m.portraitFx} viewBox="0 0 100 100" aria-hidden="true">
        {[[10, 14, 15, -20], [90, 12, 13, 23], [9, 86, 12, 14], [91, 85, 13, -17]].map(([x, y, h, r], i) => (
          <path key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${h})`} className={m.bolt}
            d="M.12-.5-.2.06H.02L-.12.5.24-.1H.02L.16-.5Z" />
        ))}
        {[[30, 9, 3], [75, 7, 2.2], [6, 47, 2.4], [95, 44, 2.8]].map(([x, y, r], i) => (
          <path key={i} className={m.sparkle}
            d={`M${x} ${y - r * 1.6}Q${x} ${y} ${x + r * 1.6} ${y}Q${x} ${y} ${x} ${y + r * 1.6}Q${x} ${y} ${x - r * 1.6} ${y}Q${x} ${y} ${x} ${y - r * 1.6}Z`} />
        ))}
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.face ?? item.art} alt="" draggable={false} className={m.portraitFace} />
    </span>
  );
}

/** The character on show: its name, then the live figure on a podium in its colour, its poses and the one button. */
function Showcase({ item, wallet, onBought }: { item: Item; wallet: Wallet; onBought: (it: Item) => void }) {
  const r = RARITY[item.rarity], own = wallet.owns(item.id), picked = wallet.buddy === item.id;
  const model = item.model ? MODELS[item.model] : undefined;
  const poses = item.mascot ? MAX_POSES : model?.poses ?? [];
  const [pose, setPose] = useState<string>(item.mascot ? 'wave' : model?.art ?? 'idle');
  const [live, setLive] = useState(false);
  const [busy, setBusy] = useState(false);
  const [shake, setShake] = useState(false);
  const need = Math.max(0, item.price - wallet.sparks);

  const nope = () => { sfx.wrong(); setShake(true); setTimeout(() => setShake(false), 500); };
  const pick = async () => {
    if (busy) return;
    setBusy(true);
    const ok = await wallet.pick(item).catch(() => false);
    setBusy(false);
    if (ok) sfx.twinkle(); else nope();
  };
  const buy = async () => {
    if (busy) return;
    setBusy(true);
    const res = await wallet.buy(item).catch(() => ({ ok: false as const, reason: 'error' as const }));
    setBusy(false);
    if (res.ok) { sfx.fanfare(); onBought(item); } else nope();
  };

  return (
    <div className={m.show} style={rarityVars(item)}>
      <div className={m.showGlow} aria-hidden="true" />
      <div className={m.showHead}>
        <span className={m.gem}>{r.label}</span>
        <h2>{item.name}</h2>
      </div>
      <p className={m.showLine}>{item.line}</p>

      {/* the figure takes all the room left: as big as the column's width and height allow */}
      <div className={m.stageBox}>
        <div className={m.podiumWrap}>
          <div className={m.fig}>
            {item.mascot
              ? <MaxFigure item={item} mood={pose as Mood} onLive={() => setLive(true)} />
              : <Showroom item={item} pose={pose} onLive={() => setLive(true)} />}
          </div>
          <div className={m.podium} aria-hidden="true"><span /></div>
        </div>
      </div>

      <div className={`${m.poseChips} ${live && poses.length > 1 ? '' : m.posesOff}`} role="group" aria-label="Poses">
        {poses.map(p => (
          <button key={p.id} type="button" aria-pressed={pose === p.id} tabIndex={live ? 0 : -1}
            onClick={() => { sfx.tap(); setPose(p.id); }}>{p.name}</button>
        ))}
      </div>

      <div className={m.confirmBox}>
        {picked ? (
          <span className={`${m.confirm} ${m.confirmDone}`}><span><Tick size={26} />Picked</span></span>
        ) : own ? (
          <button type="button" className={`${m.confirm} ${shake ? m.shake : ''}`} onClick={pick} disabled={busy}><span>Pick</span></button>
        ) : need > 0 && wallet.ready ? (
          <>
            <button type="button" className={`${m.confirm} ${m.confirmShort} ${shake ? m.shake : ''}`} onClick={buy}>
              <span><Spark size={30} />{price(item)}</span>
            </button>
            <p className={m.need}>{need.toLocaleString()} more Sparks to go. <Link href="/learn">Earn them in lessons</Link></p>
          </>
        ) : (
          <button type="button" className={`${m.confirm} ${shake ? m.shake : ''}`} onClick={buy} disabled={!wallet.ready || busy}>
            <span>Buy <Spark size={30} />{price(item)}</span>
          </button>
        )}
      </div>
    </div>
  );
}

/** Max, live: the app's own Max (MaxProvider) stands on this spot; his picture shows until he's there. */
function MaxFigure({ item, mood, onLive }: { item: Item; mood: Mood; onLive: () => void }) {
  const { guide, failed } = useMax();
  const [here, setHere] = useState(false);
  const live = useRef(onLive); live.current = onLive;
  useEffect(() => {
    if (!guide) return;
    let raf = 0;
    const wait = () => { if (guide.ready) { setHere(true); live.current(); } else raf = requestAnimationFrame(wait); };
    wait();
    return () => cancelAnimationFrame(raf);
  }, [guide]);
  useEffect(() => { if (here) guide?.mood(mood); }, [guide, here, mood]);
  return (
    <div className={m.showroom} role="img" aria-label={item.name}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.art} alt="" className={m.showroomPic} style={{ opacity: here && !failed ? 0 : 1 }} draggable={false} />
      <div data-max-spot="" className={m.maxSpot} />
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
