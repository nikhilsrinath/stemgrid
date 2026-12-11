import type { Metadata } from 'next';
import LegalDoc from '@/landing/LegalDoc';

/* The terms of use, public at stemgrid.in/terms (the proxy keeps this path on the home host, next to /privacy).
   The words live in content/legal/terms.md: edit that file, not this one. */
export const metadata: Metadata = {
  title: 'Terms of Use | StemGrid',
  description: 'The rules for using StemGrid, the online app that teaches electronics.',
};

export default function TermsPage() {
  return <LegalDoc file="terms.md" />;
}
