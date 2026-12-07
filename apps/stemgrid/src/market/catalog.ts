/* The marketplace's catalog: what's on its shelves. Each shelf is one kind of thing to buy (characters first; more
   kinds come later). A shelf with `soon` shows as coming soon, with mystery pods instead of items, until it opens.

   To add an item: put its picture in public/market/<shelf>/<id>.webp (square, transparent background) and add it to
   its shelf's `items`. To open a shelf: give it items and drop `soon`.
   To add a new kind of thing: add a shelf here. The page lays out every shelf the same way. */

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

export type Item = {
  id: string;            // unique across the market, used in URLs and purchases
  name: string;
  line: string;          // one short line about it
  art: string;           // picture under /public
  price: number;         // in the market's currency (to be decided); 0 = free
  rarity: Rarity;
  color?: string;        // glow behind the picture; the shelf's colour if left out
};

export type Shelf = {
  id: string;
  name: string;
  line: string;          // one line under the shelf's name
  color: string;         // the shelf's glow
  soon?: boolean;
  items: Item[];
};

export const SHELVES: Shelf[] = [
  {
    id: 'characters',
    name: 'Characters',
    line: 'New friends to build with Max.',
    color: '#8b5cf6',
    soon: true,
    items: [],
  },
];

export const RARITY: Record<Rarity, { label: string; color: string }> = {
  common: { label: 'Common', color: '#9ca3af' },
  rare: { label: 'Rare', color: '#38bdf8' },
  epic: { label: 'Epic', color: '#a78bfa' },
  legendary: { label: 'Legendary', color: '#fbbf24' },
};
