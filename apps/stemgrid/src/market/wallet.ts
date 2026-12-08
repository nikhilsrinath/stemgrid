'use client';

/* The learner's wallet: coins, what they own and what Max is wearing.

   For now it lives in this browser (localStorage['sg:wallet:<user id>']) and starts with STARTER_COINS, so the store
   can be tried end to end. Before coins mean anything, move it to Supabase: a wallet row per user (coins earned in
   record_lesson()) and a buy_item(item_id) RPC that checks the price and adds the item in one transaction. Keep the
   shape of useWallet() and the page won't need to change. */

import { useCallback, useEffect, useState } from 'react';
import { ITEMS, SECTIONS, STARTER_COINS, type Item } from './catalog';

export type Wallet = { coins: number; owned: string[]; wearing: Partial<Record<string, string>> };
export type BuyResult = { ok: true } | { ok: false; reason: 'owned' | 'coins' };

const fresh = (): Wallet => ({ coins: STARTER_COINS, owned: [], wearing: {} });

function load(key: string): Wallet {
  try {
    const w = JSON.parse(localStorage.getItem(key) ?? 'null') as Wallet | null;
    if (!w || typeof w.coins !== 'number' || !Array.isArray(w.owned)) return fresh();
    // forget anything that is no longer in the store
    return { coins: Math.max(0, Math.floor(w.coins)), owned: w.owned.filter(id => ITEMS.some(it => it.id === id)), wearing: w.wearing ?? {} };
  } catch { return fresh(); }
}

export function useWallet(owner: string) {
  const key = `sg:wallet:${owner}`;
  const [wallet, setWallet] = useState<Wallet | null>(null);   // null until read, so the server render matches

  // localStorage can only be read after mount
  useEffect(() => { setWallet(load(key)); }, [key]);

  const save = useCallback((w: Wallet) => {
    setWallet(w);
    try { localStorage.setItem(key, JSON.stringify(w)); } catch { /* private mode: lasts the visit */ }
  }, [key]);

  const buy = useCallback((item: Item): BuyResult => {
    const w = wallet ?? load(key);
    if (w.owned.includes(item.id)) return { ok: false, reason: 'owned' };
    if (w.coins < item.price) return { ok: false, reason: 'coins' };
    save({ ...w, coins: w.coins - item.price, owned: [...w.owned, item.id] });
    return { ok: true };
  }, [wallet, key, save]);

  const wear = useCallback((item: Item) => {
    const w = wallet ?? load(key);
    if (!w.owned.includes(item.id) || !SECTIONS.find(s => s.id === item.section)?.wear) return;
    const on = w.wearing[item.section] === item.id;
    save({ ...w, wearing: { ...w.wearing, [item.section]: on ? undefined : item.id } });
  }, [wallet, key, save]);

  return {
    ready: wallet !== null,
    coins: wallet?.coins ?? 0,
    owns: (id: string) => !!wallet?.owned.includes(id),
    wears: (item: Item) => wallet?.wearing[item.section] === item.id,
    buy, wear,
  };
}
