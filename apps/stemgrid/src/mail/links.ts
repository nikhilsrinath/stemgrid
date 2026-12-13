import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';

/* Links in Max's emails that act for a reader without a sign-in (email settings, unsubscribe, the taps on chips and
   quiz answers) carry the learner's id, who reads it (learner or parent) and a signature, so nobody can change
   someone else's settings by editing a URL. The key is MAIL_SECRET (falls back to the Supabase secret key). */

export type Audience = 'learner' | 'parent';

const key = () => process.env.MAIL_SECRET || process.env.SUPABASE_SECRET_KEY || '';

export const sign = (uid: string, aud: Audience) =>
  createHmac('sha256', key()).update(`mail:${uid}:${aud}`).digest('base64url').slice(0, 24);

export function verify(uid: string | undefined, aud: string | undefined, s: string | undefined): aud is Audience {
  if (!uid || !s || !key() || (aud !== 'learner' && aud !== 'parent')) return false;
  const want = Buffer.from(sign(uid, aud)), got = Buffer.from(s);
  return want.length === got.length && timingSafeEqual(want, got);
}

export const appUrl = () => (process.env.NEXT_PUBLIC_APP_URL || 'https://www.stemgrid.in').replace(/\/$/, '');

/** the query string that identifies a reader */
export const who = (uid: string, aud: Audience) => `u=${uid}&a=${aud}&s=${sign(uid, aud)}`;

export const settingsUrl = (uid: string, aud: Audience) => `${appUrl()}/mail/settings?${who(uid, aud)}`;
export const unsubscribeUrl = (uid: string, aud: Audience) => `${appUrl()}/mail/settings?${who(uid, aud)}&off=1`;
/** RFC 8058 one-click unsubscribe (the inbox's own Unsubscribe button POSTs here) */
export const oneClickUrl = (uid: string, aud: Audience) => `${appUrl()}/api/mail/unsubscribe?${who(uid, aud)}`;

/** A tap: recorded (kind, choice), then on to `to`, a path inside the app. */
export const tapUrl = (uid: string, aud: Audience, kind: string, choice: string, to: string) =>
  `${appUrl()}/mail/tap?${who(uid, aud)}&k=${encodeURIComponent(kind)}&v=${encodeURIComponent(choice)}&to=${encodeURIComponent(to)}`;

/** only paths inside the app, never another site */
export const safePath = (to: string | undefined) => (to && to.startsWith('/') && !to.startsWith('//') && !to.includes('\\') ? to : '/learn');
