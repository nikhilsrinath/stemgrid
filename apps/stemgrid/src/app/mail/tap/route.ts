import { NextResponse, type NextRequest } from 'next/server';
import { appUrl, safePath, verify } from '@/mail/links';
import { recordTap } from '@/mail/settings';

/* A tap on a chip or answer in one of Max's emails: kept (mail_taps, plus the goal or the reason for stopping in
   mail_settings), then on into the app. A link that doesn't check out still goes on; it just isn't recorded. */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams, uid = q.get('u') ?? undefined, aud = q.get('a') ?? undefined;
  if (verify(uid, aud, q.get('s') ?? undefined)) {
    await recordTap(uid!, String(q.get('k') ?? '').slice(0, 40), String(q.get('v') ?? '').slice(0, 80)).catch(e => console.error('[mail] tap', e));
  }
  return NextResponse.redirect(`${appUrl()}${safePath(q.get('to') ?? undefined)}`, 303);
}
