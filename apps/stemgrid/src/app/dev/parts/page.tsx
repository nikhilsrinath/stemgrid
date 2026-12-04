import { notFound } from 'next/navigation';
import Gallery from './Gallery';

export const metadata = { title: 'Parts gallery · StemGrid (dev)' };

/* The electronics parts on turntables, and live circuits. Development only: a check on quality before
   the parts go into the onboarding. */
export default function PartsGallery() {
  if (process.env.NODE_ENV === 'production') notFound();
  return <Gallery />;
}
