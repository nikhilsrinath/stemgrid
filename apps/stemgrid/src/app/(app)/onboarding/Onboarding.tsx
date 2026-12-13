'use client';

import Link from 'next/link';
import { useActionState, useEffect, useState, type ReactNode } from 'react';
import { HOME_HREF } from '@/lib/hosts';
import { AGES, CITY_MAX, GRADES, SCHOOL_MAX, occupation, occupationsFor } from '@/lib/profile-details';
import { useStepHistory } from '@/lib/step-history';
import { PARENT_EMAIL, PARENT_PHONE, needsParent } from '@/lib/parent';
import type { Profile } from '@/lib/types';
import { MaxProvider, MaxSpot, Say, useMax } from '@/onboard/Max';
import { sfx } from '@/onboard/sound';
import type { Mood } from '@/onboard/stage';
import { Icon } from '@/onboard/icons';
import { Button, Tile, useKeys } from '@/onboard/ui';
import ob from '@/onboard/onboard.module.css';
import MaxLogo from '@/ui/MaxLogo';
import { signOut } from '../../(auth)/actions';
import { completeOnboarding, type ProfileState } from '../actions';
import x from './onboarding.module.css';

/* The profile set-up after a learner's first sign-in, in the /start onboarding's look (src/onboard): the progress bar
   on top, and each question in one box in the middle of a soft grey page, with Max asking it from his bubble at the
   top of the box (and reading out anything that went wrong, in a rose bubble), the answer under him and the chunky
   red button along the bottom. One question a step: name, age (tiles), what they do (tiles; under 18s aren't offered
   the working ones), then only what fits that: the class (school students) and where (school, college, company or
   business), and last the city. Where and city may be left blank; everything is sent once, at the end. Not asked
   here: the username (the server makes one from the name), the picture and bio, and the role (it follows from what
   they do); all of them can be changed on /profile. "What do you do?" is skipped when /start already answered it
   (page.tsx passes it as known). Under 18s end with a parent's or guardian's details, who are emailed a link to
   approve the account (src/lib/parent-consent.ts). Each step is a browser history entry, so Back and Forward move
   between steps. */

const firstName = (name: string) => { const f = name.trim().split(/\s+/)[0] ?? ''; return f ? f[0].toUpperCase() + f.slice(1) : ''; };

type Key = 'name' | 'age' | 'occupation' | 'grade' | 'org' | 'city' | 'parent';
type Ask = { key: Key; tab: string; line: string; mood: Mood };

/* The steps for this answer to "What do you do?", and what Max asks on each. The name is the one known when the step
   opens, so the line doesn't change (and he doesn't start again) while it's being typed. known: what they do, when
   /start already said it (then it isn't asked again). minor: under 18, so a parent's details come last. */
