import type { Metadata } from 'next';
import LessonPreview from '@/learn/Preview';

export const metadata: Metadata = { title: 'Lesson preview · StemGrid', robots: { index: false, follow: false } };

/* The console's lesson preview: the lesson editor (apps/portal, Course) opens this page and sends it the lesson as it
   is on screen, saved or not; it plays in the real lesson player and nothing is saved. Only the console's own site
   can send it a lesson. */
export default function PreviewPage() {
  const origins = [process.env.NEXT_PUBLIC_CONSOLE_URL || 'https://admin.stemgrid.in'];
  if (process.env.NODE_ENV !== 'production') origins.push('http://admin.localhost:3002', 'http://localhost:3002');
  return <LessonPreview origins={origins.map(o => o.replace(/\/$/, ''))} />;
}
