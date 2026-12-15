'use client';

import Link from 'next/link';
import { isParked } from '@/lib/parked';
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useFormStatus } from 'react-dom';
import { submitEnquiry, type EnquiryState } from './actions';
import AuthSplit, { type AuthAside } from '@/ui/AuthSplit';
import { useStepHistory } from '@/lib/step-history';
import s from '@/ui/ui.module.css';
import a from '@/ui/auth.module.css';

/* ---------------------------------------------------------------- shared with onboarding / profile (cream card look) */
export function Submit({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={`${s.btn} ${s.btnBlock} ${className}`} disabled={pending} data-hero-cta>
      {pending && <span className={s.spinner} aria-hidden="true" />}{children}
    </button>
  );
}

export function ErrorLine({ msg }: { msg?: string | null }) {
  if (!msg) return null;
  return <div className={s.error} role="alert"><span aria-hidden="true">⚠</span><span>{msg}</span></div>;
}

/* ---------------------------------------------------------------- dark auth pieces */
function Go({ children, pending }: { children: ReactNode; pending?: boolean }) {
  const st = useFormStatus();
  const busy = pending ?? st.pending;
  return (
    <button type="submit" className={`${a.btn} ${a.block}`} disabled={busy}>
      {busy && <span className={a.spinner} aria-hidden="true" />}{children}
    </button>
  );
}

function Oops({ msg }: { msg?: string | null }) {
  if (!msg) return null;
  return <div className={a.error} role="alert"><span aria-hidden="true">!</span><span>{msg}</span></div>;
}

function Field({ label, opt, children, hint }: { label: string; opt?: boolean; children: ReactNode; hint?: string }) {
  return (
    <label className={a.field}>
      <span className={a.label}><span>{label}{opt && <em> (optional)</em>}</span></span>
      {children}
      {hint && <span className={a.hint}>{hint}</span>}
    </label>
  );
}

function Select({ name, options, required = true, placeholder = 'Select…', onChange }: { name: string; options: string[]; required?: boolean; placeholder?: string; onChange?: (v: string) => void }) {
  return (
    <select className={a.select} name={name} required={required} defaultValue="" onChange={e => onChange?.(e.target.value)}>
      <option value="" disabled={required}>{placeholder}</option>
      {options.map(o => <option key={o}>{o}</option>)}
    </select>
  );
}

function Chips({ legend, name, options, type = 'checkbox', opt, required }: { legend: string; name: string; options: string[]; type?: 'checkbox' | 'radio'; opt?: boolean; required?: boolean }) {
  return (
    <fieldset className={a.chips} data-required={required || undefined} data-name={name}>
      <legend>{legend}{opt && <em> (optional)</em>}</legend>
      {options.map(o => (
        <label key={o} className={a.chip}>
          <input type={type} name={name} value={o} />
          <span>{o}</span>
        </label>
      ))}
    </fieldset>
  );
}

/* ---------------------------------------------------------------- institution enquiry (3 steps, one form) */
/* /signup?as=institution: schools and organisations. An enquiry, not an account; the learner sign-up
   (learner.tsx) never shows it. */
const INSTITUTION_ASIDE: Omit<AuthAside, 'active'> = {
  title: 'Bring StemGrid to your campus',
  steps: ['Your institution', 'Point of contact', 'What you need'],
};

export function InstitutionFlow() {
  const [step, setStep] = useState(0);
  return (
    <AuthSplit aside={{ ...INSTITUTION_ASIDE, active: step }} wide>
      {step < 3 && <h1 className={a.h1}>Partner with StemGrid</h1>}
      <InstitutionForm step={step} setStep={setStep} />
    </AuthSplit>
  );
}

