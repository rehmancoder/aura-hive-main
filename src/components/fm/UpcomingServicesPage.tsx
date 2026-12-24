import Link from "next/link";
import { FmMotion } from "./FmMotion";
import { Contact, PhotoBanner, SectionHead, band, btnOnPhoto, btnPrimary } from "./ui";
import { MagneticLink } from "@/components/motion/Magnetic";
import { GroupMark } from "@/components/shared/GroupMark";
import { fm } from "@/lib/divisions";
import { fmUpcomingGroups, fmUpcomingPage, fmUpcomingServices } from "@/lib/fm";
import { site } from "@/lib/site";

/**
 * /fm/upcoming-services: the services that are not offered yet, in four groups, in the same style as the FM home page.
 * Nothing here links to a service page or the enquiry form's service list: they can't be booked.
 */
export function UpcomingServicesPage() {
  const { hero, note } = fmUpcomingPage;
  return (
    <FmMotion className="relative z-10">
      <PhotoBanner
        id="upcoming-title"
        image="/images/consultancy/photos/resort.webp"
        alt="A seaside resort at sunset"
        position="50% 60%"
        crumbs={[{ label: "Upcoming services" }]}
        eyebrow={note}
        title={
          <>
            <span className="text-honey">{hero.headline.slice(0, 2).join(" ")}</span> {hero.headline.slice(2).join(" ")}
          </>
        }
        body={hero.body}
      >
        <MagneticLink href={fm.servicesPath} className={btnPrimary}>
          See what we offer today
        </MagneticLink>
        <a href={`mailto:${site.email}?subject=${encodeURIComponent("Upcoming services")}`} className={btnOnPhoto}>
          Ask to hear when one opens
        </a>
      </PhotoBanner>

      <section aria-labelledby="upcoming-list-title" className={`relative bg-card ${band}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            id="upcoming-list-title"
            eyebrow="On the way"
            title={`${fmUpcomingServices.length} services we plan to add`}
            intro="Not available to book yet. Grouped by the kind of work they cover."
          />
          <div className="mt-8 grid gap-5 md:mt-10 lg:grid-cols-2">
            {fmUpcomingGroups.map((g, gi) => (
              <div key={g.id} data-reveal className="rounded-[28px] border border-wax/[0.07] bg-ink p-5 sm:p-7">
                <h3 className="flex items-center gap-2.5 text-lg font-semibold text-wax">
                  <GroupMark index={gi} total={fmUpcomingGroups.length} />
                  {g.title}
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {g.items.map((s) => (
                    <li
                      key={s.slug}
                      className="rounded-2xl border border-wax/[0.07] bg-card p-4 transition-[border-color,translate] duration-500 ease-[var(--ease-honey)] hover:-translate-y-0.5 hover:border-honey/50"
                    >
                      <span className="soon-shine inline-block rounded-full bg-honey/12 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-honey">
                        Coming soon
                      </span>
                      <p className="mt-2.5 font-semibold leading-snug text-wax">{s.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-wax/65">{s.short}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p data-reveal className="mt-8 text-[15px] text-wax/70">
            {note}. Today we offer{" "}
            {fm.services.map((s, i) => (
              <span key={s.slug}>
                {i ? " and " : null}
                <Link href={fm.servicePath(s.slug)} className="font-semibold text-wax underline decoration-honey/50 underline-offset-4 hover:text-honey">
                  {s.title}
                </Link>
              </span>
            ))}
            .
          </p>
        </div>
      </section>

      <Contact
        eyebrow="Open for booking now"
        lines={["Need care", "today?"]}
        body="Landscape care and residential property care are open for booking now. Tell us about your property and we'll arrange a site visit."
      />
    </FmMotion>
  );
}
