import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { site } from "@/lib/site";
import { isProduction, siteUrl } from "@/lib/env";
import { Header } from "@/components/Header";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Cursor } from "@/components/motion/Cursor";
import { ThemeSync } from "@/components/motion/ThemeSync";
import { SideTransition } from "@/components/motion/SideTransition";
import { themeScript } from "@/lib/theme";
import "./globals.css";

// Outfit (variable, 100–900) for all text. next/font downloads it at build time and serves it
// from this site, so visitors make no request to Google and there's no layout shift.
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: site.companyTitle,
    template: `%s | ${site.name}`,
  },
  description: site.companyDescription,
  keywords: [...site.keywords],
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: "Business",
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.companyTitle,
    description: site.companyDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.companyTitle,
    description: site.companyDescription,
  },
  robots: {
    index: isProduction,
    follow: isProduction,
    googleBot: {
      index: isProduction,
      follow: isProduction,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-theme is set by the inline script before the first paint (white on FM Services pages), so
    // the server's default and the browser's DOM differ on purpose.
    <html lang="en" data-theme="dark" className={`${outfit.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-dvh">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ThemeSync />
        {/* Shared by every page. The header follows the address: Marketing, FM Services, or the home page chooser.
            Each side's layout adds its own footer. */}
        <Preloader />
        <SmoothScroll />
        <Cursor />
        <Header />
        <SideTransition>{children}</SideTransition>
      </body>
    </html>
  );
}
