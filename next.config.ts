import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  compress: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Every image on the site is a local file in /public, so remote sources are switched off;
    // that also stops anyone using /_next/image to resize arbitrary outside URLs on our quota.
    // Optimized copies are kept on Vercel's CDN for 31 days instead of the 4-hour default,
    // and a shorter size list means fewer variants of each image to generate and cache.
    minimumCacheTTL: 2678400,
    formats: ['image/webp'],
    deviceSizes: [640, 828, 1080, 1200, 1920],
    imageSizes: [32, 64, 128, 256, 384],
  },
  async redirects() {
    // MNC tax filing was removed from the service catalogue; send old links and search results to the services page.
    return [{ source: '/services/mnc-tax-filing', destination: '/services', permanent: true }];
  },
  async headers() {
    // Private app areas: their layouts are client components and can't export metadata, so
    // without this they render the homepage's title with "index, follow". The header keeps
    // them out of search results (robots.txt lets crawlers fetch them so they can see it).
    const noIndex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }];
    return [
      { source: '/admin', headers: noIndex },
      { source: '/admin/:path*', headers: noIndex },
      { source: '/dashboard', headers: noIndex },
      { source: '/dashboard/:path*', headers: noIndex },
      { source: '/auth/:path*', headers: noIndex },
      {
        // Images, icons and fonts in /public: browsers keep them for 30 days, so repeat
        // visits don't hit the CDN again. (Rename a file if you need to replace it sooner.)
        source: '/:path*.(svg|jpg|jpeg|png|webp|avif|ico|woff|woff2)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=2592000, stale-while-revalidate=86400',
          },
        ],
      },
      {
        // Ensure upload and dynamic API endpoints are not cached by intermediate proxies
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate',
          },
        ],
      },
    ];
  },
};

export default nextConfig;

