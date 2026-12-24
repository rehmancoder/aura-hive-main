import Link from "next/link";
import { FmMotion } from "./FmMotion";
import { Booking, Check, Contact, FaqSection, PhotoBanner, Process, SectionHead, ServiceLinks, band, btnOnPhoto, btnPrimary } from "./ui";
import { MagneticLink } from "@/components/motion/Magnetic";
import { fm } from "@/lib/divisions";
import { fmDetails, fmServices, type FmSlug } from "@/lib/fm";

/** The banner photo for each service page; the services' own card photos are used elsewhere. */
const banners: Record<FmSlug, { image: string; alt: string; position: string }> = {
  "landscape-care": {
    image: "/images/consultancy/photos/lawn.webp",
    alt: "Two gardeners mowing and trimming a residential lawn",
    position: "50% 55%",
  },
  "property-care": {
    image: "/images/consultancy/photos/hero-villa.webp",
    alt: "A white villa with neatly trimmed hedges and a green lawn",
    position: "50% 45%",
  },
};

/** /fm/services/[slug], in the same style as the FM home page. */
export function FmServicePage({ slug }: { slug: FmSlug }) {
  const service = fmServices.find((s) => s.slug === slug)!;
  const detail = fmDetails[slug];
  const others = fmServices.filter((s) => s.slug !== slug).map((s) => s.slug);
  const quote = fm.contactHref({ service: slug });

  return (
    <FmMotion className="relative z-10">
      <PhotoBanner
        id="service-title"
        {...banners[slug]}
        crumbs={[{ label: "Services", href: fm.servicesPath }, { label: service.title }]}
        eyebrow={service.title}
        title={detail.headline}
        body={detail.intro}
      >
        <MagneticLink href={quote} className={btnPrimary}>
          {detail.quoteCta}
        </MagneticLink>
        <a href="#included" className={btnOnPhoto}>
          {detail.includedTitle}
        </a>
      </PhotoBanner>

      {/* What we cover */}
      <section id="included" aria-labelledby="included-title" className={`relative scroll-mt-16 bg-card ${band}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead id="included-title" eyebrow="What's included" title={detail.includedTitle} intro={detail.promise} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-10 lg:grid-cols-3 lg:gap-4">
            {service.includes.map((t) => (
              <li
                key={t}
                data-reveal
                className="flex items-start gap-3.5 rounded-[22px] border border-wax/[0.07] bg-ink p-5 text-[17px] font-medium leading-snug text-wax transition-colors duration-500 hover:border-honey/50"
              >
                <Check />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process title={`How ${service.title.toLowerCase()} works`} steps={detail.steps} />
      <Booking tone="gray" />
      <FaqSection items={detail.faqs} title={`${service.title} questions`} intro="Something else you'd like to know? Send us your question and we'll get back to you." />

      {/* The other service, and the way back to the list */}
      <section aria-labelledby="related-title" className={`relative bg-comb ${band}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead id="related-title" eyebrow="Also from Aura Hive" title="Book both, with one point of contact" />
          <div className="mt-8 md:mt-10">
            <ServiceLinks slugs={others} />
          </div>
          <Link
            href={fm.servicesPath}
            className="mt-8 inline-block text-base font-semibold text-wax underline decoration-honey/60 underline-offset-[6px] transition-colors hover:text-honey"
          >
            See all services
          </Link>
        </div>
      </section>

      <Contact
        lines={["Let's talk", `${service.title}.`]}
        body="Tell us about your property and what you need. We'll arrange a site visit, agree the scope and send you a clear written quote and schedule."
      />
    </FmMotion>
  );
}
