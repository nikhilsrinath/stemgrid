'use client';

import Link from 'next/link';
import { useActionState, useEffect, useState, type ReactNode } from 'react';
import { HOME_HREF } from '@/lib/hosts';
import { AGES, CITY_MAX, GRADES, SCHOOL_MAX } from '@/lib/profile-details';
import { useStepHistory } from '@/lib/step-history';
import type { Profile } from '@/lib/types';
import { MaxProvider, MaxSpot, Say, useMax } from '@/onboard/Max';
import { sfx } from '@/onboard/sound';
import type { Mood } from '@/onboard/stage';
import { Button, useKeys } from '@/onboard/ui';
import ob from '@/onboard/onboard.module.css';
import MaxLogo from '@/ui/MaxLogo';
import { signOut } from '../../(auth)/actions';
import { completeOnboarding, type ProfileState } from '../actions';
import x from './onboarding.module.css';

/* The profile set-up after a learner's first sign-in, in the /start onboarding's look (src/onboard): the progress bar
   on top, and each question in one box in the middle of a soft grey page, with Max asking it from his bubble at the
   top of the box (and reading out anything that went wrong, in a rose bubble), the answer under him and the chunky
   red button along the bottom. Five questions, one a step (owner's list, 10 Dec 2026): name, age (tiles), class
   (a dropdown), then school and city, which may be left blank; everything is sent once, at the end. Not asked here:
   the username (the server makes one from the name), the picture and bio, and the role (the one picked on /start,
   which page.tsx passes in, or student); all of them can be changed on /profile. Each step is a browser history
   entry, so Back and Forward move between steps. */

const firstName = (name: string) => { const f = name.trim().split(/\s+/)[0] ?? ''; return f ? f[0].toUpperCase() + f.slice(1) : ''; };

/* What Max asks on each step. The name is the one known when the step opens, so the line doesn't change (and he
   doesn't start again) while it's being typed. */
const ASK: { tab: string; line: (first: string) => string; mood: Mood }[] = [
  { tab: 'Your name', line: () => 'Welcome to StemGrid! I’m Max. What’s your name?', mood: 'wave' },
  { tab: 'Your age', line: f => `Nice to meet you${f ? `, ${f}` : ''}! How old are you?`, mood: 'excited' },
  { tab: 'Your class', line: () => 'Which class are you studying in?', mood: 'curious' },
  { tab: 'Your school', line: () => 'What’s your school name?', mood: 'happy' },
  { tab: 'Your city', line: () => 'Last one! Which city are you from?', mood: 'winking' },
];
const LAST = ASK.length - 1;
/** The step to go back to when the server finds a problem with a field. */
const STEP_OF: Record<string, number> = { display_name: 0, age: 1, grade: 2, school: 3, city: 4 };

/* ---------------------------------------------------------------- the frame */
function Top({ progress }: { progress?: number }) {
  return (
    <header className={`${ob.top} ${x.top}`}>
      <div className={`${ob.topIn} ${x.topIn}`}>
        <Link href={HOME_HREF} className={x.logo} aria-label="StemGrid home"><MaxLogo /></Link>
        {progress != null ? (
          <div className={ob.bar} role="progressbar" aria-label="Your profile" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
            <i style={{ width: `${Math.max(4, progress * 100)}%` }} />
          </div>
        ) : <div className={ob.barSpace} />}
        <form action={signOut}><button className={x.out}>Sign out</button></form>
      </div>
    </header>
  );
}

/** The soft grey page with the top bar, and the box in the middle of it. */
function Page({ progress, children }: { progress?: number; children: ReactNode }) {
  return (
    <div className={`${ob.frame} ${x.page}`}>
      <Top progress={progress} />
      <main className={x.main}>{children}</main>
    </div>
  );
}

/** The page without the steps (for the "couldn't load your profile" message). */
export function OnboardingShell({ children }: { children: ReactNode }) {
  return (
    <div className={ob.page}>
      <Page><div className={`${x.box} ${x.note}`}>{children}</div></Page>
    </div>
  );
}

