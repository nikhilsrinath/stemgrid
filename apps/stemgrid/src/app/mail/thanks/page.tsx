import type { Metadata } from 'next';
import Link from 'next/link';
import { HOME_HREF } from '@/lib/hosts';
import { AuthCard, MaxSays } from '@/ui/AuthCard';
import o from '@/onboard/onboard.module.css';
import s from '@/ui/signin.module.css';

export const metadata: Metadata = { title: 'Thanks · StemGrid', robots: { index: false } };

/* After "why'd you stop?" in Max's last email. */
export default function MailThanks() {
  return (
    <AuthCard close={HOME_HREF}>
      <MaxSays mood="love" text="Thanks for telling me. Seriously." />
      <h1 className={s.h1}>Got it</h1>
      <p className={s.sub}>We read every answer and use them to make StemGrid better. Your progress stays saved, whenever you want it.</p>
      <Link href="/learn" className={`${o.btn} ${s.go}`}>Back to my bench</Link>
    </AuthCard>
  );
}
