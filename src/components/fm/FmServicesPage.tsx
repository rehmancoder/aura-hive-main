import { FmMotion } from "./FmMotion";
import { Booking, Contact, FaqSection, MarqueeBand, PhotoBanner, Process, Services, btnOnPhoto, btnPrimary } from "./ui";
import { MagneticLink } from "@/components/motion/Magnetic";
import { fm } from "@/lib/divisions";
import { fmGroups, fmHome, fmServicesPage } from "@/lib/fm";

/** /fm/services, in the same style as the FM home page. */
export function FmServicesPage() {
  const { hero, booking, faqs, cta } = fmServicesPage;
  const group = fmGroups[0];
  return (
    <FmMotion className="relative z-10">
      <PhotoBanner
        id="services-page-title"
        image="/images/consultancy/gardener.webp"
        alt="A gardener trimming a green hedge"
        position="50% 40%"
        crumbs={[{ label: "Services" }]}
        eyebrow="Our services"
        title={
          <>
            <span className="text-honey">{hero.headline.slice(0, 2).join(" ")}</span> {hero.headline.slice(2).join(" ")}
          </>
        }
        body={hero.body}
      >
        <MagneticLink href="#contact" className={btnPrimary}>
          {fm.cta}
        </MagneticLink>
        <a href="#services" className={btnOnPhoto}>
          See the services
        </a>
      </PhotoBanner>

      <MarqueeBand items={fmHome.marquee} label="What we look after" />
      <Services eyebrow="What we offer" title={group.title} intro={group.intro} waysToBook={false} />
      <Booking title={booking.title} intro={booking.intro} />
      <Process />
      <FaqSection items={faqs} title="Questions about our services" intro="Still deciding? Send us your question and we'll point you to the right service." tone="gray" />
      <Contact lines={cta.lines} body={cta.body} />
    </FmMotion>
  );
}
