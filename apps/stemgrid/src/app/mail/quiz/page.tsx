import type { Metadata } from 'next';
import Link from 'next/link';
import { HOME_HREF } from '@/lib/hosts';
import { quizById } from '@/mail/quiz';
import { AuthCard, MaxSays } from '@/ui/AuthCard';
import o from '@/onboard/onboard.module.css';
import s from '@/ui/signin.module.css';

export const metadata: Metadata = { title: 'Quiz · StemGrid', robots: { index: false } };

/* The answer to a quiz tapped in one of Max's emails (?q=<quiz>&a=<answer>), or the dinner-table answer for a
   parent (?q=<quiz>&p=1). */
export default async function MailQuiz({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const q = await searchParams, quiz = quizById(q.q);
  if (!quiz) return (
    <AuthCard close={HOME_HREF}><MaxSays mood="thinking" text="Hmm, I can’t find that quiz." /><Link href="/learn" className={`${o.btn} ${s.go}`}>Open StemGrid</Link></AuthCard>
  );
  if (q.p) return (
    <AuthCard close={HOME_HREF}>
      <MaxSays mood="happy" text={quiz.parent} />
      <h1 className={s.h1}>The answer</h1>
      <p className={s.sub}>{quiz.why}</p>
      <Link href="/learn" className={`${o.btn} ${s.go}`}>Open StemGrid</Link>
    </AuthCard>
  );
  const pick = Number(q.a), right = pick === quiz.right;
  return (
    <AuthCard close={HOME_HREF}>
      <MaxSays mood={right ? 'excited' : 'thinking'} oops={!right} text={right ? 'Correct! Big brain energy. ⚡' : 'Ooh, so close!'} />
      <h1 className={s.h1}>{right ? 'You got it' : `It’s “${quiz.answers[quiz.right]}”`}</h1>
      <p className={s.sub}><b>{quiz.q}</b> {quiz.why}</p>
      <Link href="/learn" className={`${o.btn} ${s.go}`}>{right ? 'Keep the streak going' : 'Learn it properly · 3 min'}</Link>
    </AuthCard>
  );
}
