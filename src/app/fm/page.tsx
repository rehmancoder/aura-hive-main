import { FmHome } from "@/components/fm/FmHome";
import { breadcrumbLd } from "@/components/shared/Breadcrumb";
import { ld, pageMetadata } from "@/components/pages/shared";
import { fm } from "@/lib/divisions";
import { fmFaqs, fmHome, fmLicence, fmServices, fmWhoWeServe } from "@/lib/fm";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/env";

export const metadata = pageMetadata({
  title: fmHome.seoTitle,
  description: fmHome.description,
  path: fm.base,
  absoluteTitle: true,
});

// Structured data: this side of the business, the two services it offers, who it serves and FAQ answers.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}${fm.orgId}`,
      name: `${site.name} ${fm.name}`,
      legalName: site.legalName,
      description: fmHome.description,
      disambiguatingDescription: fmLicence,
      url: `${siteUrl}${fm.base}`,
      logo: { "@type": "ImageObject", url: `${siteUrl}/icon-512.png`, width: 512, height: 512 },
      image: `${siteUrl}${fm.base}/opengraph-image.png`,
      email: site.email,
      areaServed: site.areaServed,
      parentOrganization: { "@id": `${siteUrl}/#organization` },
      knowsAbout: fmServices.map((s) => s.title),
      audience: fmWhoWeServe.map((name) => ({ "@type": "Audience", audienceType: name })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Landscape care and residential property care",
        itemListElement: fmServices.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.body, url: `${siteUrl}${fm.servicePath(s.slug)}` },
        })),
      },
    },
    breadcrumbLd(siteUrl, "fm", []),
    {
      "@type": "FAQPage",
      mainEntity: fmFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function FmHomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(jsonLd)} />
      <FmHome />
    </>
  );
}
