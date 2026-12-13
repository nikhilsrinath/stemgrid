import 'server-only';
import { headers } from 'next/headers';

/* This site's origin as the browser sees it, for the links Supabase emails (confirm sign-up, reset password). */
export async function siteOrigin() {
  if (process.env.NEXT_PUBLIC_APP_URL) return process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, '');
  const h = await headers();
  const origin = h.get('origin');
  if (origin) return origin;
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3001';
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  return `${proto}://${host}`;
}

export type Providers = { google: boolean };

/* Whether Google sign-in is switched on in Supabase (public settings endpoint, cached 5 min). */
export async function providersOn(): Promise<Providers> {
  try {
    const r = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/settings`, {
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY! },
      next: { revalidate: 300 },
    });
    const j = r.ok ? await r.json() : null;
    return { google: !!j?.external?.google };
  } catch {
    return { google: false };
  }
}

/* The button to show. In development it shows anyway, so the page can be seen before Google is set up; the button
   then says it isn't switched on (no NEXT_PUBLIC_GOOGLE_CLIENT_ID, or Supabase refuses the token). In production it
   needs both the client ID and Google switched on in Supabase. */
export async function providerButtons(): Promise<Providers> {
  if (process.env.NODE_ENV === 'development') return { google: true };
  if (!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID) return { google: false };
  return providersOn();
}
