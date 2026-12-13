import type { Metadata } from 'next';
import { HOME_HREF } from '@/lib/hosts';
import { findLink } from './link';
import Approve from './Approve';

/** the time of day the parent tapped in the email for their updates (8, 13, 18 or 20), or null */
const hourOf = (h?: string) => (h && /^(8|13|18|20)$/.test(h) ? Number(h) : null);

export const metadata: Metadata = { title: 'Approve an account · StemGrid', robots: { index: false } };

/* Where a parent's approval email lands (src/lib/parent-consent.ts): who is asking, what we keep, and one tick and
   button. Open to anyone with the link; nobody needs to sign in. */
export default async function ApprovePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const one = (k: string) => { const v = q[k]; return Array.isArray(v) ? v[0] : v; };
  if (one('done')) return <Approve view={{ state: 'done' }} home={HOME_HREF} />;
  const t = one('t') ?? '';
  const link = await findLink(t);
  if (link.state !== 'ready') return <Approve view={{ state: link.state }} home={HOME_HREF} />;
  const ageText = link.age == null ? '' : link.age <= 7 ? ' (under 8)' : ` (${link.age})`;
  return <Approve home={HOME_HREF} view={{ state: 'ready', t, child: link.child, ageText, parent: link.parent, tick: !!one('tick'), oops: !!one('oops'), hour: hourOf(one('h')) }} />;
}
