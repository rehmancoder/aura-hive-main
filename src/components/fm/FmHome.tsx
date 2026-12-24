import Image from "next/image";
import { Fragment } from "react";
import { MagneticLink } from "@/components/motion/Magnetic";
import { FmMotion } from "./FmMotion";
import { Contact, FaqSection, Icon, MarqueeBand, Process, SectionHead, Services, Upcoming, band, btnPrimary, icons } from "./ui";
import { fm } from "@/lib/divisions";
import { fmBookingOptions, fmHome, fmProcess, fmServices, fmWhy } from "@/lib/fm";

/*
  FM Services home: landscape care and maintenance, and residential property care, in the Aura Hive
  design system (Outfit, .display headings, rounded cards, gold pill buttons), on the white theme.
  Every section has its own solid background, in turn: white (bg-card), gray (bg-comb) and dark
  (.theme-dark bg-ink), so no two neighbours match. Dark bands carry the brand across from Marketing.
  The shared parts (headings, bands, the enquiry form) live in ./ui.tsx and are used by the other FM pages too.
  Copy follows the client's brief; it all lives in lib/fm.ts.
  Photos are stand-ins: replace the files in public/images/consultancy/ with the same names.
*/

/* ---------------- 1 Hero ---------------- */

const heroWords: { w: string; gold?: boolean }[] = [
  { w: "We" },
  { w: "care" },
  { w: "for" },
  { w: "your" },
  { w: "home", gold: true },
  { w: "and", gold: true },
  { w: "garden.", gold: true },
];

