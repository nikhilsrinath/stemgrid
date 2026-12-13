import 'server-only';
import { createHash, randomBytes } from 'node:crypto';
import type { SupabaseClient } from '@supabase/supabase-js';
import { siteOrigin } from '@/lib/origin';
import { supabaseAdmin } from '@/lib/supabase/admin';
import type { ParentDetails, ParentRow } from '@/lib/parent';
import { deliver } from '@/mail/deliver';
import type { Mail } from '@/mail/templates';
import { asset, button, card, chips, esc, gap, GREEN, hero, label, note, p, shell, stats } from '@/mail/ui';

/* Emails a parent the link that approves their child's account (/parent/approve?t=…). Each email gets its own link,
   kept in parent_links (only its SHA-256), so a newer email doesn't stop an older link working; a link counts while
   it is under LINK_DAYS old, the account isn't approved and it went to the parent email on file now
   (src/app/parent/approve/link.ts). Sends are limited (parent_mail_reserve(), migration
   20261226100000_parent_consent_fixes.sql): at most one a minute and MAILS_PER_DAY a day per learner, so changing the
   parent's email again and again can't be used to email strangers; our own 48-hour reminder doesn't count against it.
   Needs SUPABASE_SECRET_KEY, RESEND_API_KEY and MAIL_FROM (or ENQUIRY_NOTIFY_FROM). In development the link is also
   printed in the server log. */

export const LINK_DAYS = 14;
export const RESEND_AFTER_S = 60;
export const MAILS_PER_DAY = 5;
export const hashToken = (t: string) => createHash('sha256').update(t).digest('hex');

/** sent; limit (too many approval emails just now); failed (settings missing, already approved, or Resend refused) */
export type SendResult = 'sent' | 'limit' | 'failed';

/** Saves the parent's details (the learner's own session: RLS) and emails them a link if one hasn't gone yet. */
export async function saveParent(supabase: SupabaseClient, userId: string, child: string, d: ParentDetails): Promise<{ error?: string; sent: SendResult | 'already' }> {
  const { error } = await supabase.from('parent_consents').upsert({ user_id: userId, ...d }, { onConflict: 'user_id' });
  if (error) { console.error('saveParent:', error.code, error.message); return { error: 'Couldn’t save your parent’s details. Try again in a moment.', sent: 'failed' }; }
  const { data: row } = await supabase.from('parent_consents').select('sent_at, approved_at').eq('user_id', userId).single<Pick<ParentRow, 'sent_at' | 'approved_at'>>();
  if (!row) return { sent: 'failed' };
  if (row.approved_at || row.sent_at) return { sent: 'already' };
  return { sent: await emailParent(userId, child) };
}

/** A fresh link to the parent (the approval email, 03 in the approved designs; `reminder` is its one follow-up). */
export async function emailParent(userId: string, child: string, o: { reminder?: boolean } = {}): Promise<SendResult> {
  const db = supabaseAdmin();
  if (!db) { console.error('[parent] SUPABASE_SECRET_KEY is not set: no approval email sent'); return 'failed'; }
  const { data: row } = await db.from('parent_consents').select('parent_name, parent_email, approved_at').eq('user_id', userId).maybeSingle<ParentRow>();
  if (!row || row.approved_at) return 'failed';
  const { data: ok, error: rerr } = await db.rpc('parent_mail_reserve', { uid: userId, per_day: MAILS_PER_DAY, gap_s: RESEND_AFTER_S, force: !!o.reminder });
  if (rerr) { console.error('[parent] reserve failed', rerr.message); return 'failed'; }
  if (!ok) return 'limit';
  const { data: prof } = await db.from('profiles').select('age').eq('id', userId).maybeSingle();

  const token = randomBytes(32).toString('base64url');
  const origin = await siteOrigin();
  const link = `${origin}/parent/approve?t=${token}`;
  const saved = await db.from('parent_links').insert({ token_hash: hashToken(token), user_id: userId, parent_email: row.parent_email });
  if (saved.error) { console.error('[parent] link not saved', saved.error.message); return 'failed'; }
  if (process.env.NODE_ENV === 'development') console.log(`[parent] approval link for ${row.parent_email}: ${link}`);

  const first = child.trim().split(/\s+/)[0] || 'Your child';
  const mail = approvalMail({ first, age: prof?.age ?? null, link, origin, reminder: !!o.reminder });
  const res = await deliver(row.parent_email, mail);
  if (!res.ok) {
    console.error('[parent] not sent:', res.error);
    await db.from('parent_links').delete().eq('token_hash', hashToken(token));   // never sent: the older links stay
    return 'failed';
  }
  await db.from('parent_consents').update({ sent_at: new Date().toISOString() }).eq('user_id', userId);
  return 'sent';
}

const HOURS: [number, string][] = [[8, '8 AM'], [13, '1 PM'], [18, '6 PM'], [20, '8 PM']];

export function approvalMail(m: { first: string; age: number | null; link: string; origin: string; reminder: boolean }): Mail {
  const name = esc(m.first), age = m.age == null ? '' : m.age < 8 ? ' (under 8)' : ` (${m.age})`;
  const subject = m.reminder ? `still waiting on your OK for ${m.first}` : `${m.first} wants to build with Max ⚡`;
  const preview = m.reminder ? 'one tap and they’re building' : 'one tap from you and they’re building';
  const body = hero({ bg: '#fff1f6', color: '#1f1a17' }, m.reminder ? `a quick reminder` : `for ${m.first}’s parent`,
    m.reminder ? `${name} is still waiting ⚡` : `${name} wants to build with Max ⚡`,
    `${name}${age} signed up to StemGrid to learn electronics. As they’re under 18, we need your OK first.`, { src: asset('max-happy.png') })
    + gap(10)
    + stats([['📱', '3 min', 'lessons'], ['🔌', '3D', 'no kit needed'], ['🏆', 'Real', 'skills']])
    + card(label('When should Max send your updates?') + chips(HOURS.map(([h, t]) => ({ text: t, href: `${m.link}&h=${h}`, on: h === 18 })))
      + `<div style="font-size:13px;color:#9a9088;text-align:center;margin-top:8px">A short report every Sunday, and the big wins. Tap a time to approve with it.</div>`)
    + button(`approve ${m.first}’s account`, m.link, GREEN)
    + card(label('What we keep') + p(`${name}’s name, age, class or school, city and learning progress. Used only inside StemGrid, never sold, never given to advertisers, and never used to show them ads. You can see, change or delete it anytime: info@stemgrid.in. <a href="${m.origin}/privacy" style="color:#8a8178">Privacy policy</a>.`, 'margin:0;font-size:12px'), { bg: '#faf6f0', border: '#faf6f0' })
    + note(`Don’t know ${name}? Ignore this email and nothing happens. The link works for ${LINK_DAYS} days.`);
  return {
    subject, preview, html: shell({ preview, body, account: true }),
    text: [`${m.first}${age} signed up to StemGrid to learn electronics. As they are under 18, we need a parent's or guardian's OK.`, '',
      `Approve (the link works for ${LINK_DAYS} days): ${m.link}`, '',
      'We keep their name, age, class or school, city and learning progress, use it only inside StemGrid and never give it to advertisers.',
      `Privacy policy: ${m.origin}/privacy`, '', `Don't know ${m.first}? Ignore this email, or write to info@stemgrid.in and we will delete the account.`, '', 'StemGrid'].join('\n'),
  };
}
