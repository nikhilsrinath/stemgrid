'use client';

/* The learner auth forms (sign in, sign up, forgot and reset password) in the onboarding's look, framed by
   src/ui/AuthCard.tsx with Max on top. Institutions have their own enquiry form (forms.tsx), never shown here. */

import Link from 'next/link';
import { useActionState, useState, type ReactNode } from 'react';
import { useFormStatus } from 'react-dom';
import { forgotPassword, resetPassword, signIn, signInWithProvider, signUp, type FormState } from './actions';
import { AuthCard, MaxSays } from '@/ui/AuthCard';
import { HOME_HREF } from '@/lib/hosts';
import { LINKS } from '@/lib/links';
import type { Providers } from '@/lib/origin';
import o from '@/onboard/onboard.module.css';
import s from '@/ui/signin.module.css';

const withNext = (path: string, next: string) => (next && next !== '/projects' ? `${path}?next=${encodeURIComponent(next)}` : path);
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

const GoogleLogo = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" /><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" /><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" /><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" /></svg>
);
const AppleLogo = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.37 1.43c0 1.14-.5 2.27-1.18 3.08-.74.9-1.99 1.57-2.99 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.57-2.27 1.21-2.98.8-.94 2.14-1.64 3.25-1.68.03.13.05.28.05.43Zm4.56 15.71c-.03.07-.46 1.58-1.52 3.12-.94 1.34-1.94 2.71-3.43 2.71-1.52 0-1.9-.88-3.63-.88-1.7 0-2.3.91-3.67.91-1.38 0-2.33-1.26-3.43-2.8C4 18.38 2.96 15.57 2.96 12.92c0-4.28 2.8-6.55 5.55-6.55 1.45 0 2.68.95 3.6.95.87 0 2.22-1.01 3.9-1.01.61 0 2.89.06 4.38 2.19-.13.09-2.38 1.37-2.38 4.19 0 3.26 2.85 4.42 2.96 4.45Z" /></svg>
);

function SocialSubmit({ children }: { children: ReactNode }) {
  const { pending } = useFormStatus();
  return <button type="submit" className={s.socialBtn} disabled={pending}>{children}</button>;
}

function Social({ providers, next, from }: { providers: Providers; next: string; from: 'login' | 'signup' }) {
  const list = (['google', 'apple'] as const).filter(p => providers[p]);
  if (!list.length) return null;
  return (
    <>
      <div className={s.or}>OR</div>
      <div className={s.social}>
        {list.map(p => (
          <form key={p} action={signInWithProvider}>
            <input type="hidden" name="provider" value={p} />
            <input type="hidden" name="next" value={next} />
            <input type="hidden" name="from" value={from} />
            <SocialSubmit>{p === 'google' ? <><GoogleLogo />Google</> : <><AppleLogo />Apple</>}</SocialSubmit>
          </form>
        ))}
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
      <Social providers={providers} next={next} from="login" />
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
      <Social providers={providers} next={next} from="signup" />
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
