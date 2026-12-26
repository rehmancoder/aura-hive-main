import type { NextConfig } from "next";

// Security headers applied to every page. Vercel adds HTTPS (HSTS) automatically.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Stamped once per build, so the sitemap's "last modified" date is the date of the latest deploy.
  env: {
    BUILD_DATE: new Date().toISOString(),
  },
  experimental: {
    agentUpgrade: "security",
    // The Tailwind stylesheet is small (about 16 KB), so it goes inside the HTML: no render-blocking CSS request
    // before the first paint.
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The marketing pages used to live at the top level. Send old links and search results to their new address.
  async redirects() {
    return [
      { source: "/about", destination: "/marketing/about", permanent: true },
      { source: "/services", destination: "/marketing/services", permanent: true },
      { source: "/services/:slug", destination: "/marketing/services/:slug", permanent: true },
      { source: "/contact", destination: "/marketing/contact", permanent: true },

      // The FM Consultancy side became FM Services (/fm). Its two open services moved to new addresses;
      // every other old consultancy page goes to the services page. 301, as the client's brief asks.
      { source: "/consultancy", destination: "/fm", statusCode: 301 },
      { source: "/consultancy/about", destination: "/fm/about", statusCode: 301 },
      { source: "/consultancy/contact", destination: "/fm/contact", statusCode: 301 },
      { source: "/consultancy/services/landscape-care-and-maintenance", destination: "/fm/services/landscape-care", statusCode: 301 },
      { source: "/consultancy/services/residential-property-care", destination: "/fm/services/property-care", statusCode: 301 },
      { source: "/consultancy/:path*", destination: "/fm/services", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Brand renders and fonts rarely change; let browsers and Vercel's CDN keep them for a week.
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
  // Tailwind CSS is set up in postcss.config.mjs, which both Turbopack (dev) and webpack (build) read.
};

export default nextConfig;
