import "server-only";

/** The live domain. */
const domain = "https://aura-hive.com";

/**
 * The address used for canonical URLs, Open Graph, the sitemap and structured data.
 * NEXT_PUBLIC_SITE_URL overrides it; otherwise every Vercel deployment uses the live domain
 * (previews are kept out of Google separately, see isProduction), and local runs use localhost.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL ? domain : "http://localhost:3000")).replace(
  /\/$/,
  "",
);

/** Only the production deployment is indexed by search engines. Vercel preview deployments are not. */
export const isProduction = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.NODE_ENV === "production";
