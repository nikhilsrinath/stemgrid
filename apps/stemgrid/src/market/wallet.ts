'use client';

/* The learner's wallet: Sparks, what they own and what Max is wearing.

   It lives in Supabase: learner_progress.sparks and .wearing, and learner_items (migration
   20261209100000_sparks_and_levels.sql). The marketplace page reads it with my_wallet() and hands it in here; buying
   and wearing go through buy_item() / wear_item() (marketplace/actions.ts), which check the price on the server, so
   nothing the browser says about Sparks is trusted. `live: false` (the dev preview) keeps changes in the page only. */

import { useCallback, useState } from 'react';
import { buyItem, wearItem } from '@/app/(app)/marketplace/actions';
import { FREEZE_MAX } from '@/lib/learner';
import { SECTIONS, type Item } from './catalog';

export type Wallet = { sparks: number; freezes?: number; owned: string[]; wearing: Partial<Record<string, string>> };
export type BuyResult = { ok: true } | { ok: false; reason: 'owned' | 'sparks' | 'full' | 'error' };

export function useWallet(initial: Wallet, live = true) {
  const [wallet, setWallet] = useState<Wallet>(initial);

  const buy = useCallback(async (item: Item): Promise<BuyResult> => {
    const freeze = item.kind === 'freeze';
    if (freeze ? (wallet.freezes ?? 0) >= FREEZE_MAX : wallet.owned.includes(item.id)) return { ok: false, reason: freeze ? 'full' : 'owned' };
    if (wallet.sparks < item.price) return { ok: false, reason: 'sparks' };
    if (!live) {
      setWallet(w => freeze
        ? { ...w, sparks: w.sparks - item.price, freezes: (w.freezes ?? 0) + 1 }
        : { ...w, sparks: w.sparks - item.price, owned: [...w.owned, item.id] });
      return { ok: true };
    }
    const res = await buyItem(item.id);
    if (!res.ok) return res;
    setWallet(res.wallet);
    return { ok: true };
  }, [wallet, live]);

  const wear = useCallback(async (item: Item) => {
    if (!wallet.owned.includes(item.id) || !SECTIONS.find(s => s.id === item.section)?.wear) return;
    if (!live) {
      const on = wallet.wearing[item.section] === item.id;
      setWallet(w => ({ ...w, wearing: { ...w.wearing, [item.section]: on ? undefined : item.id } }));
      return;
    }
    const res = await wearItem(item.id);
    if (res.ok) setWallet(res.wallet);
  }, [wallet, live]);

  return {
    ready: true,
    sparks: wallet.sparks,
    freezes: wallet.freezes ?? 0,
    /** a freeze is never owned: it can always be bought again until FREEZE_MAX are held */
    owns: (id: string) => wallet.owned.includes(id),
    full: (item: Item) => item.kind === 'freeze' && (wallet.freezes ?? 0) >= FREEZE_MAX,
    wears: (item: Item) => wallet.wearing[item.section] === item.id,
    buy, wear,
  };
}
