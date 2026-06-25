import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  output: 'export',
  // Next.js image optimization doesn't work in static export
  images: {
    unoptimized: true,
  },
  // Set basePath for GitHub Pages unless it's a custom domain
  basePath: isProd ? '/celotron-website-temp' : '',
  assetPrefix: isProd ? '/celotron-website-temp' : '',
  allowedDevOrigins: ['172.30.203.117'],
  serverExternalPackages: ['lightningcss'],
};

export default nextConfig;