/* ---------------------------------------------------------------- the steps */
/** at: the step it opens on (only the /dev/onboarding preview passes it). */
export default function Onboarding({ profile, next, at = 0 }: { profile: Profile; next: string; at?: number }) {
  const [step, setStep] = useState(at);
  const [name, setName] = useState(profile.display_name);
  const [age, setAge] = useState<number | null>(profile.age ?? null);
  const [grade, setGrade] = useState(profile.grade ?? '');
  const [school, setSchool] = useState(profile.school ?? '');
  const [city, setCity] = useState(profile.city ?? '');
  const role = profile.role ?? 'student';
  const [state, action, pending] = useActionState<ProfileState, FormData>(completeOnboarding, undefined);
  const [oops, setOops] = useState('');
  const [asked, setAsked] = useState(() => firstName(profile.display_name));   // the name in Max's line
  useKeys();

  const show = (s: number) => { setOops(''); setAsked(firstName(name)); setStep(s); window.scrollTo({ top: 0 }); };
  const steps = useStepHistory('sg:onboarding', step, show, { fresh: true });

  // the server's answer: Max reads out what went wrong, on the step it's about
  useEffect(() => {
    if (!state?.error) return;
    const s = state.field ? STEP_OF[state.field] : undefined;
    if (s != null && s !== step) { steps.replace(s); setStep(s); }
    setOops(state.error);
  }, [state]);   // eslint-disable-line react-hooks/exhaustive-deps

  /** What's missing before this step can move on, if anything (school and city may be left blank). */
  const missing = (s: number) =>
    s === 0 && !name.trim() ? 'Tell me what to call you first.'
    : s === 1 && age == null ? 'Tap how old you are.'
    : s === 2 && !grade ? 'Pick your class from the list.'
    : '';

  const go = (n: number) => {
    if (n < step) { if (!steps.back()) { steps.replace(n); show(n); } return; }
    const why = missing(step);
    if (why) return setOops(why);
    steps.push(n); show(n);
  };

  const ask = ASK[step];

  return (
    <div className={ob.page}>
      <MaxProvider screen={`profile-${step}`}>
        <Page progress={0.1 + 0.9 * (step / ASK.length)}>
          <form action={action} className={x.box} noValidate
            onSubmit={e => { if (step < LAST) { e.preventDefault(); go(step + 1); } else setOops(''); }}>
            <Cues step={step} />
            <div className={x.head}>
              <span className={x.stepTag}>Step {step + 1} of {ASK.length} · {ask.tab}</span>
              <div className={`${ob.ask2} ${x.ask}`}>
                <MaxSpot size={112} />
                <Say key={oops || step} text={oops || ask.line(asked)} mood={oops ? 'sad' : ask.mood} className={oops ? x.oops : undefined} />
              </div>
            </div>

            <div key={step} className={x.body}>
              {step === 0 && (
                <label className={x.field}>
                  <span className={x.label}>Your name</span>
                  <input className={x.input} value={name} onChange={e => setName(e.target.value)} maxLength={50} autoComplete="name" placeholder="Asha Raman" autoFocus />
                </label>
              )}

              {step === 1 && (
                <div className={x.ages} role="group" aria-label="How old are you?">
                  {AGES.map(a => (
                    <button key={a.value} type="button" data-key={`age-${a.value}`} aria-pressed={age === a.value}
                      className={`${ob.tile} ${x.age} ${age === a.value ? ob.tileOn : ''}`}
                      onClick={() => { sfx.tap(); setAge(a.value); setOops(''); }}>
                      {a.label}
                    </button>
                  ))}
                </div>
              )}

              {step === 2 && (
                <label className={x.field}>
                  <span className={x.label}>Your class</span>
                  <select className={`${x.input} ${x.select}`} value={grade} onChange={e => { setGrade(e.target.value); setOops(''); }} data-empty={!grade || undefined} autoFocus>
                    <option value="" disabled>Pick your class</option>
                    {GRADES.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
                  </select>
                </label>
              )}

              {step === 3 && (
                <label className={x.field}>
                  <span className={x.label}><span>School name <em>(optional)</em></span></span>
                  <input className={x.input} value={school} onChange={e => setSchool(e.target.value)} maxLength={SCHOOL_MAX} autoComplete="off" placeholder="e.g. Sunrise Public School" autoFocus />
                </label>
              )}

              {step === 4 && (
                <label className={x.field}>
                  <span className={x.label}><span>City <em>(optional)</em></span></span>
                  <input className={x.input} value={city} onChange={e => setCity(e.target.value)} maxLength={CITY_MAX} autoComplete="address-level2" placeholder="e.g. Chennai" autoFocus />
                </label>
              )}
            </div>

            <input type="hidden" name="next" value={next} />
            <input type="hidden" name="display_name" value={name} />
            <input type="hidden" name="role" value={role} />
            <input type="hidden" name="age" value={age ?? ''} />
            <input type="hidden" name="grade" value={grade} />
            <input type="hidden" name="school" value={school} />
            <input type="hidden" name="city" value={city} />

            <div className={x.foot}>
              {step > 0 ? <Button kind="ghost" onClick={() => go(step - 1)} disabled={pending}>Back</Button> : <span />}
              <Button primary type="submit" disabled={!!missing(step) || pending}>
                {pending && <span className={x.spin} aria-hidden="true" />}
                {step < LAST ? 'Continue' : 'Start learning'}
              </Button>
            </div>
          </form>
        </Page>
      </MaxProvider>
    </div>
  );
}

/** Max waves as he comes in, and hops a little as each new question comes up (inside MaxProvider, for useMax). */
function Cues({ step }: { step: number }) {
  const { guide } = useMax();
  useEffect(() => { guide?.enter('wave'); }, [guide]);
  useEffect(() => { if (step === 0) return; const t = setTimeout(() => guide?.hop(0.22), 420); return () => clearTimeout(t); }, [guide, step]);
  return null;
}
