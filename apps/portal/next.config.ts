import path from 'node:path';
import type { NextConfig } from 'next';
import { copyAssets } from '@stemgrid/simulator/copy-assets';

// The simulator's part pictures, copied into public/assets on every next dev / next build (gitignored).
copyAssets(path.join(process.cwd(), 'public'));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // the simulator engine is a workspace package shipped as source (packages/simulator)
  transpilePackages: ['@stemgrid/simulator', '@stemgrid/course'],
  // local testing uses learn.localhost / admin.localhost (separate cookies per host, like production)
  allowedDevOrigins: ['learn.localhost', 'admin.localhost'],
  experimental: { serverActions: { bodySizeLimit: '2mb' } },
};

export default nextConfig;
