'use client';

/* The learner auth forms (sign in, sign up, forgot and reset password) in the onboarding's look, framed by
   src/ui/AuthCard.tsx with Max on top. Institutions have their own enquiry form (forms.tsx), never shown here. */

import Link from 'next/link';
import { useActionState, useState, type ReactNode } from 'react';
import { useFormStatus } from 'react-dom';
import { forgotPassword, resetPassword, signIn, signUp, type FormState } from './actions';
import { AuthCard, MaxSays } from '@/ui/AuthCard';
import { GoogleSignIn } from '@/ui/GoogleSignIn';
import { HOME_HREF } from '@/lib/hosts';
import { LINKS } from '@/lib/links';
import type { Providers } from '@/lib/origin';
import o from '@/onboard/onboard.module.css';
import s from '@/ui/signin.module.css';

const withNext = (path: string, next: string) => (next && next !== '/learn' ? `${path}?next=${encodeURIComponent(next)}` : path);
const fromStart = (next: string) => next.startsWith('/start');
const closeHref = (next: string) => (fromStart(next) ? '/start' : HOME_HREF);

/* ---------------------------------------------------------------- pieces */
function Go({ children }: { children: ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={`${o.btn} ${s.go}`} disabled={pending}>
      {pending && <span className={s.spinner} aria-hidden="true" />}{children}
    </button>
  );
}

