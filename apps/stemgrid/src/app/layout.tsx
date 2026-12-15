import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import ViewportGuard from './ViewportGuard';
import SystemBars from './SystemBars';
import { SITE_URL } from '@/lib/hosts';
import { SITE_DESCRIPTION, SITE_TITLE } from '@/lib/seo';

const GA_ID = 'G-743ZZRQL2G';

/* What Google and link previews (WhatsApp, LinkedIn, X) show for the site. A page's own title goes through the
   template ("Privacy Policy" shows as "Privacy Policy | StemGrid"); the home page uses the default. The Open Graph
   and X defaults carry no address: a page that is shared sets its own `url` (and canonical), so no page claims to
   be the home page. The share picture (opengraph-image.jpg, twitter-image.jpg) applies to every page. */
const TITLE = SITE_TITLE;
const DESCRIPTION = SITE_DESCRIPTION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: '%s | StemGrid' },
  description: DESCRIPTION,
  applicationName: 'StemGrid',
  openGraph: { type: 'website', siteName: 'StemGrid', title: TITLE, description: DESCRIPTION, locale: 'en_IN' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  appleWebApp: { title: 'StemGrid', capable: true, statusBarStyle: 'default' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: /learn's VIEW_GATE (src/learn/Learn.tsx) may set data-sg-view here before React loads; it covers this tag's own attributes only
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        {/* Loaded by name (not next/font) because the simulator also draws "Poppins" onto canvas textures. The landing page uses Plus Jakarta Sans; Big Shoulders Display + Lexend are still used by the account pages. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,500..800&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,600;1,700&family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,700&family=Big+Shoulders+Display:wght@700;800;900&family=Lexend:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        {/* Google Analytics (GA4), Google's standard tag, in the HTML so Google's tag checker finds it. It only reports on
            the live site (stemgrid.in and its subdomains), never from localhost or Vercel previews. */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());if(/(^|\\.)stemgrid\\.in$/.test(location.hostname))gtag('config','${GA_ID}');` }} />
      </head>
      <body style={{ margin: 0 }}><ViewportGuard /><SystemBars />{children}
      </body>
    </html>
  );
}
