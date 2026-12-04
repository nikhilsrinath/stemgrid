import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // the simulator engine is a workspace package shipped as source (packages/simulator)
  transpilePackages: ['@stemgrid/simulator'],
};

export default nextConfig;
