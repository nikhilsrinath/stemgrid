'use client';

/* "Continue with Google" through Google Identity Services. Google's own button (and One Tap) hands us a signed
   ID token, and supabase.auth.signInWithIdToken turns it into a session in this tab's cookies, where the proxy and
   the server client read it. No redirect through Supabase, so Google's popup names this site, not *.supabase.co.

   GIS wants initialize() called once per page, but this component mounts twice under strict mode and again on each
   client-side visit to /login or /signup, so the setup lives at module level: one initialize() per nonce. A nonce is
   used once: when a credential arrives the next sign-in sets up a fresh one (and a fresh button to go with it).

   What you see is our own plain "Continue with Google" button (owner's request, 18 Dec 2026: Google's own button
   showed the visitor's name, email and picture). Google's button is still rendered, see-through, exactly over it, so
   the tap lands on Google's and the ID-token flow is unchanged; its focus ring shows on ours (:focus-within). */

import Script from 'next/script';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { friendlyAuthError } from '@/lib/auth-errors';
import { supabaseBrowser } from '@/lib/supabase/client';
import s from './signin.module.css';

const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

type OnCredential = (token: string, rawNonce: string) => void;

let setup: Promise<void> | null = null;   // initialize() with the current nonce, until a credential spends it
let onCredential: OnCredential | null = null;   // the mounted button's handler

const hex = (bytes: ArrayBuffer | Uint8Array) =>
  Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');

/* Google gets the SHA-256 of the nonce (it lands in the ID token); Supabase gets the nonce itself and checks the hash. */
async function newNonce() {
  const raw = hex(crypto.getRandomValues(new Uint8Array(32)));
  const hashed = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw)));
  return { raw, hashed };
}

function ensureSetup(clientId: string) {
  setup ??= newNonce()
    .then(({ raw, hashed }) => {
      window.google!.accounts.id.initialize({
        client_id: clientId,
        nonce: hashed,
        use_fedcm_for_prompt: true,
        callback: ({ credential }) => {
          setup = null;                       // this nonce is spent
          onCredential?.(credential, raw);
        },
      });
    })
    .catch((e: unknown) => { setup = null; throw e; });   // let the next mount try again
  return setup;
}

/* Google's button is 200 to 400px wide; fill the column. */
const widthFor = (el: HTMLElement) => Math.min(400, Math.max(200, Math.floor(el.clientWidth)));

export function GoogleSignIn({ next = '/learn' }: { next?: string }) {
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);          // Google's script is loaded
  const [round, setRound] = useState(0);              // goes up after a failed try: fresh nonce, fresh button
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(CLIENT_ID ? null : friendlyAuthError('provider is not enabled'));

  const signIn = useCallback<OnCredential>(async (token, nonce) => {
    setBusy(true);
    setError(null);
    let message: string | undefined;
    try {
      const { error } = await supabaseBrowser().auth.signInWithIdToken({ provider: 'google', token, nonce });
      message = error?.message;
    } catch (e) {
      message = e instanceof Error ? e.message : String(e);
    }
    if (message !== undefined) {
      setBusy(false);
      setError(friendlyAuthError(message));
      setRound(r => r + 1);
      return;
    }
    router.push(next);
    router.refresh();                               // everything cached so far was rendered signed out
  }, [next, router]);

  useEffect(() => {
    onCredential = signIn;
    return () => { if (onCredential === signIn) onCredential = null; };
  }, [signIn]);

  useEffect(() => {
    const el = box.current;
    if (!ready || !CLIENT_ID || !el) return;
    let live = true;
    ensureSetup(CLIENT_ID).then(
      () => {
        if (!live) return;                          // strict mode's first pass, or already unmounted
        const gis = window.google!.accounts.id;
        gis.renderButton(el, { type: 'standard', theme: 'outline', size: 'large', text: 'continue_with', shape: 'pill', width: widthFor(el) });
        if (round === 0) gis.prompt();              // One Tap once per visit, not again after a failed try
      },
      () => { if (live) setError(friendlyAuthError('')); },
    );
    return () => {
      live = false;
      window.google?.accounts.id.cancel();
    };
  }, [ready, round]);

  return (
    <div className={s.gsi}>
      {CLIENT_ID && (
        <Script
          src="https://accounts.google.com/gsi/client"
          strategy="afterInteractive"
          onReady={() => setReady(true)}
          onError={() => setError("Google sign-in couldn't load. Check your connection, or use your email for now.")}
        />
      )}
      <div className={s.gsiPlain} aria-busy={busy || undefined}>
        <span className={s.gsiFace} aria-hidden="true">
          <svg viewBox="0 0 48 48" width="22" height="22">
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
            <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
            <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
          </svg>
          Continue with Google
        </span>
        <div ref={box} className={s.gsiButton} />
      </div>
      {error ? <p className={s.gsiError} role="alert">{error}</p>
        : busy ? <p className={s.gsiNote} role="status">Signing you in…</p>
        : null}
    </div>
  );
}
