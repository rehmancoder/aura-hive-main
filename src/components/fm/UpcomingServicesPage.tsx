import Link from "next/link";
import { Fragment } from "react";
import { MagneticLink } from "@/components/motion/Magnetic";
import { FinalCta } from "@/components/sections/FinalCta";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { GroupMark } from "@/components/shared/GroupMark";
import { BackgroundCanvas } from "@/components/three/BackgroundCanvas";
import { FmMotion } from "./FmMotion";
import { fm } from "@/lib/divisions";
import { fmUpcomingGroups, fmUpcomingPage } from "@/lib/fm";
import { site } from "@/lib/site";

/**
 * /fm/upcoming-services: the services that are not offered yet, in four groups.
 * Nothing here links to a service page or the enquiry form's service list: they can't be booked.
 */
export function UpcomingServicesPage() {
  const { hero, note } = fmUpcomingPage;
  return (
    <>
      <BackgroundCanvas scene="fmUpcoming" />
      <FmMotion className="relative z-10">
        <section aria-labelledby="upcoming-title" className="relative flex min-h-[max(80svh,560px)] items-end overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-ink/90 via-ink/50 to-transparent md:block"
          />
          <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-28 sm:px-8 md:pb-20">
            <Breadcrumb division="fm" trail={[{ label: "Upcoming services" }]} />
            <div className="max-w-[44rem]">
              <h1 id="upcoming-title" className="display text-[clamp(1.99rem,5.4vw,4.59rem)] text-wax">
                {hero.headline.map((w, i) => (
                  // The space sits outside the clipping box: trailing spaces inside an inline-block collapse.
                  <Fragment key={i}>
                    <span className="inline-block overflow-hidden pb-[0.08em] align-top">
                      <span
                        className={`word-rise inline-block ${i < 2 ? "text-honey" : ""}`}
                        style={{ animationDelay: `calc(var(--intro) + ${80 + i * 70}ms)` }}
                      >
                        {w}
                      </span>
                    </span>
                    {i < hero.headline.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </h1>
              <p
                className="fade-rise mt-6 max-w-[36rem] text-base leading-relaxed text-wax/80 sm:text-lg md:mt-7 md:text-xl"
                style={{ animationDelay: "calc(var(--intro) + 600ms)" }}
              >
                {hero.body}
              </p>
              <div className="fade-rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "calc(var(--intro) + 750ms)" }}>
                <MagneticLink
                  href={fm.servicesPath}
                  className="inline-block rounded-full bg-honey px-7 py-4 text-base font-semibold text-ink transition-colors hover:bg-wax sm:px-8"
                >
                  See what we offer today
                </MagneticLink>
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent("Upcoming services")}`}
                  className="rounded-full px-5 py-4 text-base font-medium text-wax/85 underline decoration-honey/50 underline-offset-[6px] transition-colors hover:text-honey"
                >
                  Ask to hear when one opens
                </a>
              </div>
            </div>
          </div>
        </section>

        <section data-stage="1" aria-labelledby="upcoming-list-title" className="relative py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 id="upcoming-list-title" className="sr-only">
              Upcoming services by group
            </h2>
            <div className="grid gap-5 lg:grid-cols-2">
              {fmUpcomingGroups.map((g, gi) => (
                <div key={g.id} data-reveal className="rounded-[28px] border border-dashed border-wax/[0.14] bg-card/40 p-5 backdrop-blur-md sm:p-6">
                  <h3 className="flex items-center gap-2.5 text-base font-semibold text-wax/70">
                    <GroupMark index={gi} total={fmUpcomingGroups.length} />
                    {g.title}
                  </h3>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {g.items.map((s) => (
                      <li
                        key={s.slug}
                        className="relative rounded-2xl bg-card/70 p-4 opacity-70 grayscale transition-[opacity,translate,filter] duration-500 ease-[var(--ease-honey)] hover:-translate-y-0.5 hover:opacity-100 hover:grayscale-0"
                      >
                        <span className="soon-shine inline-block rounded-full bg-wax/[0.07] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-wax/55">
                          Coming soon
                        </span>
                        <p className="mt-2.5 font-semibold leading-snug text-wax/85">{s.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-wax/60">{s.short}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p data-reveal className="mt-8 text-sm text-wax/60">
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

        <FinalCta
          division="fm"
          lines={["Need care", "today?"]}
          body="Landscape care and residential property care are open for booking now. Tell us about your property and we'll arrange a site visit."
          stage={2}
        />
      </FmMotion>
    </>
  );
}
