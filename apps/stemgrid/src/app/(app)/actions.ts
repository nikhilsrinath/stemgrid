'use server';

import { revalidatePath } from 'next/cache';
import { after } from 'next/server';
import { redirect, RedirectType } from 'next/navigation';
import { supabaseServer } from '@/lib/supabase/server';
import { safeNext } from '@/lib/safe-next';
import { AGE_MAX, AGE_MIN, CITY_MAX, GRADES, SCHOOL_MAX, occupationsFor, roleFor } from '@/lib/profile-details';
import type { Role } from '@/lib/types';
import { needsParent, parentProblem, readParentForm } from '@/lib/parent';
import { emailParent, MAILS_PER_DAY, RESEND_AFTER_S, saveParent } from '@/lib/parent-consent';
import { sendDue } from '@/mail/send';

/* Redirects that end a flow replace its page in the browser history (a Server Action's redirect pushes by default),
   so Back goes to the page before it rather than to a form that only bounces you on again. */

export type ProfileState = { error?: string; field?: string; saved?: boolean } | undefined;

const ROLES: Role[] = ['student', 'teacher', 'maker'];
const USERNAME = /^[a-z0-9_]{3,20}$/;
const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

/** Shown when an under-18 tries to change their age to 18 or over (the database refuses it: profiles_age_guard). */
const AGE_LOCKED = 'Your parent or guardian looks after this account until you’re 18. If your age is wrong, ask them to write to info@stemgrid.in.';

