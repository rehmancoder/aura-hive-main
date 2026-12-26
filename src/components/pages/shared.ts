import type { Metadata } from "next";
import { fmBase } from "@/lib/fm";
import { marketingBase, site } from "@/lib/site";

/**
 * The share image for an address: each side has its own (app/fm and app/marketing), the home page uses the company one.
 * Next.js only adds a folder's opengraph-image to pages that don't set openGraph themselves, so pageMetadata names it.
 */
function shareImage(path: string) {
  const side = path.startsWith(fmBase) ? fmBase : path.startsWith(marketingBase) ? marketingBase : "";
  const alt =
    side === fmBase
      ? "Aura Hive FM Services: landscape care and maintenance, and residential property care"
      : side === marketingBase
        ? "Aura Hive, online digital marketing agency for Google Ads, Meta Ads, social media, AI video and CRM"
        : "Aura Hive Creative Solutions: Marketing Solutions and FM Services";
  return {
    og: { url: `${side}/opengraph-image.png`, width: 1200, height: 630, alt, type: "image/png" },
    twitter: { url: `${side}/twitter-image.png`, width: 1200, height: 630, alt },
  };
}

/** Page metadata with canonical URL, and Open Graph / Twitter tags (text, site name and share image) to match. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is (no " | Aura Hive" suffix added). */
  absoluteTitle?: boolean;
}): Metadata {
  const full = absoluteTitle ? title : `${title} | ${site.name}`;
  const image = shareImage(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    // A page's openGraph replaces the layout's whole openGraph object, so the shared fields are repeated here.
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: full,
      description,
      images: [image.og],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [image.twitter] },
  };
}

/** JSON-LD script contents, with "<" escaped so the data can't close the script tag. */
export const ld = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
