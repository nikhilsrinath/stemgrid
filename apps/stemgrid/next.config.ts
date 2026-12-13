import path from 'node:path';
import type { NextConfig } from 'next';
import { copyAssets } from '@stemgrid/simulator/copy-assets';

// The simulator's part pictures, copied into public/assets on every next dev / next build (gitignored).
copyAssets(path.join(process.cwd(), 'public'));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // the dev "N" badge sits bottom right, so it never covers the side nav's account row (bottom left)
  devIndicators: { position: 'bottom-right' },
  // the simulator engine is a workspace package shipped as source (packages/simulator)
  transpilePackages: ['@stemgrid/simulator', '@stemgrid/circuit', '@stemgrid/parts', '@stemgrid/characters', '@stemgrid/course'],
  // The guides are plain HTML pages in public/guides (written for search and AI crawlers: every word is in
  // the first response). Clean addresses: /guides is index.html, /guides/<slug> is <slug>.html.
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/guides', destination: '/guides/index.html' },
        { source: '/guides/:slug([a-z0-9-]+)', destination: '/guides/:slug.html' },
      ],
    };
  },
  async redirects() {
    return [
      { source: '/guides/index.html', destination: '/guides', permanent: true },
      { source: '/guides/:slug([a-z0-9-]+).html', destination: '/guides/:slug', permanent: true },
    ];
  },
  async headers() {
    return [
      { source: '/guides/assets/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
    ];
  },
};

export default nextConfig;
