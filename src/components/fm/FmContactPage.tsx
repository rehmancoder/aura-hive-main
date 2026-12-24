import Link from "next/link";
import { FmMotion } from "./FmMotion";
import { Eyebrow, FaqSection, PhotoBanner, Process, band, btnPrimary } from "./ui";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { SocialIcons } from "@/components/shared/SocialIcons";
import { fm, marketing } from "@/lib/divisions";
import { fmContact } from "@/lib/fm";
import { site } from "@/lib/site";

/** /fm/contact, in the same style as the FM home page: the enquiry form comes straight after the banner. */
export function FmContactPage() {
  const { hero, badge, steps, faqs } = fmContact;
  return (
    <FmMotion className="relative z-10">
      <PhotoBanner
        id="contact-title"
        image="/images/consultancy/photos/apartments.webp"
        alt="A residential tower with planted balconies among green trees"
        position="50% 35%"
        crumbs={[{ label: "Contact us" }]}
        eyebrow={badge}
        title={hero.headline.map((w, i) => (
          <span key={i} className={w === hero.highlight ? "text-honey" : ""}>
            {w}
            {i < hero.headline.length - 1 ? " " : null}
          </span>
        ))}
        body={hero.body}
      >
        <a href="#contact-form" className={btnPrimary}>
          Go to the form
        </a>
      </PhotoBanner>

      {/* How to reach us, and the form on a dark card */}
      <section aria-labelledby="reach-title" className={`relative bg-card ${band}`}>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div data-reveal="left" className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Get in touch</Eyebrow>
            <h2 id="reach-title" className="display mt-5 text-balance text-[clamp(1.85rem,2.9vw,2.6rem)] text-wax">
              Tell us about your <span className="text-honey">property.</span>
            </h2>
            <div className="mt-8 space-y-7 border-t border-wax/10 pt-8">
              <div>
                <h3 className="text-sm font-medium text-wax/60">Email us</h3>
                <div className="mt-2">
                  <CopyEmail email={site.email} />
                </div>
              </div>
              {site.whatsapp ? (
                <div>
                  <h3 className="text-sm font-medium text-wax/60">Chat on WhatsApp</h3>
                  <a
                    href={`https://wa.me/${site.whatsapp}`}
                    target="_blank"
                    rel="noopener"
                    className="mt-3 inline-flex items-center gap-2 rounded-full bg-wax/[0.08] px-5 py-3 text-[15px] font-semibold text-wax transition-colors hover:bg-honey hover:text-ink"
                  >
                    Message us on WhatsApp
                  </a>
                </div>
              ) : null}
              <div>
                <h3 className="text-sm font-medium text-wax/60">Follow us</h3>
                <SocialIcons
                  className="mt-3 flex-wrap gap-2.5"
                  linkClassName="flex h-11 w-11 items-center justify-center rounded-full border border-wax/15 text-wax/85 transition-colors hover:border-honey hover:text-honey"
                />
              </div>
              <p className="max-w-md text-sm leading-relaxed text-wax/60">{fm.footer.note}</p>
            </div>
          </div>
          <div id="contact-form" data-reveal="right" className="theme-dark min-w-0 scroll-mt-24 rounded-[32px] bg-ink p-2 sm:p-3">
            <ContactForm division="fm" />
          </div>
        </div>
      </section>

      <Process id="next" eyebrow="After you send it" title="What happens next" steps={steps} />
      <FaqSection items={faqs} title="Before you get in touch" intro="Quick answers to what people usually ask before sending an enquiry." tone="gray" contactLink={false} />

      {/* Other places to go */}
      <section aria-labelledby="look-title" className={`relative bg-card ${band}`}>
        <div data-reveal className="mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-8">
          <Eyebrow>Not ready yet?</Eyebrow>
          <h2 id="look-title" className="display mt-4 text-balance text-[clamp(1.85rem,2.9vw,2.6rem)] text-wax">
            Want to look around <span className="text-honey">first?</span>
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-wax/70 sm:text-lg">
            See everything we do, read about the team, or visit our {marketing.name} side.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={fm.servicesPath} className={btnPrimary}>
              Explore our services
            </Link>
            <Link
              href={fm.aboutPath}
              className="rounded-full border border-wax/20 px-7 py-4 text-base font-semibold text-wax transition-colors hover:border-honey hover:text-honey"
            >
              About us
            </Link>
            <Link
              href={marketing.base}
              className="rounded-full px-5 py-4 text-base font-medium text-wax/85 underline decoration-honey/50 underline-offset-[6px] transition-colors hover:text-honey"
            >
              {marketing.name}
            </Link>
          </div>
        </div>
      </section>
    </FmMotion>
  );
}