const ORG_TYPES = ['School', 'Coaching centre / academy', 'College / university', 'Tinkering or STEM lab', 'Company (CSR / L&D)', 'NGO / foundation', 'Government body', 'Distributor / reseller', 'Other'];
const CURRICULA = ['CBSE', 'ICSE / ISC', 'State board', 'IB', 'Cambridge (IGCSE)', 'Other'];
const LEARNERS = ['Under 200', '200 – 500', '500 – 1,000', '1,000 – 3,000', '3,000+'];
const LEVELS = ['Primary (1–5)', 'Middle (6–8)', 'Secondary (9–10)', 'Senior secondary (11–12)', 'Undergraduate', 'Postgraduate', 'Adults / professionals'];
const ROLES = ['Principal / Director', 'Founder / Owner', 'Trustee / Management', 'Head of department', 'STEM / Lab coordinator', 'Teacher / Faculty', 'Purchase / Administration', 'Other'];
const INTERESTS = ['Quark kits for classrooms', 'Simulator access for learners', 'Complete STEM / robotics lab', 'Teacher training', 'Curriculum & lesson plans', 'Workshops & competitions', 'Founding membership', 'Reselling StemGrid'];
const SETUPS = ['No lab yet', 'We have a lab and want to upgrade', 'We use kits from another brand', 'We run STEM classes without kits'];
const TIMELINES = ['Within a month', 'This term', 'Next academic year', 'Just exploring'];
const DECISIONS = ['I make the decision', 'I recommend to management', 'I am gathering information'];
const BUDGETS = ['Approved', 'Being planned', 'Not yet discussed'];
const HEARD = ['Google search', 'Social media', 'A school or colleague', 'Event or exhibition', 'StemGrid team reached out', 'Other'];

const STEPS = [
  { head: 'Your institution' },
  { head: 'Point of contact' },
  { head: 'What you need' },
];

