import path from 'node:path';
import type { NextConfig } from 'next';
import { copyAssets } from '@stemgrid/simulator/copy-assets';

// The simulator's part pictures, copied into public/assets on every next dev / next build (gitignored).
copyAssets(path.join(process.cwd(), 'public'));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // the simulator engine is a workspace package shipped as source (packages/simulator)
  transpilePackages: ['@stemgrid/simulator', '@stemgrid/circuit', '@stemgrid/parts', '@stemgrid/characters', '@stemgrid/course'],
};

export default nextConfig;
