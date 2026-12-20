import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { MagneticLink } from "@/components/motion/Magnetic";
import { TiltCard } from "@/components/motion/TiltCard";
import { Faq } from "@/components/sections/Faq";
import { Marquee } from "@/components/sections/Marquee";
import { FmMotion } from "./FmMotion";
import { fm } from "@/lib/divisions";
import { fmBookingOptions, fmHome, fmProcess, fmServices, fmUpcomingPath, fmUpcomingServices, fmWhy } from "@/lib/fm";
import { site } from "@/lib/site";

/*
  FM Services home: landscape care and maintenance, and residential property care, in the Aura Hive
  design system (Outfit, .display headings, rounded cards, gold pill buttons), on the white theme.
  Every section has its own solid background, in turn: white (bg-card), gray (bg-comb) and dark
  (.theme-dark bg-ink), so no two neighbours match. Dark bands carry the brand across from Marketing.
  Copy follows the client's brief; it all lives in lib/fm.ts.
  Photos are stand-ins: replace the files in public/images/consultancy/ with the same names.
*/

const pad = (n: number) => String(n).padStart(2, "0");

/* ---------------- Building blocks ---------------- */

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-sm font-medium text-honey">
      <span aria-hidden className="flex h-3.5 items-end gap-[3px]">
        {[0.55, 1, 0.55].map((h, i) => (
          <span key={i} className="w-[3px] rounded-full bg-honey" style={{ height: `${h * 100}%` }} />
        ))}
      </span>
      {children}
    </p>
  );
}

function SectionHead({ eyebrow, title, intro, id, center }: { eyebrow?: string; title: ReactNode; intro?: string; id: string; center?: boolean }) {
  return (
    <div data-reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
      <div className={`flex max-w-3xl flex-col gap-4 ${center ? "mx-auto items-center text-center" : ""}`}>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2 id={id} className="display text-balance text-[clamp(1.85rem,2.9vw,2.6rem)] text-wax">
          {title}
        </h2>
      </div>
      {intro ? <p className="max-w-md text-base leading-relaxed text-wax/70 sm:text-lg lg:max-w-sm">{intro}</p> : null}
    </div>
  );
}

