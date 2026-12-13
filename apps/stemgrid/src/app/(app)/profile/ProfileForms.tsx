'use client';

/* The account settings on the profile page, each folded into its own row (Edit profile, Password, Delete account)
   that opens in place. The inputs are the shared ones (ProfileFields, ui.module.css); profile.module.css gives them
   the learner app's look in night and day by setting ui.module.css's colour variables. "Edit profile" opens itself
   when the page is reached at #settings (the player card's Edit profile button). */

import { useActionState, useEffect, useRef, useState, type ReactNode } from 'react';
import { useFormStatus } from 'react-dom';
import { AGES, CITY_MAX, GRADES, SCHOOL_MAX, occupation, occupationsFor } from '@/lib/profile-details';
import type { Profile } from '@/lib/types';
import ui from '@/ui/ui.module.css';
import { ErrorLine } from '../../(auth)/forms';
import { changePassword, deleteAccount, resendParentEmail, saveParentDetails, updateProfile, type ProfileState } from '../actions';
import { needsParent, type ParentRow } from '@/lib/parent';
import { AvatarPicker, BioField, UsernameField } from '../ProfileFields';
import s from './profile.module.css';

function Save({ label = 'Save changes', danger }: { label?: string; danger?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={`${s.save} ${danger ? s.saveDanger : ''}`} disabled={pending}>
      {pending && <span className={ui.spinner} aria-hidden="true" />}{label}
    </button>
  );
}

/* "Saved" fades out a few seconds after each successful save. */
function useSavedFlash(state: ProfileState) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!state?.saved) return;
    setShow(true);
    const t = setTimeout(() => setShow(false), 2500);
    return () => clearTimeout(t);
  }, [state]);
  return show;
}

function Fold({ icon, title, note, danger, open, children }: { icon: ReactNode; title: string; note: string; danger?: boolean; open?: boolean; children: ReactNode }) {
  return (
    <details className={`${s.fold} ${danger ? s.foldDanger : ''}`} open={open}>
      <summary>
        <span className={s.foldIcon} aria-hidden="true">{icon}</span>
        <span className={s.foldText}><b>{title}</b><small>{note}</small></span>
        <i className={s.chev} aria-hidden="true" />
      </summary>
      <div className={s.foldBody}>{children}</div>
    </details>
  );
}

