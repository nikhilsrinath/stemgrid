import type { Metadata } from 'next';
import { HOME_HREF } from '@/lib/hosts';
import { MaxHead } from '@/ui/MaxLogo';

/* Every unknown address, with a real 404 status (src/proxy.ts sends unknown and not-yet-live /guides lessons here too).
   Kept out of search. */
export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', padding: 24, background: '#FFF7EC', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", color: '#2B1405', textAlign: 'center' }}>
      <div style={{ maxWidth: 520 }}>
        <MaxHead />
        <h1 style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif", fontWeight: 800, fontSize: 44, lineHeight: 1.05, margin: '16px 0 10px' }}>
          Max can&apos;t find that page
        </h1>
        <p style={{ fontSize: 18, lineHeight: 1.6, margin: '0 0 24px', color: '#6E5F55' }}>
          The link may be old, or the lesson isn&apos;t out yet. Try the guides, or start learning with Max.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/guides" style={{ background: '#E4121B', color: '#fff', fontWeight: 800, padding: '12px 20px', borderRadius: 14, textDecoration: 'none', boxShadow: '0 4px 0 #B30912' }}>All guides</a>
          <a href={HOME_HREF} style={{ background: '#fff', color: '#2B1405', fontWeight: 800, padding: '12px 20px', borderRadius: 14, textDecoration: 'none', border: '2px solid #F1E2CF' }}>stemgrid.in</a>
        </div>
      </div>
    </main>
  );
}
