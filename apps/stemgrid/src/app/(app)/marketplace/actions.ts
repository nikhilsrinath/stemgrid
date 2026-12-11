'use server';

import { revalidatePath } from 'next/cache';
import { supabaseServer } from '@/lib/supabase/server';
import type { Wallet } from '@/market/wallet';

export type WalletResult = { ok: true; wallet: Wallet } | { ok: false; reason: 'owned' | 'sparks' | 'full' | 'limit' | 'error' };

/* buy_item(), wear_item() and pick_character() check everything (on sale, price, owned, enough Sparks) and charge in one go. */
async function call(fn: 'buy_item' | 'wear_item' | 'pick_character', item: string): Promise<WalletResult> {
  const supabase = await supabaseServer();
  const { data, error } = await supabase.rpc(fn, { p_item: item });
  if (error || !data) {
    const msg = error?.message ?? '';
    return { ok: false, reason: msg.includes('owned') && !msg.includes('not owned') ? 'owned' : msg.includes('not enough sparks') ? 'sparks' : msg.includes('full') ? 'full' : msg.includes('limit') ? 'limit' : 'error' };
  }
  revalidatePath('/marketplace');
  revalidatePath('/learn');
  return { ok: true, wallet: data as Wallet };
}

export async function buyItem(item: string) { return call('buy_item', item); }
export async function wearItem(item: string) { return call('wear_item', item); }
export async function pickCharacter(item: string) { return call('pick_character', item); }
