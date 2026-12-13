import { NextResponse, type NextRequest } from 'next/server';
import { verify } from '@/mail/links';
import { setMailOn } from '@/mail/settings';

/* One-click unsubscribe (RFC 8058): the inbox's own Unsubscribe button POSTs here, from the List-Unsubscribe header. */
export async function POST(req: NextRequest) {
  const q = req.nextUrl.searchParams, uid = q.get('u') ?? undefined, aud = q.get('a') ?? undefined;
  if (!verify(uid, aud, q.get('s') ?? undefined)) return NextResponse.json({ error: 'bad link' }, { status: 400 });
  await setMailOn(uid!, aud, false);
  return NextResponse.json({ ok: true });
}