function read(form: FormData): { error: string; field: string } | { values: Record<string, unknown> } {
  const display_name = str(form, 'display_name').slice(0, 50);
  const username = str(form, 'username').toLowerCase();
  const role = str(form, 'role') as Role;
  const bio = str(form, 'bio').slice(0, 280);
  const avatar = str(form, 'avatar_url');
  if (!display_name) return { error: 'Tell us what to call you.', field: 'display_name' };
  if (!USERNAME.test(username)) return { error: 'Usernames are 3 to 20 characters: lowercase letters, numbers and _.', field: 'username' };
  // "About you". Left alone for someone who finished onboarding before these were asked and hasn't filled them in.
  const age = Number(str(form, 'age')), what = str(form, 'occupation');
  let about: Record<string, unknown> = { role: ROLES.includes(role) ? role : 'maker', city: str(form, 'city').slice(0, CITY_MAX) };
  if (age || what) {
    if (!Number.isInteger(age) || age < AGE_MIN || age > AGE_MAX) return { error: 'Pick your age.', field: 'age' };
    const job = occupationsFor(age).find(o => o.value === what);
    if (!job) return { error: 'Pick what you do.', field: 'occupation' };
    const grade = job.value === 'school' ? str(form, 'grade') : null;
    if (grade !== null && !GRADES.some(g => g.value === grade)) return { error: 'Pick your class from the list.', field: 'grade' };
    const school = 'org' in job ? str(form, 'school').slice(0, SCHOOL_MAX) : '';
    about = { ...about, role: roleFor(job.value), age, occupation: job.value, grade, school };
  }
  const okAvatar = !avatar || avatar.startsWith(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/avatars/`) || avatar.startsWith('https://lh3.googleusercontent.com/');
  return { values: { display_name, username, ...about, bio, avatar_url: okAvatar && avatar ? avatar : null } };
}

async function write(values: Record<string, unknown>): Promise<ProfileState> {
  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { error } = await supabase.from('profiles').update(values).eq('id', user.id);
  if (error) {
    if (error.code === '23505') return { error: 'Someone already has that username. Try another.', field: 'username' };
    if (/age locked/.test(error.message)) return { error: AGE_LOCKED, field: 'age' };
    return { error: "Couldn't save your profile. Try again in a moment." };
  }
  return undefined;
}

/** What /onboarding sends: the name, age and what they do, the class (school students), where and the city if given.
    The role follows from what they do. */
function readOnboarding(form: FormData): { error: string; field: string } | { values: { display_name: string } & Record<string, unknown> } {
  const display_name = str(form, 'display_name').slice(0, 50);
  const age = Number(str(form, 'age'));
  if (!display_name) return { error: 'Tell me what to call you first.', field: 'display_name' };
  if (!Number.isInteger(age) || age < AGE_MIN || age > AGE_MAX) return { error: 'Tap how old you are.', field: 'age' };
  const job = occupationsFor(age).find(o => o.value === str(form, 'occupation'));
  if (!job) return { error: 'Pick what you do.', field: 'occupation' };
  const grade = job.value === 'school' ? str(form, 'grade') : null;
  if (grade !== null && !GRADES.some(g => g.value === grade)) return { error: 'Pick your class from the list.', field: 'grade' };
  const school = 'org' in job ? str(form, 'school').slice(0, SCHOOL_MAX) : '';
  return { values: { display_name, role: roleFor(job.value), age, occupation: job.value, grade, school, city: str(form, 'city').slice(0, CITY_MAX) } };
}

/** Usernames to try for someone who never picked one: their name itself, then with more and more digits on it. */
function usernames(name: string): string[] {
  const base = name.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '').slice(0, 14).replace(/_+$/, '');
  const ok = base.length >= 3, stem = ok ? base : 'maker';
  const digits = (n: number) => String(Math.floor(Math.random() * 10 ** n)).padStart(n, '0');
  return [...(ok ? [base] : []), ...[2, 3, 4, 5, 6].map(n => stem + digits(n))];
}

/* The onboarding doesn't ask for a username: one is made from the name (it can be changed on /profile). */
export async function completeOnboarding(_: ProfileState, form: FormData): Promise<ProfileState> {
  const r = readOnboarding(form);
  if ('error' in r) return r;
  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: me } = await supabase.from('profiles').select('username').eq('id', user.id).single<{ username: string | null }>();
  // under 18: the parent's details first, so the account is never finished without them
  if (needsParent(r.values.age as number)) {
    const d = readParentForm(form);
    const bad = parentProblem(d, user.email);
    if (bad) return bad;
    const saved = await saveParent(supabase, user.id, r.values.display_name, d);
    if (saved.error) return { error: saved.error, field: 'parent_name' };
    // a send that didn't go isn't a reason to stop: /learn and /profile ask them to send it again
  }
  const values = { ...r.values, onboarded: true };
  let error: { code: string; message: string } | null = null;
  for (const username of me?.username ? [null] : usernames(r.values.display_name)) {
    ({ error } = await supabase.from('profiles').update(username ? { ...values, username } : values).eq('id', user.id));
    if (error?.code !== '23505') break;   // 23505: that username is taken, so try the next one
  }
  if (error && /age locked/.test(error.message)) return { error: AGE_LOCKED, field: 'age' };
  if (error) {
    console.error('completeOnboarding:', error.code, error.message);
    return { error: "Couldn't save your profile. Try again in a moment." };
  }
  after(() => sendDue({ userId: user.id }));   // the welcome email, queued by the profile's trigger (adults)
  revalidatePath('/', 'layout');
  redirect(safeNext(str(form, 'next')), RedirectType.replace);
}

export async function updateProfile(_: ProfileState, form: FormData): Promise<ProfileState> {
  const r = read(form);
  if ('error' in r) return r;
  const res = await write(r.values);
  if (res?.error) return res;
  revalidatePath('/', 'layout');
  return { saved: true };
}

export async function changePassword(_: ProfileState, form: FormData): Promise<ProfileState> {
  const password = String(form.get('password') ?? ''), again = String(form.get('again') ?? '');
  if (password.length < 8) return { error: 'Pick a longer password: at least 8 characters.', field: 'password' };
  if (password !== again) return { error: "The two passwords don't match.", field: 'again' };
  const supabase = await supabaseServer();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    if (/different|same/i.test(error.message)) return { error: 'Your new password has to be different from your old one.' };
    if (/reauth|recent/i.test(error.message)) return { error: 'For safety, sign out and back in, then change your password.' };
    return { error: "Couldn't change your password. Try again in a moment." };
  }
  return { saved: true };
}

export async function deleteAccount(_: ProfileState, form: FormData): Promise<ProfileState> {
  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: profile } = await supabase.from('profiles').select('username').eq('id', user.id).single();
  if (str(form, 'confirm').toLowerCase() !== String(profile?.username ?? '').toLowerCase()) {
    return { error: 'Type your username exactly to confirm.', field: 'confirm' };
  }
  // files first (Storage API; SQL can't delete them), then the account itself
  for (const bucket of ['avatars', 'thumbnails']) {
    const { data: files } = await supabase.storage.from(bucket).list(user.id, { limit: 1000 });
    if (files?.length) await supabase.storage.from(bucket).remove(files.map(f => `${user.id}/${f.name}`));
  }
  const { error } = await supabase.rpc('delete_my_account');
  if (error) return { error: "Couldn't delete your account. Try again in a moment." };
  await supabase.auth.signOut();
  redirect('/?deleted=1', RedirectType.replace);
}

/** The parent's details from /profile (learners under 18): saved, and a link emailed if one hasn't gone to them. */
export async function saveParentDetails(_: ProfileState, form: FormData): Promise<ProfileState> {
  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const d = readParentForm(form);
  const bad = parentProblem(d, user.email);
  if (bad) return bad;
  const { data: me } = await supabase.from('profiles').select('display_name').eq('id', user.id).single<{ display_name: string }>();
  const r = await saveParent(supabase, user.id, me?.display_name ?? '', d);
  if (r.error) return { error: r.error };
  revalidatePath('/', 'layout');
  if (r.sent === 'sent' || r.sent === 'already') return { saved: true };
  return { error: r.sent === 'limit' ? `Saved. We’ve sent a lot of emails today, so we can’t email them again yet. Try Send again tomorrow.`
    : 'Saved, but we couldn’t email them just now. Try Send again in a minute.' };
}

/** Sends the parent a new link (at most once a minute). */
export async function resendParentEmail(_: ProfileState): Promise<ProfileState> {
  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: row } = await supabase.from('parent_consents').select('sent_at, approved_at').eq('user_id', user.id).maybeSingle<{ sent_at: string | null; approved_at: string | null }>();
  if (!row) return { error: 'Add your parent’s details first.' };
  if (row.approved_at) return { saved: true };
  const { data: me } = await supabase.from('profiles').select('display_name').eq('id', user.id).single<{ display_name: string }>();
  const sent = await emailParent(user.id, me?.display_name ?? '');
  revalidatePath('/', 'layout');
  if (sent === 'sent') return { saved: true };
  if (sent === 'limit') {
    const just = row.sent_at && Date.now() - new Date(row.sent_at).getTime() < RESEND_AFTER_S * 1000;
    return { error: just ? 'We just emailed them. Wait a minute before sending again.' : `That’s ${MAILS_PER_DAY} emails today already. Try again tomorrow.` };
  }
  return { error: 'We couldn’t email them just now. Try again in a minute.' };
}
