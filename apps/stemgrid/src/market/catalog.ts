/* The marketplace's catalog: everything the store sells, as data. The page lays itself out from this file, so
   organising the store is editing this file, never the page.

   SECTIONS are the store's aisles (its tabs), in order: Characters, Max's suits, and later more kinds. A section with
   `soon` (or with no items yet) shows as a locked tab with mystery boxes until it opens.
   ITEMS are what's on sale. Each one names its `section`. Within a section they show in the order written here.
   The item with `featured` is the big one at the top of the store (the first featured item wins).

   To add an item: add its row (id, section, price, wearable) to the store_items table in a new migration, render its picture (square, transparent, ~720px, .webp) into public/market/<section>/<id>.webp and
   add it to ITEMS. A character built in packages/characters can also give `model` (its id in models.ts) so it can be
   turned around in 3D in the showroom; without one the picture is shown.
   To open a section: add items to it and drop `soon`. To add a new kind of thing: add a section.
   An item with `kind: 'freeze'` is a streak freeze: bought again and again (up to FREEZE_MAX held), never "owned";
   its store_items row has kind 'freeze'. An item with `kind: 'heart'` is a heart (one more new lesson today): bought
   again and again, up to HEARTS_MAX held and HEARTS_BUY_DAY a day; its store_items row has kind 'heart'.
   An item with `starter` is everyone's from the start and never sold (Max): its store_items row has active = false.
   The learner picks one character (learner_progress.buddy, pick_character()); Max until they pick another.
   `mascot` means its live 3D is the app's own Max (the onboard bundle, through MaxProvider), not a models.ts model.

   A CHARACTER always has, so every one looks the same in the character select:
   - `face`: its portrait, the headshot in a white sticker outline on a transparent square, framed like StemGrid's app
     icon (public/market/characters/<id>-face.webp, made by `node make-portraits.mjs` in packages/characters);
   - `stage`: its theme colour (and a deeper shade). The store paints the portrait's sunburst, the podium's glow and
     the spotlight behind it in that colour, so a new character only needs its picture and its colour. */

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

export type SectionId = 'characters' | 'power-ups' | 'suits';

export type Section = {
  id: SectionId;
  name: string;          // the tab's name
  icon: 'character' | 'suit' | 'power';
  color: string;         // the section's colour (tab, glow behind its items)
  soon?: boolean;        // locked tab with mystery boxes
  wear?: boolean;        // owned items can be worn by Max (one at a time); otherwise owning is enough
};

export type Item = {
  id: string;            // unique across the store, used in purchases (never change it once sold)
  section: SectionId;
  name: string;
  line: string;          // one short line about it
  art: string;           // picture under /public: square, transparent background
  face?: string;         // a character's portrait: its headshot, transparent (the store draws the sunburst behind it)
  hero?: string;         // a livelier picture for the featured slot and the unlock moment (falls back to art)
  model?: string;        // a 3D model in models.ts, for the showroom
  price: number;         // in Sparks; 0 = free. Must match its row in the store_items table (the server charges that one)
  rarity: Rarity;
  tag?: 'new' | 'limited';
  featured?: boolean;
  kind?: 'freeze' | 'heart';   // a power-up bought many times: a streak freeze (up to FREEZE_MAX) or a heart
  stage?: { color: string; deep: string };  // colours its display (rays, glow, stand) instead of its rarity's
  starter?: boolean;     // everyone's from the start, never sold (not on the shelves, first in its section)
  mascot?: boolean;      // drawn live by the app's own Max
};

export const SECTIONS: Section[] = [
  { id: 'characters', name: 'Characters', icon: 'character', color: '#3b6df6' },
  { id: 'power-ups', name: 'Power-ups', icon: 'power', color: '#1aa3e8' },
  { id: 'suits', name: 'Max’s suits', icon: 'suit', color: '#e3121b', soon: true, wear: true },
];

export const ITEMS: Item[] = [
  {
    id: 'max', section: 'characters', name: 'Max', line: 'Your guide through every universe.',
    art: '/market/characters/max.webp', face: '/market/characters/max-face.webp', hero: '/market/characters/max-cheer.webp', price: 0, rarity: 'legendary',
    starter: true, mascot: true, stage: { color: '#ff8a1f', deep: '#e2550b' },
  },
  {
    id: 'nikolas', section: 'characters', name: 'Nikolas', line: 'Builds anything with a battery.',
    art: '/market/characters/nikolas.webp', face: '/market/characters/nikolas-face.webp', hero: '/market/characters/nikolas-cheer.webp', model: 'nikolas',
    price: 1500, rarity: 'epic', tag: 'new', featured: true, stage: { color: '#3b6df6', deep: '#1d3fb8' },
  },
  {
    id: 'heart', section: 'power-ups', name: 'Heart', line: 'One more new lesson today.',
    art: '/market/power-ups/heart.webp', model: 'heart', price: 100, rarity: 'common', kind: 'heart',
    stage: { color: '#ff3b4e', deep: '#c3122a' },
  },
  {
    id: 'streak-freeze', section: 'power-ups', name: 'Streak freeze', line: 'Miss a day and your streak stays safe.',
    art: '/market/power-ups/streak-freeze.webp', model: 'freeze', price: 200, rarity: 'rare', kind: 'freeze',
    stage: { color: '#ff8a1f', deep: '#e2550b' },
  },
];

export const RARITY: Record<Rarity, { label: string; color: string; deep: string }> = {
  common: { label: 'Common', color: '#94a3b8', deep: '#64748b' },
  rare: { label: 'Rare', color: '#38bdf8', deep: '#0284c7' },
  epic: { label: 'Epic', color: '#a855f7', deep: '#7e22ce' },
  legendary: { label: 'Legendary', color: '#f59e0b', deep: '#c2410c' },
};

export const sectionItems = (id: SectionId) => ITEMS.filter(it => it.section === id);
/** what a section has on sale (its shelf): not the starters, which are everyone's already */
export const shelfItems = (id: SectionId) => sectionItems(id).filter(it => !it.starter);
export const isStarter = (id: string) => ITEMS.some(it => it.id === id && it.starter);
export const BUDDY = 'max';   // the character everyone starts with
export const isOpen = (s: Section) => !s.soon && shelfItems(s.id).length > 0;
export const featuredItem = () => ITEMS.find(it => it.featured);

/** A lesson as the learner's character tells it: every "Max" in its text becomes that character's name (Max, a
    missing pick or an unknown one leave it as it is). The lesson is plain data, so this works on any of it. */
export function toldBy<T>(lesson: T, buddy: string | undefined): T {
  const it = buddy && buddy !== BUDDY ? ITEMS.find(i => i.id === buddy && i.section === 'characters') : null;
  return it ? JSON.parse(JSON.stringify(lesson).replace(/\bMax\b/g, it.name)) as T : lesson;
}
