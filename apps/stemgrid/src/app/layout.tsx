import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import ViewportGuard from './ViewportGuard';
import SystemBars from './SystemBars';

const GA_ID = 'G-743ZZRQL2G';

/* What Google and link previews (WhatsApp, LinkedIn, X) show for the site. Pages with their own title keep it. */
const TITLE = 'StemGrid | Learn Electronics the Fun and Easy Way';
const DESCRIPTION = 'Learn electronics with short, animated lessons and Max the robot. Light up LEDs, build real circuits and keep your streak going. No kit or experience needed. Free to start.';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_HOME_URL || 'https://stemgrid.in'),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: 'StemGrid',
  openGraph: { type: 'website', siteName: 'StemGrid', title: TITLE, description: DESCRIPTION, url: '/', locale: 'en_IN' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  appleWebApp: { title: 'StemGrid', capable: true, statusBarStyle: 'default' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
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
