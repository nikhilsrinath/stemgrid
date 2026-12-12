'use server';

import { redirect } from 'next/navigation';
import { verify, who } from '@/mail/links';
import { setMailOn, setParentHour } from '@/mail/settings';

/* The buttons on /mail/settings: the signed link is checked again on every change. */
export async function changeMail(form: FormData) {
  const uid = String(form.get('u') ?? ''), aud = String(form.get('a') ?? ''), s = String(form.get('s') ?? '');
  if (!verify(uid, aud, s)) redirect('/mail/settings');
  const op = String(form.get('op') ?? '');
  if (op === 'on' || op === 'off') await setMailOn(uid, aud, op === 'on');
  if (op === 'hour') await setParentHour(uid, Number(form.get('h')));
  redirect(`/mail/settings?${who(uid, aud)}&saved=${op}`);
}
