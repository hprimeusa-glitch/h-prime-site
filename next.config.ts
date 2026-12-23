import type { NextConfig } from "next";
import { HUB_REDIRECTS } from "./lib/data/hubRedirects";
import { appliances, movedHubRedirects } from "./lib/data/appliances";

const nextConfig: NextConfig = {
  // SEO: render <title>, description, canonical and robots in <head> for every user agent.
  // The A/B hero variant (26.11) makes routes dynamic; Next then streams metadata into <body>
  // for UAs outside htmlLimitedBots (Googlebot included), and Google ignores a body canonical.
  htmlLimitedBots: /.*/,

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Headers for security and performance
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
        ],
      },
      {
        // Preview deployments must never be indexed: the canonical points at the
        // production domain, but the alias is still crawlable on its own.
        source: '/:path*',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ];
  },

  // Redirects from old H-Prime WordPress site
  async redirects() {
    return [
      // Old nearby-city links appended a second suffix to the service URL.
      ...appliances.map(({ slug }) => ({
        source: `/cities/:city/brands/:brand/services/${slug}-repair-repair`,
        destination: `/cities/:city/brands/:brand/services/${slug}-repair`,
        statusCode: 301 as const,
      })),
      // Old service pages → New service pages
      {
        source: '/services/refrigerator-repair-service',
        destination: '/services/refrigerator-repair',
        permanent: true,
      },
      {
        source: '/services/washer-repair-service',
        destination: '/services/washer-repair',
        permanent: true,
      },
      {
        source: '/services/dryer-repair-service',
        destination: '/services/dryer-repair',
        permanent: true,
      },
      {
        source: '/services/dishwasher-repair-service',
        destination: '/services/dishwasher-repair-denver',
        permanent: true,
      },
      {
        source: '/services/oven-repair-service',
        destination: '/services/oven-repair',
        permanent: true,
      },
      {
        source: '/services/freezer-repair-service',
        destination: '/services/freezer-repair',
        permanent: true,
      },
      // Contact page
      {
        source: '/contacts',
        destination: '/#contact',
        permanent: true,
      },
      // Denver city x service combos without AI impressions → their service hub
      // (lib/data/hubRedirects.ts, 2026-11-28)
      ...HUB_REDIRECTS.map((r) => ({
        source: r.source,
        destination: r.destination,
        permanent: true,
      })),
      // Hubs moved to a new URL key (hubPathOverrides in lib/data/appliances.ts, 2026-12-07):
      // /services/garbage-disposal-repair → /services/garbage-disposal-repair-denver.
      // Redirects run before middleware.ts, so ad clicks (query string kept) land on the new
      // path and get the same geo rewrite there.
      ...movedHubRedirects.map((r) => ({
        source: r.source,
        destination: r.destination,
        permanent: true,
      })),
    ];
  },

  // Experimental features
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};

export default nextConfig;
