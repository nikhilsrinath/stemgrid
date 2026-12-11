'use client';

/* The account settings on the profile page, each folded into its own row (Edit profile, Password, Delete account)
   that opens in place. The inputs are the shared ones (ProfileFields, ui.module.css); profile.module.css gives them
   the learner app's look in night and day by setting ui.module.css's colour variables. "Edit profile" opens itself
   when the page is reached at #settings (the player card's Edit profile button). */

import { useActionState, useEffect, useRef, useState, type ReactNode } from 'react';
import { useFormStatus } from 'react-dom';
import type { Profile, Role } from '@/lib/types';
import ui from '@/ui/ui.module.css';
import { ErrorLine } from '../../(auth)/forms';
import { changePassword, deleteAccount, updateProfile, type ProfileState } from '../actions';
import { AvatarPicker, BioField, RolePicker, UsernameField } from '../ProfileFields';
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

export default function ProfileForms({ profile, usesPassword }: { profile: Profile; usesPassword: boolean }) {
  const [name, setName] = useState(profile.display_name);
  const [username, setUsername] = useState(profile.username ?? '');
  const [role, setRole] = useState<Role | null>(profile.role);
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
  useEffect(() => {
    const go = () => { if (location.hash === '#settings') setEditOpen(true); };
    go(); addEventListener('hashchange', go);
    return () => removeEventListener('hashchange', go);
  }, []);

  return (
    <div className={`${ui.root} ${s.forms}`}>
      <Fold key={editOpen ? 'open' : 'shut'} open={editOpen} title="Edit profile" note="Your name, picture, username, role and bio"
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
          <div className={ui.field}>
            <span className={ui.label}>Role</span>
            <RolePicker value={role} onChange={setRole} />
            <input type="hidden" name="role" value={role ?? ''} />
          </div>
          <BioField value={bio} onChange={setBio} />
          <div className={s.saveRow}>
            {saved && <span className={s.saved} role="status">Saved!</span>}
            <Save />
          </div>
        </form>
      </Fold>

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
