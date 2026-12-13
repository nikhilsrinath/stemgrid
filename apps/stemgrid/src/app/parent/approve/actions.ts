'use server';

import { after } from 'next/server';
import { redirect } from 'next/navigation';
import { sendDue } from '@/mail/send';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { findLink } from './link';

/* The parent's "I approve": the link is checked again, then the approval is recorded and the link stops working. */
export async function approve(form: FormData) {
  const t = String(form.get('t') ?? '');
  if (form.get('agree') !== 'on') redirect(`/parent/approve?t=${encodeURIComponent(t)}&tick=1`);
  const link = await findLink(t);
  if (link.state !== 'ready') redirect(`/parent/approve?t=${encodeURIComponent(t)}`);
  const { error } = await supabaseAdmin()!.from('parent_consents')
    .update({ approved_at: new Date().toISOString(), token_hash: null }).eq('user_id', link.userId).is('approved_at', null);
  if (error) { console.error('[parent] approve failed', error.message); redirect(`/parent/approve?t=${encodeURIComponent(t)}&oops=1`); }
  await supabaseAdmin()!.from('parent_links').delete().eq('user_id', link.userId);   // every link is used up now
  const h = Number(form.get('h'));
  if ([8, 13, 18, 20].includes(h)) {
    await supabaseAdmin()!.from('mail_settings').upsert({ user_id: link.userId, remind_hour: h }, { onConflict: 'user_id' });
  }
  after(() => sendDue({ userId: link.userId }));   // the parent's welcome (queued by the approval's trigger)
  redirect('/parent/approve?done=1');
}
