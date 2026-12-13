'use client';

/* "Continue with Google" through Google Identity Services. Google's own button (and One Tap) hands us a signed
   ID token, and supabase.auth.signInWithIdToken turns it into a session in this tab's cookies, where the proxy and
   the server client read it. No redirect through Supabase, so Google's popup names this site, not *.supabase.co.

   GIS wants initialize() called once per page, but this component mounts twice under strict mode and again on each
   client-side visit to /login or /signup, so the setup lives at module level: one initialize() per nonce. A nonce is
   used once: when a credential arrives the next sign-in sets up a fresh one (and a fresh button to go with it). */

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
      <div ref={box} className={s.gsiButton} aria-busy={busy || undefined} />
      {error ? <p className={s.gsiError} role="alert">{error}</p>
        : busy ? <p className={s.gsiNote} role="status">Signing you in…</p>
        : null}
    </div>
  );
}