const Check = () => (
  <span aria-hidden className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-honey/15 text-honey">
    <svg viewBox="0 0 12 10" className="h-2.5 w-3">
      <path d="M1 5.2 4.3 8.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 16 12" className={`h-3 w-4 ${className}`}>
    <path d="M1 6h13M9.5 1.5 14 6l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Line icon on a 24 x 24 grid, from a single path. */
const Icon = ({ d, className = "" }: { d: string; className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={className}>
    <path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Hive motif: a cluster of hexagon outlines. */
function Hexes({ className = "" }: { className?: string }) {
  const hex = (cx: number, cy: number, r: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    }).join(" ");
  const cells = [
    [100, 100],
    [152, 130],
    [48, 130],
    [100, 160],
    [152, 70],
    [48, 70],
    [100, 40],
  ];
  return (
    <svg aria-hidden viewBox="0 0 200 200" className={className}>
      {cells.map(([x, y], i) => (
        <polygon key={i} points={hex(x, y, 30)} fill="none" stroke="currentColor" strokeWidth={i === 0 ? 1.4 : 0.8} />
      ))}
    </svg>
  );
}

/** Space above and below the sections on this page (the gold Upcoming band sets its own, slightly tighter). */
const band = "py-20 md:py-28";

const btnPrimary =
  "inline-block rounded-full bg-honey px-7 py-4 text-base font-semibold text-ink shadow-[0_14px_30px_-12px_var(--shadow-deep)] transition-colors hover:bg-wax sm:px-8";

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
    icon: "M12 21v-9M12 12c0-4 2.6-6.6 7.5-7 .3 4.8-2.6 7.6-7.5 7ZM12 15.5c-.2-3-2.4-5-6.6-5.2-.2 3.7 2.3 5.8 6.6 5.2Z",
  },
  {
    value: fmBookingOptions.length,
    title: "Ways to book",
    body: "One-off, monthly or annual",
    href: "#booking",
    icon: "M5 6.5h14a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1ZM4 11h16M8.5 4v4M15.5 4v4",
  },
  {
    value: fmProcess.length,
    title: "Simple steps",
    body: "From first request to service",
    href: "#process",
    icon: "M4 19h4.5v-4.5H13V10h4.5V5.5H21",
  },
  {
    value: 1,
    title: "Point of contact",
    body: "For everything on your property",
    href: "#contact",
    icon: "M5 5h14a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1h-7L7.5 20v-3.5H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM8.5 9.5h7M8.5 12.5h4.5",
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

/* ---------------- Services: the two we offer ---------------- */

function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className={`relative scroll-mt-16 bg-comb ${band}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          id="services-title"
          eyebrow="Our services"
          title={
            <>
              Two services, <span className="text-honey">one dependable team.</span>
            </>
          }
          intro="Book either one on its own, or both together with one point of contact."
        />

        <ul className="mt-8 grid gap-5 [perspective:1400px] md:mt-10 lg:grid-cols-2">
          {fmServices.map((s, i) => (
            <li key={s.slug} data-reveal={i ? "right" : "left"}>
              <TiltCard className="group relative h-full overflow-hidden rounded-[32px] border border-wax/[0.07] bg-card shadow-[0_40px_80px_-50px_var(--shadow-soft)]">
                <div className="relative h-64 overflow-hidden sm:h-72">
                  <div data-parallax className="absolute -inset-y-10 inset-x-0">
                    <Image
                      src={s.image}
                      alt={s.alt}
                      fill
                      sizes="(min-width: 1024px) 40rem, 100vw"
                      className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-honey)] group-hover:scale-110"
                    />
                  </div>
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <span className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-[#0b0906]/75 px-3.5 py-1.5 text-[13px] font-semibold text-[#dfb576] backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#dfb576]/70" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#dfb576]" />
                    </span>
                    Available now
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <span className="display text-[2.4rem] leading-none text-[#dfb576]">{pad(i + 1)}</span>
                    <h3 className="mt-2 text-[clamp(1.4rem,2.3vw,1.9rem)] font-semibold leading-tight tracking-tight text-white">{s.title}</h3>
                  </div>
                </div>
                <div className="flex flex-col p-6 sm:p-8">
                  <p className="text-lg leading-relaxed text-wax/80">{s.body}</p>
                  <h4 className="mt-7 text-sm font-semibold text-wax/90">What we cover</h4>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {s.includes.map((t) => (
                      <li key={t} className="flex gap-3 text-[15px] leading-snug text-wax/85">
                        <Check />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-wax/[0.07] pt-6">
                    <Link
                      href={fm.servicePath(s.slug)}
                      className="group/link inline-flex items-center gap-2 text-[15px] font-semibold text-honey transition-colors hover:text-wax"
                    >
                      {s.explore}
                      <Arrow className="transition-transform duration-500 group-hover/link:translate-x-1" />
                    </Link>
                    <Link
                      href={fm.contactHref({ service: s.slug })}
                      className="rounded-full bg-honey px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-wax"
                    >
                      {fm.cta}
                    </Link>
                  </div>
                </div>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-honey to-amber transition-transform duration-700 ease-[var(--ease-honey)] group-hover:scale-x-100"
                />
              </TiltCard>
            </li>
          ))}
        </ul>

        {/* Ways to book, shared by both services */}
        <div id="booking" data-reveal className="mt-5 flex scroll-mt-28 flex-col gap-5 rounded-[28px] border border-wax/[0.07] bg-card p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-lg font-semibold text-wax">Ways to book</p>
          <ul className="flex flex-wrap gap-2.5">
            {fmBookingOptions.map((o) => (
              <li key={o.id} className="rounded-full border border-honey/35 px-4 py-2 text-[15px] font-medium text-honey">
                {o.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- How it works (black and gold band) ---------------- */

function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className={`theme-dark relative scroll-mt-16 bg-ink ${band}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          id="process-title"
          eyebrow="How it works"
          title="From your first message to regular care"
          intro="We visit before we quote, so the scope and schedule fit your property."
        />
        <ol className="relative mt-10 grid gap-8 sm:grid-cols-2 md:mt-12 lg:grid-cols-4 lg:gap-6">
          <span
            aria-hidden
            data-bar
            className="absolute left-7 right-7 top-7 hidden h-px origin-left bg-gradient-to-r from-honey via-amber to-honey/20 lg:block"
          />
          {fmProcess.map((st, i) => (
            <li key={st.title} data-reveal className="relative flex flex-col">
              <span className="display relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-honey/40 bg-card text-xl text-honey shadow-[0_10px_30px_-12px_var(--shadow-deep)]">
                {i + 1}
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-wax">{st.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-wax/70">{st.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Why Aura Hive: four cards with icons ---------------- */

/** One icon per point, in the order of fmWhy: checklist, team, report, headset. */
const whyIcons = [
  "M9 5H7a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2M9 3.5h6v3H9ZM9 13.5l2.2 2.2 4-4.2",
  "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.5 19c0-3 2.4-5 5.5-5s5.5 2 5.5 5M15.5 5.3a3 3 0 0 1 0 5.4M17 14.4c2.1.6 3.5 2.3 3.5 4.6",
  "M7 3.5h7l4 4v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1ZM14 3.5v4h4M9 12h6M9 15.5h4",
  "M5 14v-2a7 7 0 0 1 14 0v2M5 13.5h1.5a1 1 0 0 1 1 1V17a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1ZM19 13.5h-1.5a1 1 0 0 0-1 1V17a1 1 0 0 0 1 1h.5a1 1 0 0 0 1-1ZM19 17.5c0 2-1.5 3-4 3h-2",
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

/* ---------------- Upcoming services: a full-width gold band with one button ---------------- */

function Upcoming() {
  return (
    <section
      aria-labelledby="upcoming-title"
      className="relative overflow-hidden bg-gradient-to-br from-[#ebcb95] via-[#dfb576] to-[#b8894a] py-14 md:py-20"
    >
      <Hexes className="hex-spin pointer-events-none absolute -right-16 -top-20 h-72 w-72 text-black/10 md:h-96 md:w-96" />
      <div
        data-reveal
        className="relative mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between"
      >
        <div className="relative max-w-2xl">
          <p className="text-sm font-semibold text-black/60">On the way</p>
          <h2 id="upcoming-title" className="display mt-2 text-balance text-[clamp(1.7rem,3.2vw,2.8rem)] text-[#16120c]">
            {fmUpcomingServices.length} more services, coming soon
          </h2>
          <p className="mt-3 text-base leading-relaxed text-black/70 sm:text-lg">
            They are not available to book yet. See what we&apos;re planning next.
          </p>
        </div>
        <MagneticLink
          href={fmUpcomingPath}
          className="relative inline-block shrink-0 self-start whitespace-nowrap rounded-full bg-[#0b0906] px-7 py-4 text-base font-semibold text-[#dfb576] transition-colors hover:bg-black md:self-auto"
        >
          {/* MagneticLink wraps its label in one span, so the arrow sits inline with the text */}
          Upcoming services <Arrow className="ml-2 inline-block align-[-0.05em]" />
        </MagneticLink>
      </div>
    </section>
  );
}

/* ---------------- Request a quote (black and gold band) ---------------- */

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={`theme-dark relative scroll-mt-16 overflow-clip bg-ink ${band}`}>
      <div aria-hidden className="pointer-events-none absolute -right-40 top-0 h-[36rem] w-[36rem] rounded-full bg-honey/15 blur-[150px]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div data-reveal="left" className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>We visit before we quote</Eyebrow>
          <h2 id="contact-title" className="display mt-5 text-[clamp(2rem,4.4vw,3.8rem)] text-wax">
            {fmHome.cta.lines[0]} <span className="text-honey">{fmHome.cta.lines[1]}</span>
          </h2>
          <p dir="rtl" lang="ar" className="mt-4 text-left text-lg font-medium text-honey/85">
            اطلب عرض سعر
          </p>
          <p className="mt-6 max-w-md text-base leading-relaxed text-wax/75 sm:text-lg">{fmHome.cta.body}</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-block text-lg font-semibold text-wax underline decoration-honey/60 underline-offset-[6px] transition-colors hover:text-honey"
          >
            {site.email}
          </a>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-wax/55">{fm.footer.note}</p>
        </div>
        <div id="contact-form" data-reveal="right" className="min-w-0 scroll-mt-24">
          <ContactForm division="fm" />
        </div>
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
        <div className="theme-dark bg-ink">
          <Marquee items={fmHome.marquee} label="What we look after" />
        </div>
        <Facts />
        <Services />
        <Process />
        <Why />
        <Upcoming />
        <div className="bg-card">
          <Faq division="fm" spacing={band} panel="bg-card" title="Frequently asked questions" intro="Can't find your answer? Send us your question and we'll get back to you." />
        </div>
        <Contact />
      </FmMotion>
    </>
  );
}
