'use client';

import Link from 'next/link';
import { useFormStatus } from 'react-dom';
import { AuthCard, MaxSays } from '@/ui/AuthCard';
import o from '@/onboard/onboard.module.css';
import s from '@/ui/signin.module.css';
import { approve } from './actions';

type View =
  | { state: 'done' } | { state: 'bad' } | { state: 'old' }
  | { state: 'ready'; t: string; child: string; ageText: string; parent: string; tick: boolean; oops: boolean; hour: number | null };

function Go() {
  const { pending } = useFormStatus();
  return <button type="submit" className={`${o.btn} ${s.go}`} disabled={pending}>{pending && <span className={s.spinner} aria-hidden="true" />}I approve</button>;
}

export default function Approve({ view, home }: { view: View; home: string }) {
  if (view.state === 'done') return (
    <AuthCard close={home}>
      <MaxSays mood="excited" text="Thank you! I’ll take good care of them." />
      <h1 className={s.h1}>Account approved</h1>
      <p className={s.sub}>You can close this page. To withdraw your consent or have the account deleted, write to info@stemgrid.in.</p>
    </AuthCard>
  );
  if (view.state !== 'ready') return (
    <AuthCard close={home}>
      <MaxSays mood="thinking" oops text={view.state === 'old' ? 'This link is too old now.' : 'This link doesn’t work any more.'} />
      <h1 className={s.h1}>{view.state === 'old' ? 'Link expired' : 'Link not valid'}</h1>
      <p className={s.sub}>It may have been used already, or your child changed the parent email on their account. Ask your child to send a new one from their profile, or write to info@stemgrid.in.</p>
    </AuthCard>
  );
  return (
    <AuthCard close={home}>
      <MaxSays oops={view.tick || view.oops} mood="happy"
        text={view.oops ? 'Something went wrong. Try again in a moment.' : view.tick ? 'Tick the box first, please.' : `Hi ${view.parent}! I’m Max, ${view.child}’s electronics coach.`} />
      <h1 className={s.h1}>Approve {view.child}’s account</h1>
      <p className={s.sub}>
        <b>{view.child}</b>{view.ageText} signed up to StemGrid to learn electronics with short lessons and a 3D simulator.
        As they are under 18, we need your OK. We keep their name, age, class or school, city and learning progress,
        use it only inside StemGrid and never give it to advertisers or other companies. We never show them targeted ads.
      </p>
      {view.hour != null && <p className={s.note}>Your updates will come at {view.hour > 12 ? `${view.hour - 12} PM` : view.hour === 12 ? '12 PM' : `${view.hour} AM`}: a short report every Sunday and the big wins.</p>}
      <form action={approve} className={s.form}>
        <input type="hidden" name="t" value={view.t} />
        {view.hour != null && <input type="hidden" name="h" value={view.hour} />}
        <label className={s.note} style={{ display: 'flex', gap: 10, textAlign: 'left', alignItems: 'flex-start' }}>
          <input type="checkbox" name="agree" required style={{ marginTop: 4 }} />
          <span>I am {view.child}’s parent or legal guardian, and I agree to them using StemGrid as described in the <Link href={`${home === '/' ? '' : home}/privacy`}>privacy policy</Link>.</span>
        </label>
        <Go />
      </form>
      <p className={s.foot}>Don’t know about this? Ignore it, or write to info@stemgrid.in.</p>
    </AuthCard>
  );
}
