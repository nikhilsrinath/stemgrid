'use client';

/* The learner's wallet: Sparks, what they own and what Max is wearing.

   It lives in Supabase: learner_progress.sparks and .wearing, and learner_items (migration
   20261209100000_sparks_and_levels.sql). The marketplace page reads it with my_wallet() and hands it in here; buying
   and wearing go through buy_item() / wear_item() / pick_character() (marketplace/actions.ts), which check the price on the server, so
   nothing the browser says about Sparks is trusted. `live: false` (the dev preview) keeps changes in the page only. */

import { useCallback, useState } from 'react';
import { buyItem, pickCharacter, wearItem } from '@/app/(app)/marketplace/actions';
import { FREEZE_MAX, HEARTS_BUY_DAY, HEARTS_MAX } from '@/lib/learner';
import { BUDDY, isStarter, SECTIONS, type Item } from './catalog';

export type Wallet = { sparks: number; freezes?: number; hearts?: number; heartsBought?: number; owned: string[]; wearing: Partial<Record<string, string>>; buddy?: string };
export type BuyResult = { ok: true } | { ok: false; reason: 'owned' | 'sparks' | 'full' | 'limit' | 'error' };

export function useWallet(initial: Wallet, live = true) {
  const [wallet, setWallet] = useState<Wallet>(initial);

  const held = (w: Wallet, item: Item) => item.kind === 'freeze' ? w.freezes ?? 0 : item.kind === 'heart' ? w.hearts ?? 0 : 0;
  const most = (item: Item) => item.kind === 'freeze' ? FREEZE_MAX : HEARTS_MAX;

  const buy = useCallback(async (item: Item): Promise<BuyResult> => {
    if (item.kind && held(wallet, item) >= most(item)) return { ok: false, reason: 'full' };
    if (item.kind === 'heart' && (wallet.heartsBought ?? 0) >= HEARTS_BUY_DAY) return { ok: false, reason: 'limit' };
    if (!item.kind && (wallet.owned.includes(item.id) || isStarter(item.id))) return { ok: false, reason: 'owned' };
    if (wallet.sparks < item.price) return { ok: false, reason: 'sparks' };
    if (!live) {
      setWallet(w => item.kind === 'freeze' ? { ...w, sparks: w.sparks - item.price, freezes: (w.freezes ?? 0) + 1 }
        : item.kind === 'heart' ? { ...w, sparks: w.sparks - item.price, hearts: (w.hearts ?? 0) + 1, heartsBought: (w.heartsBought ?? 0) + 1 }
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

  /** picks an owned character (or Max) as the learner's own */
  const pick = useCallback(async (item: Item) => {
    if (item.section !== 'characters' || !(isStarter(item.id) || wallet.owned.includes(item.id))) return false;
    if (!live) { setWallet(w => ({ ...w, buddy: item.id })); return true; }
    const res = await pickCharacter(item.id);
    if (res.ok) setWallet(res.wallet);
    return res.ok;
  }, [wallet, live]);

  return {
    ready: true,
    sparks: wallet.sparks,
    freezes: wallet.freezes ?? 0,
    /** a power-up (freeze, heart) is never owned: it can be bought again until its most are held */
    owns: (id: string) => wallet.owned.includes(id) || isStarter(id),
    /** the character the learner picked */
    buddy: wallet.buddy ?? BUDDY,
    held: (item: Item) => held(wallet, item),
    most,
    full: (item: Item) => !!item.kind && held(wallet, item) >= most(item),
    /** hearts: HEARTS_BUY_DAY already bought today */
    limited: (item: Item) => item.kind === 'heart' && (wallet.heartsBought ?? 0) >= HEARTS_BUY_DAY,
    wears: (item: Item) => wallet.wearing[item.section] === item.id,
    buy, wear, pick,
  };
}
