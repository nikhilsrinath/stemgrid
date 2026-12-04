import type { Metadata } from 'next';
import { providerButtons } from '@/lib/origin';
import { safeNext } from '@/lib/safe-next';
import { LoginForm } from '../learner';

export const metadata: Metadata = { title: 'Log in · StemGrid' };

export default async function LoginPage({ searchParams }: PageProps<'/login'>) {
  const q = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  return <LoginForm next={safeNext(one(q.next))} error={one(q.error)?.slice(0, 200)} providers={await providerButtons()} />;
}
