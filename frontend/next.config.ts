import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Pin the project root to frontend/. Otherwise Turbopack picks the top-most
  // lockfile it finds (e.g. a stray one at the repo root), which breaks
  // next/font/google resolution during `next build`.
  turbopack: {
    root: path.join(__dirname),
  },
  // The adviser list page was retired; 301 it so Google drops it (and its
  // sitelink) and passes its link value to the homepage. /team/<slug>
  // profiles are unaffected.
  async redirects() {
    return [
      { source: '/team', destination: '/', permanent: true },
      // Valuation tool moved to a shorter, keyword-led URL.
      { source: '/exit/valuation', destination: '/business-valuation', permanent: true },
      { source: '/exit/readiness', destination: '/exit/sale-readiness', permanent: true },
      { source: '/exit/benchmarks', destination: '/exit/industry-benchmarks', permanent: true },
      // Resources are split into tabs; the old index pages point at the matching tab.
      // Query strings (e.g. ?page=2) carry over automatically.
      { source: '/resources', destination: '/resources/blogs', permanent: true },
      // Duplicate 'how long to sell' article merged into the guide (SEO step 5.1).
      {
        source: '/resources/how-long-to-sell-a-business-timeline',
        destination: '/guides/how-long-does-it-take-to-sell-a-business',
        permanent: true,
      },
      // Retired URLs that still collect impressions in Search Console (404 → 301).
      { source: '/agents', destination: '/buying-a-business', permanent: true },
      // Old buy page duplicated /buying-a-business (same sections, same keyword); merged.
      { source: '/buy-a-business', destination: '/buying-a-business', permanent: true },
      { source: '/resources/buy-business-australia-guide', destination: '/resources/buy-a-business-australia-guide', permanent: true },
      { source: '/resources/guide-to-selling-business', destination: '/resources/guide-to-selling-your-business', permanent: true },
      // Public listings index is hidden. Temporary so browsers don't cache it if the page
      // returns. Exact match only: /listings/<slug> and its NDA page still work by direct link.
      { source: '/listings', destination: '/buying-a-business', permanent: false },
      { source: '/listings/691b8665b8c1a2a82a23fe4c', destination: '/buying-a-business', permanent: false },
    ];
  },
  images: {
    qualities: [75, 85],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.blackmontadvisory.com',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