function asks(job: string, first: string, known: boolean, minor: boolean, again = false): Ask[] {
  const o = occupation(job);
  return [
    { key: 'name', tab: 'Your name', line: again ? 'Welcome back! A few quick questions I never asked you. Is this your name?' : 'Welcome to StemGrid! I’m Max. What’s your name?', mood: 'wave' },
    { key: 'age', tab: 'Your age', line: `Nice to meet you${first ? `, ${first}` : ''}! How old are you?`, mood: 'excited' },
    ...(known ? [] : [{ key: 'occupation', tab: 'What you do', line: 'And what do you do?', mood: 'curious' } as Ask]),
    ...(job === 'school' ? [{ key: 'grade', tab: 'Your class', line: 'Which class are you studying in?', mood: 'curious' } as Ask] : []),
    ...(o && 'org' in o ? [{ key: 'org', tab: o.org.tab, line: o.org.ask, mood: 'happy' } as Ask] : []),
    { key: 'city', tab: 'Your city', line: `${minor ? '' : 'Last one! '}Which city are you from?`, mood: 'winking' },
    ...(minor ? [{ key: 'parent', tab: 'Your parent', line: 'Last one! You’re under 18, so a parent or guardian needs to say OK. Who should I ask?', mood: 'happy' } as Ask] : []),
  ];
}
/** The step to go back to when the server finds a problem with a field. */
const KEY_OF: Record<string, Key> = { display_name: 'name', age: 'age', occupation: 'occupation', grade: 'grade', school: 'org', city: 'city', parent_name: 'parent', parent_email: 'parent', parent_phone: 'parent' };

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
/** again: an account that finished onboarding before the age was asked (13 Dec 2026), sent back once to answer it. */
export default function Onboarding({ profile, next, at = 0, known = null, again = false }: { profile: Profile; next: string; at?: number; known?: string | null; again?: boolean }) {
  const [step, setStep] = useState(at);
  const [name, setName] = useState(profile.display_name);
  const [age, setAge] = useState<number | null>(profile.age ?? null);
  const [job, setJob] = useState(profile.occupation ?? '');
  const [grade, setGrade] = useState(profile.grade ?? '');
  const [school, setSchool] = useState(profile.school ?? '');
  const [city, setCity] = useState(profile.city ?? '');
  const [pName, setPName] = useState('');
  const [pEmail, setPEmail] = useState('');
  const [pPhone, setPPhone] = useState('');
  const [state, action, pending] = useActionState<ProfileState, FormData>(completeOnboarding, undefined);
  const [oops, setOops] = useState('');
  const [asked, setAsked] = useState(() => firstName(profile.display_name));   // the name in Max's line
  useKeys();

  const show = (s: number) => { setOops(''); setAsked(firstName(name)); setStep(s); window.scrollTo({ top: 0 }); };
  const steps = useStepHistory('sg:onboarding', step, show, { fresh: true });

  // the server's answer: Max reads out what went wrong, on the step it's about
  useEffect(() => {
    if (!state?.error) return;
    const s = state.field ? ASK.findIndex(a => a.key === KEY_OF[state.field!]) : -1;
    if (s >= 0 && s !== step) { steps.replace(s); setStep(s); }
    setOops(state.error);
  }, [state]);   // eslint-disable-line react-hooks/exhaustive-deps

  const minor = needsParent(age);
  const ASK = asks(job, asked, !!known && job === known, minor, again), LAST = ASK.length - 1;
  const at_ = Math.min(step, LAST), ask = ASK[at_], where = occupation(job);
  const org = where && 'org' in where ? where.org : null;

  /** What's missing before this step can move on, if anything (where and city may be left blank). */
  const missing = (k: Key) =>
    k === 'name' && !name.trim() ? 'Tell me what to call you first.'
    : k === 'age' && age == null ? 'Tap how old you are.'
    : k === 'occupation' && !job ? 'Pick what you do.'
    : k === 'grade' && !grade ? 'Pick your class from the list.'
    : k === 'parent' && pName.trim().length < 2 ? 'Add your parent’s or guardian’s name.'
    : k === 'parent' && !PARENT_EMAIL.test(pEmail.trim()) ? 'Add their email address.'
    : k === 'parent' && !PARENT_PHONE.test(pPhone.trim()) ? 'Add their mobile number.'
    : '';

  /** A new answer to "What do you do?": where they were before no longer applies. */
  const pickJob = (v: string) => { if (v !== job) setSchool(''); setJob(v); setOops(''); };
  const pickAge = (v: number) => {
    setAge(v); setOops('');
    if (job && !occupationsFor(v).some(o => o.value === job)) pickJob('');
  };

  const go = (n: number) => {
    if (n < step) { if (!steps.back()) { steps.replace(n); show(n); } return; }
    const why = missing(ask.key);
    if (why) return setOops(why);
    steps.push(n); show(n);
  };

  return (
    <div className={ob.page}>
      <MaxProvider screen={`profile-${ask.key}`}>
        <Page progress={0.1 + 0.9 * (step / ASK.length)}>
          <form action={action} className={x.box} noValidate
            onSubmit={e => { if (step < LAST) { e.preventDefault(); go(step + 1); } else setOops(''); }}>
            <Cues step={step} />
            <div className={x.head}>
              <span className={x.stepTag}>Step {at_ + 1} · {ask.tab}</span>
              <div className={`${ob.ask2} ${x.ask}`}>
                <MaxSpot size={112} />
                <Say key={oops || step} text={oops || ask.line} mood={oops ? 'sad' : ask.mood} className={oops ? x.oops : undefined} />
              </div>
            </div>

            <div key={step} className={x.body}>
              {ask.key === 'name' && (
                <label className={x.field}>
                  <span className={x.label}>Your name</span>
                  <input className={x.input} value={name} onChange={e => setName(e.target.value)} maxLength={50} autoComplete="name" placeholder="Asha Raman" autoFocus />
                </label>
              )}

              {ask.key === 'age' && (
                <div className={x.ages} role="group" aria-label="How old are you?">
                  {AGES.map(a => (
                    <button key={a.value} type="button" data-key={`age-${a.value}`} aria-pressed={age === a.value}
                      className={`${ob.tile} ${x.age} ${age === a.value ? ob.tileOn : ''}`}
                      onClick={() => { sfx.tap(); pickAge(a.value); }}>
                      {a.label}
                    </button>
                  ))}
                </div>
              )}

              {ask.key === 'occupation' && (
                <div className={x.jobs} role="group" aria-label="What do you do?">
                  {occupationsFor(age ?? 18).map((o, i) => (
                    <Tile key={o.value} index={i} layout="row" icon={<Icon name={o.icon} size={32} />} label={o.label} selected={job === o.value} onClick={() => pickJob(o.value)} />
                  ))}
                </div>
              )}

              {ask.key === 'grade' && (
                <label className={x.field}>
                  <span className={x.label}>Your class</span>
                  <select className={`${x.input} ${x.select}`} value={grade} onChange={e => { setGrade(e.target.value); setOops(''); }} data-empty={!grade || undefined} autoFocus>
                    <option value="" disabled>Pick your class</option>
                    {GRADES.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
                  </select>
                </label>
              )}

              {ask.key === 'org' && org && (
                <label className={x.field}>
                  <span className={x.label}><span>{org.label} <em>(optional)</em></span></span>
                  <input className={x.input} value={school} onChange={e => setSchool(e.target.value)} maxLength={SCHOOL_MAX} autoComplete="off" placeholder={org.hint} autoFocus />
                </label>
              )}

              {ask.key === 'parent' && (
                <>
                  <label className={x.field}>
                    <span className={x.label}>Parent’s or guardian’s name</span>
                    <input className={x.input} value={pName} onChange={e => setPName(e.target.value)} maxLength={80} autoComplete="off" placeholder="e.g. Lakshmi Raman" autoFocus />
                  </label>
                  <label className={x.field}>
                    <span className={x.label}>Their email</span>
                    <input className={x.input} type="email" value={pEmail} onChange={e => setPEmail(e.target.value)} maxLength={160} autoComplete="off" placeholder="parent@example.com" />
                  </label>
                  <label className={x.field}>
                    <span className={x.label}>Their mobile number</span>
                    <input className={x.input} type="tel" value={pPhone} onChange={e => setPPhone(e.target.value)} maxLength={20} autoComplete="off" placeholder="+91 98765 43210" />
                  </label>
                  <p className={x.hint}>We’ll email them a link to approve your account. You can start learning straight away.</p>
                </>
              )}

              {ask.key === 'city' && (
                <label className={x.field}>
                  <span className={x.label}><span>City <em>(optional)</em></span></span>
                  <input className={x.input} value={city} onChange={e => setCity(e.target.value)} maxLength={CITY_MAX} autoComplete="address-level2" placeholder="e.g. Chennai" autoFocus />
                </label>
              )}
            </div>

            <input type="hidden" name="next" value={next} />
            <input type="hidden" name="display_name" value={name} />
            <input type="hidden" name="age" value={age ?? ''} />
            <input type="hidden" name="occupation" value={job} />
            <input type="hidden" name="grade" value={grade} />
            <input type="hidden" name="school" value={school} />
            <input type="hidden" name="city" value={city} />
            <input type="hidden" name="parent_name" value={minor ? pName : ''} />
            <input type="hidden" name="parent_email" value={minor ? pEmail : ''} />
            <input type="hidden" name="parent_phone" value={minor ? pPhone : ''} />

            <div className={x.foot}>
              {step > 0 ? <Button kind="ghost" onClick={() => go(step - 1)} disabled={pending}>Back</Button> : <span />}
              <Button primary type="submit" disabled={!!missing(ask.key) || pending}>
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
