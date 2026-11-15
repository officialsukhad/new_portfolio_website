import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Safe in dev and production. On Vercel also set www as Primary Domain.
  async redirects() {
    return [{
      source: '/:path*',
      has: [{ type: 'host' as const, value: 'sukhad.online' }],
      destination: 'https://www.sukhad.online/:path*',
      permanent: true, // HTTP 308; preserves paths and query strings.
    }];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
