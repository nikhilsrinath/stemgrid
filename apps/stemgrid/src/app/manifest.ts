import type { MetadataRoute } from 'next';

/* The installable app (PWA). Its icons are Max, made by packages/mascot (node build-logo.mjs && ./make-logos.sh):
   the "any" ones show his whole head; the maskable ones keep it inside the 80% safe zone, so Android's circle or squircle never cuts his ears. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'StemGrid',
    short_name: 'StemGrid',
    description: 'Learn electronics with Max, a little every day.',
    start_url: '/learn',
    scope: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff', // only until the page loads: SystemBars then paints the bars in each screen's own colour
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
