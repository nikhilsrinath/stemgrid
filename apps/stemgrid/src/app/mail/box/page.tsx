import type { Metadata } from 'next';
import Box from './Box';

export const metadata: Metadata = { title: 'Your mystery box · StemGrid', robots: { index: false } };

/* Where "open my box" in the level-up email lands (?l=<level>). Only a show: the Sparks were paid with the level. */
export default async function MailBox({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { l } = await searchParams;
  return <Box level={Math.min(200, Math.max(2, Number(l) || 2))} />;
}