const icon = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export default function ProfileForms({ profile, parent, usesPassword }: { profile: Profile; parent: ParentRow | null; usesPassword: boolean }) {
  const [name, setName] = useState(profile.display_name);
  const [username, setUsername] = useState(profile.username ?? '');
  const [age, setAge] = useState(profile.age ? String(profile.age) : '');
  const minor = needsParent(profile.age);   // under 18: the age can't go to 18+ here (profiles_age_guard)
  const [job, setJob] = useState(profile.occupation ?? '');
  const [grade, setGrade] = useState(profile.grade ?? '');
  const [school, setSchool] = useState(profile.school ?? '');
  const [city, setCity] = useState(profile.city ?? '');
  const jobs = occupationsFor(age ? Number(age) : 18), where = occupation(job);
  const org = where && 'org' in where ? where.org : null;
  // a new answer to "What do you do?": where they were before no longer applies
  const pickJob = (v: string) => { setJob(v); setSchool(''); };
  const [avatar, setAvatar] = useState<string | null>(profile.avatar_url);
  const [bio, setBio] = useState(profile.bio);
  const [state, action] = useActionState<ProfileState, FormData>(updateProfile, undefined);
  const saved = useSavedFlash(state);

  const [pw, pwAction] = useActionState<ProfileState, FormData>(changePassword, undefined);
  const pwSaved = useSavedFlash(pw);
  const pwForm = useRef<HTMLFormElement>(null);
  useEffect(() => { if (pw?.saved) pwForm.current?.reset(); }, [pw]);

  const [del, delAction] = useActionState<ProfileState, FormData>(deleteAccount, undefined);
  const [confirmText, setConfirmText] = useState('');

  // the card's Edit profile button links to #settings: open the first fold and bring it into view
  const [editOpen, setEditOpen] = useState(false);
  const [parentOpen, setParentOpen] = useState(false);
  useEffect(() => {
    const go = () => { if (location.hash === '#settings') setEditOpen(true); if (location.hash === '#parent') { setParentOpen(true); document.getElementById('parent')?.scrollIntoView({ block: 'center' }); } };
    go(); addEventListener('hashchange', go);
    return () => removeEventListener('hashchange', go);
  }, []);

  return (
    <div className={`${ui.root} ${s.forms}`}>
      <Fold key={editOpen ? 'open' : 'shut'} open={editOpen} title="Edit profile" note="Your name, picture, what you do and bio"
        icon={<svg viewBox="0 0 24 24" {...icon}><circle cx="12" cy="8" r="4" /><path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" /></svg>}>
        <form action={action} className={s.form}>
          <ErrorLine msg={state?.field === 'username' ? null : state?.error} />
          <AvatarPicker uid={profile.id} name={name} url={avatar} onChange={setAvatar} />
          <input type="hidden" name="avatar_url" value={avatar ?? ''} />
          <div className={ui.two}>
            <label className={ui.field}>
              <span className={ui.label}>Your name</span>
              <input className={ui.input} name="display_name" value={name} onChange={e => setName(e.target.value)} maxLength={50} required autoComplete="name" />
            </label>
            <UsernameField value={username} onChange={setUsername} initial={profile.username} error={state?.field === 'username' ? state.error : undefined} />
          </div>
          <div className={ui.two}>
            <label className={ui.field}>
              <span className={ui.label}>Age</span>
              <select className={ui.input} name="age" value={age}
                onChange={e => { setAge(e.target.value); if (job && !occupationsFor(Number(e.target.value)).some(o => o.value === job)) pickJob(''); }}>
                <option value="" disabled>Pick your age</option>
                {AGES.filter(a => !minor || a.value < 18).map(a => <option key={a.value} value={a.value}>{a.label}</option>)}
              </select>
              {minor && <span className={ui.hint}>Your parent or guardian looks after your account until you’re 18. Wrong age? Ask them to write to info@stemgrid.in.</span>}
            </label>
            <label className={ui.field}>
              <span className={ui.label}>What do you do?</span>
              <select className={ui.input} name="occupation" value={job} onChange={e => pickJob(e.target.value)}>
                <option value="" disabled>Pick one</option>
                {jobs.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
          </div>
          {job === 'school' && (
            <label className={ui.field}>
              <span className={ui.label}>Class</span>
              <select className={ui.input} name="grade" value={GRADES.some(g => g.value === grade) ? grade : ''} onChange={e => setGrade(e.target.value)} required>
                <option value="" disabled>Pick your class</option>
                {GRADES.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
              </select>
            </label>
          )}
          <div className={ui.two}>
            {org && (
              <label className={ui.field}>
                <span className={ui.label}>{org.label}</span>
                <input className={ui.input} name="school" value={school} onChange={e => setSchool(e.target.value)} maxLength={SCHOOL_MAX} autoComplete="off" placeholder={org.hint} />
              </label>
            )}
            <label className={ui.field}>
              <span className={ui.label}>City</span>
              <input className={ui.input} name="city" value={city} onChange={e => setCity(e.target.value)} maxLength={CITY_MAX} autoComplete="address-level2" placeholder="e.g. Chennai" />
            </label>
          </div>
          <input type="hidden" name="role" value={profile.role ?? ''} />
          <BioField value={bio} onChange={setBio} />
          <div className={s.saveRow}>
            {saved && <span className={s.saved} role="status">Saved!</span>}
            <Save />
          </div>
        </form>
      </Fold>

      {needsParent(profile.age) && (
        <div id="parent">
          <ParentFold key={parentOpen ? 'open' : 'shut'} open={parentOpen} parent={parent} />
        </div>
      )}

      {usesPassword && (
        <Fold title="Password" note="Change the password you log in with"
          icon={<svg viewBox="0 0 24 24" {...icon}><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" /></svg>}>
          <form action={pwAction} ref={pwForm} className={s.form}>
            <ErrorLine msg={pw?.error} />
            <div className={ui.two}>
              <label className={ui.field}>
                <span className={ui.label}>New password</span>
                <input className={ui.input} name="password" type="password" autoComplete="new-password" minLength={8} required />
              </label>
              <label className={ui.field}>
                <span className={ui.label}>Type it again</span>
                <input className={ui.input} name="again" type="password" autoComplete="new-password" minLength={8} required />
              </label>
            </div>
            <p className={s.note}>At least 8 characters.</p>
            <div className={s.saveRow}>
              {pwSaved && <span className={s.saved} role="status">Password changed!</span>}
              <Save label="Change password" />
            </div>
          </form>
        </Fold>
      )}

      <Fold danger title="Delete account" note="Remove your profile and progress for good"
        icon={<svg viewBox="0 0 24 24" {...icon}><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13" /></svg>}>
        <form action={delAction} className={s.form}>
          <ErrorLine msg={del?.error} />
          <p className={s.note}>This deletes your profile, your progress and every project. It can&apos;t be undone.</p>
          <label className={ui.field}>
            <span className={ui.label}><span>Type <b>{profile.username}</b> to confirm</span></span>
            <input className={ui.input} name="confirm" value={confirmText} onChange={e => setConfirmText(e.target.value)} autoComplete="off" spellCheck={false} />
          </label>
          <div className={s.saveRow}>
            {confirmText.toLowerCase() === (profile.username ?? '').toLowerCase() && confirmText
              ? <Save label="Delete my account" danger />
              : <button type="button" className={`${s.save} ${s.saveDanger}`} disabled>Delete my account</button>}
          </div>
        </form>
      </Fold>
    </div>
  );
}

/** Learners under 18: their parent's or guardian's details, whether they have approved, and Send again. */
function ParentFold({ parent, open }: { parent: ParentRow | null; open: boolean }) {
  const [state, action] = useActionState<ProfileState, FormData>(saveParentDetails, undefined);
  const [again, againAction] = useActionState<ProfileState, FormData>(resendParentEmail, undefined);
  const saved = useSavedFlash(state), sent = useSavedFlash(again);
  const note = parent?.approved_at ? `Approved on ${new Date(parent.approved_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`
    : parent?.sent_at ? `Waiting for ${parent.parent_name} to approve` : parent ? 'Not emailed yet' : 'A parent or guardian needs to approve your account';
  return (
    <Fold open={open || !parent?.approved_at} title="Parent or guardian" note={note}
      icon={<svg viewBox="0 0 24 24" {...icon}><circle cx="9" cy="7.5" r="3" /><circle cx="17" cy="10" r="2.2" /><path d="M3.5 19c.8-3.2 3-5 5.5-5s4.7 1.8 5.5 5M14.5 19c.4-2.2 1.4-3.6 2.5-3.6s2.4 1.4 2.8 3.6" /></svg>}>
      <form action={action} className={s.form}>
        <ErrorLine msg={state?.error ?? again?.error} />
        <p className={s.note}>
          {parent?.approved_at ? 'Thank you! Your account is approved. Changing their email asks them to approve again.'
            : parent?.sent_at ? <>We emailed <b>{parent.parent_email}</b> a link to approve your account. Ask them to look in their inbox (and spam).</>
            : 'You’re under 18, so a parent or guardian needs to approve your account. We’ll email them a link.'}
        </p>
        <div className={ui.two}>
          <label className={ui.field}>
            <span className={ui.label}>Their name</span>
            <input className={ui.input} name="parent_name" defaultValue={parent?.parent_name ?? ''} maxLength={80} required autoComplete="off" />
          </label>
          <label className={ui.field}>
            <span className={ui.label}>Their mobile number</span>
            <input className={ui.input} name="parent_phone" type="tel" defaultValue={parent?.parent_phone ?? ''} maxLength={20} required autoComplete="off" placeholder="+91 98765 43210" />
          </label>
        </div>
        <label className={ui.field}>
          <span className={ui.label}>Their email</span>
          <input className={ui.input} name="parent_email" type="email" defaultValue={parent?.parent_email ?? ''} maxLength={160} required autoComplete="off" />
        </label>
        <div className={s.saveRow}>
          {(saved || sent) && <span className={s.saved} role="status">{sent ? 'Sent!' : 'Saved!'}</span>}
          {parent && !parent.approved_at && <button type="submit" formAction={againAction} formNoValidate className={`${s.save} ${s.saveGhost}`}>Send again</button>}
          <Save label={parent ? 'Save' : 'Ask them'} />
        </div>
      </form>
    </Fold>
  );
}
