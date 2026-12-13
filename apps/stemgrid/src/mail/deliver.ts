import 'server-only';
import fs from 'node:fs/promises';
import path from 'node:path';
import { oneClickUrl, type Audience } from './links';
import type { Mail } from './templates';

/* One email out through Resend. Max's emails come from MAIL_FROM_MAX (e.g. "Max from StemGrid <max@stemgrid.in>"),
   account emails from MAIL_FROM; each falls back to the other. */

export type Sent = { id?: string; ok: boolean; error?: string };

export function mailFrom(account = false) {
  const max = process.env.MAIL_FROM_MAX, acct = process.env.MAIL_FROM || process.env.ENQUIRY_NOTIFY_FROM;
  return (account ? acct || max : max || acct) || '';
}

/* With MAIL_INLINE_IMAGES=1 the pictures travel inside the email (cid:), read from public/mail, so test emails look
   right before the pictures are deployed. Production links to the hosted ones. */
async function inline(html: string) {
  const files = [...new Set([...html.matchAll(/src="[^"]*\/mail\/([a-z0-9-]+\.(?:png|jpg))"/g)].map(m => m[1]))];
  const attachments: { filename: string; content: string; content_id: string }[] = [];
  for (const f of files) {
    try {
      const buf = await fs.readFile(path.join(process.cwd(), 'public', 'mail', f));
      const cid = f.replace(/\.(png|jpg)$/, '');
      attachments.push({ filename: f, content: buf.toString('base64'), content_id: cid });
      html = html.replaceAll(new RegExp(`src="[^"]*/mail/${f.replace('.', '\\.')}"`, 'g'), `src="cid:${cid}"`);
    } catch { /* a missing picture just stays a link */ }
  }
  return { html, attachments };
}

export async function deliver(to: string, mail: Mail, unsub?: { uid: string; aud: Audience }): Promise<Sent> {
  const key = process.env.RESEND_API_KEY, from = mailFrom(!unsub);
  if (!key || !from) return { ok: false, error: 'RESEND_API_KEY / MAIL_FROM not set' };
  let html = mail.html, attachments: unknown[] | undefined;
  if (process.env.MAIL_INLINE_IMAGES === '1') ({ html, attachments } = await inline(html));
  const headers: Record<string, string> = {};
  // Off by default: tested 13 Dec 2026, the header alone moved Max's emails from Gmail's Promotions tab to Primary.
  // Every email still has Unsubscribe in its footer. Turn it on (MAIL_UNSUB_HEADER=1) before sending ~5,000 a day
  // to Gmail, where Google requires one-click unsubscribe.
  if (unsub && process.env.MAIL_UNSUB_HEADER === '1') {
    headers['List-Unsubscribe'] = `<${oneClickUrl(unsub.uid, unsub.aud)}>`;
    headers['List-Unsubscribe-Post'] = 'List-Unsubscribe=One-Click';
  }
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], subject: mail.subject, html, text: mail.text, headers, attachments }),
    });
    const body = await r.json().catch(() => ({}));
    return r.ok ? { ok: true, id: body.id } : { ok: false, error: `${r.status} ${body.message ?? ''}`.trim() };
  } catch (e) {
    return { ok: false, error: String(e) };
  }
}
