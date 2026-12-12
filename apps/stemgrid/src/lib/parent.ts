/* Parental consent for learners under 18: the checks the browser and the server share. The sending and the
   approval are in parent-consent.ts (server only). */

export const ADULT = 18;
export const PARENT_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PARENT_PHONE = /^\+?[0-9 ()-]{7,20}$/;

export type ParentDetails = { parent_name: string; parent_email: string; parent_phone: string };
export type ParentRow = ParentDetails & { sent_at: string | null; approved_at: string | null };
/** What the learner sees: nothing (adult, or approved), a request to add a parent, or waiting for one. */
export type ParentStatus = null | { state: 'ask' } | { state: 'waiting'; email: string; sent: boolean };

export const needsParent = (age: number | null | undefined) => age != null && age < ADULT;

export function parentStatus(age: number | null | undefined, row: ParentRow | null): ParentStatus {
  if (!needsParent(age) || row?.approved_at) return null;
  return row ? { state: 'waiting', email: row.parent_email, sent: !!row.sent_at } : { state: 'ask' };
}

/** What's wrong with these details, if anything (field: parent_name, parent_email or parent_phone). */
export function parentProblem(d: ParentDetails, ownEmail?: string | null): { error: string; field: string } | null {
  if (d.parent_name.trim().length < 2) return { error: 'Add your parent’s or guardian’s name.', field: 'parent_name' };
  if (!PARENT_EMAIL.test(d.parent_email.trim())) return { error: 'That email address doesn’t look right.', field: 'parent_email' };
  if (ownEmail && d.parent_email.trim().toLowerCase() === ownEmail.toLowerCase())
    return { error: 'That’s your own email. Add your parent’s or guardian’s.', field: 'parent_email' };
  if (!PARENT_PHONE.test(d.parent_phone.trim())) return { error: 'Add their mobile number, with the country code.', field: 'parent_phone' };
  return null;
}

export function readParentForm(form: FormData): ParentDetails {
  const s = (k: string) => String(form.get(k) ?? '').trim();
  return { parent_name: s('parent_name').slice(0, 80), parent_email: s('parent_email').toLowerCase().slice(0, 160), parent_phone: s('parent_phone').slice(0, 20) };
}
