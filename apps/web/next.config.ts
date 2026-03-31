import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Transpile workspace packages so Next.js can process their TypeScript source
  transpilePackages: ['@battlelearn/domain', '@battlelearn/ui'],
};

export default nextConfig;
