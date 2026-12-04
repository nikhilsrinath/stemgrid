import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // the simulator engine is a workspace package shipped as source (packages/simulator)
  transpilePackages: ['@stemgrid/simulator'],
  // local testing uses learn.localhost / admin.localhost (separate cookies per host, like production)
  allowedDevOrigins: ['learn.localhost', 'admin.localhost'],
  experimental: { serverActions: { bodySizeLimit: '2mb' } },
};

export default nextConfig;