function InstitutionForm({ step, setStep }: { step: number; setStep: (n: number) => void }) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, undefined);
  const [orgType, setOrgType] = useState('');
  const [hint, setHint] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const done = !!state?.done;
  // each step is a browser history entry; once the enquiry is sent, Back leaves the page instead of stepping through it
  const steps = useStepHistory('sg:enquiry', step, n => {
    if (done) { steps.exit(); return; }
    setHint(null); setStep(n); window.scrollTo({ top: 0 });
  }, { fresh: true });
  useEffect(() => { if (done) { steps.replace(3); setStep(3); } }, [done, setStep]);   // eslint-disable-line react-hooks/exhaustive-deps

  /* Checks the visible step only (the form is noValidate, so hidden steps don't block). */
  const valid = (i: number) => {
    const box = formRef.current?.querySelector<HTMLElement>(`[data-step="${i}"]`);
    if (!box) return true;
    for (const el of box.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea')) {
      if (el.type === 'checkbox' || el.type === 'radio') continue;
      if (!el.checkValidity()) { el.reportValidity(); return false; }
    }
    for (const fs of box.querySelectorAll<HTMLFieldSetElement>('fieldset[data-required]')) {
      if (!fs.querySelector('input:checked')) {
        setHint(`Pick at least one: ${fs.querySelector('legend')?.firstChild?.textContent ?? 'option'}.`);
        fs.querySelector('input')?.focus();
        return false;
      }
    }
    const consent = box.querySelector<HTMLInputElement>('input[name="consent"]');
    if (consent && !consent.checked) { consent.setCustomValidity('Tick this so we can contact you.'); consent.reportValidity(); consent.setCustomValidity(''); return false; }
    setHint(null);
    return true;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!valid(step)) return;
    if (step < 2) { steps.push(step + 1); setStep(step + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };

  if (done) {
    return (
      <div className={a.done}>
        <div className={a.tick}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg></div>
        <h1 className={a.h1}>Thank you{state?.name ? `, ${state.name}` : ''}</h1>
        <div className={a.refBox}><small>Your reference</small><b>{state?.ref}</b></div>
        {!isParked('/simulator') && <Link href="/simulator" className={`${a.btn} ${a.block}`}>Try the simulator</Link>}
        <p className={a.fine}>Call us: <a href="tel:+918925172636">+91 89251 72636</a></p>
      </div>
    );
  }

  return (
    <>
      <div className={a.progress}>
        {STEPS.map((t, i) => (
          <div key={t.head} className={a.pStep} data-on={i === step} data-done={i < step}><i /><span>{i + 1}. {t.head}</span></div>
        ))}
      </div>
      <form ref={formRef} className={a.form} onSubmit={onSubmit} noValidate>
        <Oops msg={hint ?? state?.error} />
        <div className={a.hp} aria-hidden="true"><label>Company fax<input name="company_fax" tabIndex={-1} autoComplete="off" /></label></div>

        {/* 1. the institution */}
        <div className={a.step} data-step="0" hidden={step !== 0}>
          <Field label="Institution name">
            <input className={a.input} name="org_name" required minLength={2} maxLength={120} autoComplete="organization" />
          </Field>
          <div className={a.row}>
            <Field label="Type of institution"><Select name="org_type" options={ORG_TYPES} onChange={setOrgType} /></Field>
            <Field label="Number of learners"><Select name="learners" options={LEARNERS} /></Field>
          </div>
          {orgType === 'School' && <Field label="Board / curriculum" opt><Select name="curriculum" options={CURRICULA} required={false} placeholder="Select…" /></Field>}
          <div className={a.row}>
            <Field label="City"><input className={a.input} name="city" required maxLength={80} autoComplete="address-level2" /></Field>
            <Field label="State / region"><input className={a.input} name="region" required maxLength={80} autoComplete="address-level1" /></Field>
          </div>
          <div className={a.row}>
            <Field label="Country"><input className={a.input} name="country" defaultValue="India" required maxLength={60} autoComplete="country-name" /></Field>
            <Field label="Website" opt><input className={a.input} name="website" placeholder="yourschool.edu.in" maxLength={200} autoComplete="url" /></Field>
          </div>
          <Chips legend="Age groups you teach" name="levels" options={LEVELS} opt />
        </div>

        {/* 2. the contact */}
        <div className={a.step} data-step="1" hidden={step !== 1}>
          <div className={a.row}>
            <Field label="Full name"><input className={a.input} name="contact_name" required minLength={2} maxLength={80} autoComplete="name" /></Field>
            <Field label="Your role"><Select name="designation" options={ROLES} /></Field>
          </div>
          <Field label="Work email">
            <input className={a.input} name="email" type="email" placeholder="name@yourschool.edu.in" required maxLength={160} autoComplete="email" />
          </Field>
          <Field label="Phone number">
            <input className={a.input} name="phone" type="tel" placeholder="+91 98765 43210" required pattern="\+?[0-9 ()\-]{7,20}" maxLength={20} autoComplete="tel" />
          </Field>
          <div className={a.row}>
            <Field label="Best way to reach you" opt><Select name="channel" options={['Phone call', 'WhatsApp', 'Email']} required={false} placeholder="Any" /></Field>
            <Field label="Best time" opt><Select name="best_time" options={['Morning (9–12)', 'Afternoon (12–4)', 'Evening (4–7)']} required={false} placeholder="Any time" /></Field>
          </div>
        </div>

        {/* 3. what they need */}
        <div className={a.step} data-step="2" hidden={step !== 2}>
          <Chips legend="Interested in" name="interests" options={INTERESTS} required />
          <div className={a.row}>
            <Field label="When do you want to start?"><Select name="timeline" options={TIMELINES} /></Field>
            <Field label="Your current setup" opt><Select name="current_setup" options={SETUPS} required={false} /></Field>
          </div>
          <div className={a.row}>
            <Field label="Your part in the decision" opt><Select name="decision_role" options={DECISIONS} required={false} /></Field>
            <Field label="Budget status" opt><Select name="budget" options={BUDGETS} required={false} /></Field>
          </div>
          <Field label="How did you hear about us?" opt><Select name="heard_from" options={HEARD} required={false} /></Field>
          <Field label="Anything else we should know?" opt>
            <textarea className={a.textarea} name="message" maxLength={2000} placeholder="Number of classrooms, lab space, dates that matter, questions…" />
          </Field>
          <label className={a.check}>
            <input type="checkbox" name="consent" required />
            <span>I agree that StemGrid may contact me by phone, WhatsApp or email about this enquiry.</span>
          </label>
        </div>

        <div className={a.nav}>
          {step > 0 && <button type="button" className={`${a.btn} ${a.btnGhost}`} onClick={() => { setHint(null); if (!steps.back()) { steps.replace(step - 1); setStep(step - 1); } }}>Back</button>}
          <Go pending={pending}>{step < 2 ? 'Continue' : 'Send enquiry'}</Go>
        </div>
      </form>
      <p className={a.foot}>Signing up to learn yourself? <Link href="/signup">Create a learner account</Link></p>
    </>
  );
}
