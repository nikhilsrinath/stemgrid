import type { Metadata } from 'next';
import LegalDoc from '@/landing/LegalDoc';

/* The privacy policy, public at stemgrid.in/privacy (Google's OAuth review checks it there, so the proxy keeps this path on
   the home host). The words live in content/legal/privacy.md: edit that file, not this one. */
export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How StemGrid collects, uses and protects your personal data.',
  alternates: { canonical: '/privacy' },
  openGraph: { type: 'website', siteName: 'StemGrid', title: 'Privacy Policy | StemGrid', description: 'How StemGrid collects, uses and protects your personal data.', url: '/privacy', locale: 'en_IN' },
};

export default function PrivacyPage() {
  return <LegalDoc file="privacy.md" />;
}