const Eye = ({ off }: { off: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />
    {off && <path d="m3 3 18 18" />}
  </svg>
);

function Password({ name = 'password', placeholder = 'Password', autoComplete, forgot }: { name?: string; placeholder?: string; autoComplete: string; forgot?: boolean }) {
  const [show, setShow] = useState(false);
  return (
    <div className={`${s.field} ${s.withAside}`}>
      <input className={s.input} name={name} type={show ? 'text' : 'password'} placeholder={placeholder} aria-label={placeholder}
        autoComplete={autoComplete} required minLength={autoComplete === 'new-password' ? 8 : undefined} />
      <span className={s.aside}>
        <button type="button" className={s.eye} onClick={() => setShow(v => !v)} aria-label={show ? 'Hide password' : 'Show password'}><Eye off={show} /></button>
        {forgot && <Link href="/forgot-password" className={s.forgot}>Forgot?</Link>}
      </span>
    </div>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement> & { placeholder: string }) {
  return <input className={s.input} aria-label={props.placeholder} {...props} />;
}

/* Google, on both log in and sign up (someone who signed up with Google has no password, so log in must offer it too).
   Google's own button and One Tap (src/ui/GoogleSignIn.tsx); it shows its own errors under the button. */
function Social({ providers, next }: { providers: Providers; next: string }) {
  if (!providers.google) return null;
  return (
    <>
      <div className={s.or}>OR</div>
      <div className={s.social}>
        <GoogleSignIn next={next} />
      </div>
    </>
  );
}

function Legal({ verb }: { verb: string }) {
  const terms = LINKS.terms ? <a href={LINKS.terms} target="_blank" rel="noreferrer">Terms</a> : 'Terms';
  const privacy = LINKS.privacy ? <a href={LINKS.privacy} target="_blank" rel="noreferrer">Privacy Policy</a> : 'Privacy Policy';
  return <p className={s.fine}>By {verb} to StemGrid, you agree to our {terms} and {privacy}.</p>;
}

/* ---------------------------------------------------------------- sign in */
export function LoginForm({ next, error, providers }: { next: string; error?: string; providers: Providers }) {
  const [state, action] = useActionState<FormState, FormData>(signIn, undefined);
  const oops = state?.error ?? error;
  return (
    <AuthCard close={closeHref(next)} swap={{ href: withNext('/signup', next), label: 'Sign up' }}>
      <MaxSays oops={!!oops} mood="wave"
        text={oops ?? (fromStart(next) ? 'Welcome back! Log in and I’ll keep your progress safe.' : 'Welcome back! Ready to build something?')} />
      <h1 className={s.h1}>Log in</h1>
      <form action={action} className={s.form}>
        <input type="hidden" name="next" value={next} />
        <Input name="email" type="email" placeholder="Email" autoComplete="email" required autoFocus />
        <Password autoComplete="current-password" forgot />
        <Go>Log in</Go>
      </form>
      <Social providers={providers} next={next} />
      <p className={s.foot}>New to StemGrid? <Link href={withNext('/signup', next)}>Create an account</Link></p>
      <Legal verb="logging in" />
    </AuthCard>
  );
}

/* ---------------------------------------------------------------- sign up (learners only) */
export function SignupForm({ next, error, providers }: { next: string; error?: string; providers: Providers }) {
  const [state, action] = useActionState<FormState, FormData>(signUp, undefined);
  const swap = { href: withNext('/login', next), label: 'Log in' };

  if (state?.done) {
    return (
      <AuthCard close={closeHref(next)} swap={swap}>
        <MaxSays mood="excited" text="Almost there! Check your inbox for a link from me." />
        <div className={s.mail}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m3 7 9 6 9-6" /></svg></div>
        <h1 className={s.h1}>Check your inbox</h1>
        <p className={s.sub}>We sent a link to <b>{state.email}</b>. Open it on this device and you&apos;re in.</p>
        <div className={s.note}>Nothing there? It can take a minute. Check your spam folder too.</div>
        <p className={s.foot}>Wrong email? <a href={withNext('/signup', next)}>Start again</a></p>
      </AuthCard>
    );
  }

  const oops = state?.error ?? error;
  return (
    <AuthCard close={closeHref(next)} swap={swap}>
      <MaxSays oops={!!oops} mood="excited"
        text={oops ?? (fromStart(next) ? 'Great work today! Make a profile so your circuit, XP and streak stay safe.' : 'Hi, I’m Max! Let’s get you building circuits.')} />
      <h1 className={s.h1}>Create your profile</h1>
      <form action={action} className={s.form}>
        <input type="hidden" name="next" value={next} />
        <Input name="name" placeholder="Your name" autoComplete="name" required maxLength={50} autoFocus />
        <Input name="email" type="email" placeholder="Email" autoComplete="email" required />
        <Password autoComplete="new-password" placeholder="Password (8+ characters)" />
        <Go>Create account</Go>
      </form>
      <Social providers={providers} next={next} />
      <p className={s.foot}>Already have an account? <Link href={withNext('/login', next)}>Log in</Link></p>
      <Legal verb="signing up" />
    </AuthCard>
  );
}

/* ---------------------------------------------------------------- forgot / reset */
export function ForgotForm() {
  const [state, action] = useActionState<FormState, FormData>(forgotPassword, undefined);
  const swap = { href: '/login', label: 'Log in' };
  if (state?.done) {
    return (
      <AuthCard close={HOME_HREF} swap={swap}>
        <MaxSays mood="excited" text="Done! Look for my email and pick a new password." />
        <h1 className={s.h1}>Check your inbox</h1>
        <p className={s.sub}>If there&apos;s an account for <b>{state.email}</b>, we&apos;ve sent it a link to pick a new password.</p>
        <Link href="/login" className={`${o.btn} ${o.btn_outline} ${s.go}`}>Back to log in</Link>
      </AuthCard>
    );
  }
  return (
    <AuthCard close={HOME_HREF} swap={swap}>
      <MaxSays oops={!!state?.error} mood="thinking" text={state?.error ?? 'Forgot it? No worries, it happens to me too.'} />
      <h1 className={s.h1}>Forgot password</h1>
      <p className={s.sub}>Enter your email and we&apos;ll send you a link to pick a new one.</p>
      <form action={action} className={s.form}>
        <Input name="email" type="email" placeholder="Email" autoComplete="email" required autoFocus />
        <Go>Send the link</Go>
      </form>
      <p className={s.foot}>Remembered it? <Link href="/login">Log in</Link></p>
    </AuthCard>
  );
}

export function ResetForm({ signedIn }: { signedIn: boolean }) {
  const [state, action] = useActionState<FormState, FormData>(resetPassword, undefined);
  if (!signedIn) {
    return (
      <AuthCard close={HOME_HREF} swap={{ href: '/login', label: 'Log in' }}>
        <MaxSays mood="sad" text="Oh no, that link has expired. Links only work once, for a short time." />
        <h1 className={s.h1}>That link has expired</h1>
        <Link href="/forgot-password" className={`${o.btn} ${s.go}`}>Send me a new link</Link>
      </AuthCard>
    );
  }
  return (
    <AuthCard close={HOME_HREF}>
      <MaxSays oops={!!state?.error} mood="happy" text={state?.error ?? 'Pick a new password you’ll remember.'} />
      <h1 className={s.h1}>New password</h1>
      <form action={action} className={s.form}>
        <Password autoComplete="new-password" placeholder="New password (8+ characters)" />
        <Password name="again" autoComplete="new-password" placeholder="Type it again" />
        <Go>Save new password</Go>
      </form>
    </AuthCard>
  );
}