function Hero() {
  const at = (ms: number) => ({
    animationDelay: `calc(var(--intro) + ${ms}ms)`,
  });
  return (
    // Full-screen photo banner. .theme-dark gives light text and the bright gold; Header.tsx does the same while it sits on top.
    <section
      data-photo-hero
      aria-labelledby="hero-title"
      className="theme-dark relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink"
    >
      <div data-parallax className="photo-in absolute inset-x-0 -inset-y-[8%] -z-10">
        <Image
          src="/images/consultancy/photos/hero-banner.webp"
          alt="Villas with terracotta roofs and palm trees beside a neatly kept green lawn"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[50%_60%]"
        />
      </div>
      {/* Shade: even across the photo, a little deeper behind the header and the text */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-black/40" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.5),transparent_70%),linear-gradient(to_bottom,rgba(0,0,0,0.45),transparent_28%)]"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-16 pt-28 text-center sm:px-8 md:pb-20 md:pt-32">
        <p
          className="fade-rise inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/35 px-4 py-2 text-[13px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md sm:text-sm"
          style={at(0)}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-honey/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-honey" />
          </span>
          {fmHome.hero.eyebrow}
        </p>

        <h1 id="hero-title" className="display mt-7 text-balance text-[clamp(2.5rem,6vw,5rem)] text-white">
          {heroWords.map(({ w, gold }, i) => (
            // The space sits outside the clipping box: trailing spaces inside an inline-block collapse.
            <Fragment key={w}>
              <span className="inline-block overflow-hidden pb-[0.08em] align-top">
                <span className={`word-rise inline-block ${gold ? "text-honey" : ""}`} style={at(100 + i * 60)}>
                  {w}
                </span>
              </span>
              {i < heroWords.length - 1 ? " " : null}
            </Fragment>
          ))}
        </h1>

        <p className="fade-rise mt-6 max-w-[58rem] text-pretty text-base leading-relaxed text-white/90 sm:text-lg" style={at(640)}>
          {fmHome.hero.body}
        </p>

        <div className="fade-rise mt-9 flex flex-wrap items-center justify-center gap-3" style={at(740)}>
          <MagneticLink href="#contact" className={btnPrimary}>
            {fm.cta}
          </MagneticLink>
          <a
            href="#services"
            className="rounded-full border border-white/40 bg-black/25 px-7 py-4 text-base font-semibold text-white backdrop-blur-md transition-colors hover:border-honey hover:text-honey"
          >
            See our services
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Facts from the brief, nothing invented: four cards, each linking to its section ---------------- */

const facts = [
  {
    value: fmServices.length,
    title: "Licensed services",
    body: "Landscape care and property care",
    href: "#services",
    icon: icons.leaf,
  },
  {
    value: fmBookingOptions.length,
    title: "Ways to book",
    body: "One-off, monthly or annual",
    href: "#booking",
    icon: icons.calendar,
  },
  {
    value: fmProcess.length,
    title: "Simple steps",
    body: "From first request to service",
    href: "#process",
    icon: icons.steps,
  },
  {
    value: 1,
    title: "Point of contact",
    body: "For everything on your property",
    href: "#contact",
    icon: icons.chat,
  },
];

function Facts() {
  return (
    <section aria-labelledby="facts-title" className={`relative bg-card ${band}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          id="facts-title"
          eyebrow="At a glance"
          title={
            <>
              Property care, <span className="text-honey">made simple.</span>
            </>
          }
          center
        />
      </div>
      <ul className="mx-auto mt-8 grid max-w-7xl grid-cols-2 gap-3 px-5 sm:gap-5 sm:px-8 md:mt-10 lg:grid-cols-4">
        {facts.map((f) => (
          <li key={f.title} data-reveal className="flex">
            {/* On hover the card turns dark with bright gold, like the dark bands */}
            <a
              href={f.href}
              className="group flex w-full flex-col rounded-[24px] border border-wax/[0.07] bg-ink p-5 transition-colors duration-500 hover:border-[#171717] hover:bg-[#171717] sm:rounded-[28px] sm:p-7"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="display text-[clamp(2.6rem,4.4vw,3.8rem)] leading-none text-honey transition-colors duration-500 group-hover:text-[#dfb576]">
                  {f.value}
                </span>
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-honey/12 text-honey transition-colors duration-500 group-hover:bg-[#dfb576] group-hover:text-[#171717] sm:h-14 sm:w-14">
                  <Icon d={f.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
              </span>
              <span className="mt-5 text-base font-semibold leading-snug text-wax transition-colors duration-500 group-hover:text-white sm:text-xl">
                {f.title}
              </span>
              <span className="mt-1 text-sm leading-snug text-wax/65 transition-colors duration-500 group-hover:text-white/75 sm:text-[15px]">
                {f.body}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Why Aura Hive: four cards with icons ---------------- */

/** One icon per point, in the order of fmWhy: checklist, team, report, headset. */
const whyIcons = [
  icons.clipboard,
  icons.team,
  icons.report,
  icons.headset,
];

function Why() {
  return (
    <section aria-labelledby="why-title" className={`relative bg-card ${band}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead id="why-title" eyebrow="Why Aura Hive" title="Care you can count on, visit after visit" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 lg:grid-cols-4 lg:gap-5">
          {fmWhy.map((t, i) => (
            <li key={t} data-reveal>
              <div className="group flex h-full flex-row items-center gap-5 rounded-[24px] border border-wax/[0.07] bg-ink p-5 transition-[border-color,translate] duration-500 ease-[var(--ease-honey)] hover:-translate-y-1 hover:border-honey/50 sm:flex-col sm:items-start sm:gap-6 sm:rounded-[28px] sm:p-7">
                <span className="flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-[#171717] text-[#dfb576] transition-colors duration-500 group-hover:bg-[#dfb576] group-hover:text-[#171717] sm:h-16 sm:w-16">
                  <Icon d={whyIcons[i]} className="h-7 w-7 sm:h-8 sm:w-8" />
                </span>
                <p className="text-lg font-semibold leading-snug tracking-tight text-wax sm:text-xl">{t}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Page ---------------- */

export function FmHome() {
  return (
    <>
      <FmMotion className="relative z-10">
        <Hero />
        <MarqueeBand items={fmHome.marquee} label="What we look after" />
        <Facts />
        <Services />
        <Process />
        <Why />
        <Upcoming />
        <FaqSection />
        <Contact />
      </FmMotion>
    </>
  );
}
