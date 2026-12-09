import { notFound } from 'next/navigation';
import Preview from './Preview';

export const metadata = { title: 'Level up preview · StemGrid (dev)' };

/* The level-up mystery box on its own. Development only. ?level=<n> picks the level (1 shows the Maker badge). */
export default async function LevelUpPreview({ searchParams }: PageProps<'/dev/levelup'>) {
  if (process.env.NODE_ENV === 'production') notFound();
  const { level } = await searchParams;
  return <Preview level={Math.max(1, Number(level) || 5)} />;
}
