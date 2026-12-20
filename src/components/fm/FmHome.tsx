import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { MagneticLink } from "@/components/motion/Magnetic";
import { TiltCard } from "@/components/motion/TiltCard";
import { Faq } from "@/components/sections/Faq";
import { Marquee } from "@/components/sections/Marquee";
import { BackgroundCanvas } from "@/components/three/BackgroundCanvas";
import { FmMotion } from "./FmMotion";
import { fm } from "@/lib/divisions";
import { fmBookingOptions, fmHome, fmProcess, fmServices, fmUpcomingPath, fmUpcomingServices, fmWhoWeServe, fmWhy } from "@/lib/fm";
import { site } from "@/lib/site";

/*
  FM Services home: landscape care and maintenance, and residential property care, in the Aura Hive
  design system (Outfit, .display headings, rounded cards, gold pill buttons), on the white theme.
  Black-and-gold bands (.theme-dark) carry the brand across from the Marketing side.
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

function SectionHead({ eyebrow, title, intro, id }: { eyebrow?: string; title: ReactNode; intro?: string; id: string }) {
  return (
    <div data-reveal className="flex max-w-3xl flex-col gap-5">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className="display text-[clamp(1.85rem,3.9vw,3.4rem)] text-wax">
        {title}
      </h2>
      {intro ? <p className="max-w-2xl text-base leading-relaxed text-wax/70 sm:text-lg">{intro}</p> : null}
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

const btnPrimary =
  "inline-block rounded-full bg-honey px-7 py-4 text-base font-semibold text-ink shadow-[0_14px_30px_-12px_var(--shadow-deep)] transition-colors hover:bg-wax sm:px-8";

/* ---------------- 1 Hero ---------------- */

const heroWords: { w: string; gold?: boolean }[] = [
  { w: "Well-kept" },
  { w: "homes" },
  { w: "and" },
  { w: "green", gold: true },
  { w: "spaces,", gold: true },
  { w: "looked" },
  { w: "after" },
  { w: "properly." },
];

function Hero() {
  const at = (ms: number) => ({
    animationDelay: `calc(var(--intro) + ${ms}ms)`,
  });
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[46rem] w-[46rem] rounded-full bg-amber/[0.12] blur-[150px]" />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/2 h-[30rem] w-[30rem] rounded-full bg-amber/[0.06] blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-16 pt-32 sm:px-8 md:pt-40 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:pb-20">
        <div className="min-w-0">
          <p
            className="fade-rise inline-flex items-center gap-2.5 rounded-full border border-honey/25 bg-card px-4 py-2 text-sm font-medium uppercase tracking-[0.12em] text-wax/80"
            style={at(0)}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-honey/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-honey" />
            </span>
            {fmHome.hero.eyebrow}
          </p>

          <h1 id="hero-title" className="display mt-7 text-[clamp(2.1rem,4.4vw,3.8rem)] text-wax">
            {heroWords.map(({ w, gold }, i) => (
              // The space sits outside the clipping box: trailing spaces inside an inline-block collapse.
              <Fragment key={w}>
                <span className="inline-block overflow-hidden pb-[0.08em] align-top">
                  <span className={`word-rise inline-block ${gold ? "gold-text" : ""}`} style={at(100 + i * 60)}>
                    {w}
                  </span>
                </span>
                {i < heroWords.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h1>

          <p dir="rtl" lang="ar" className="fade-rise mt-5 text-left text-lg font-medium text-honey/90 sm:text-xl" style={at(560)}>
            منازل ومساحات خضراء مُعتنى بها
          </p>
          <p className="fade-rise mt-5 max-w-[36rem] text-base leading-relaxed text-wax/75 sm:text-lg" style={at(640)}>
            {fmHome.hero.body}
          </p>

          <div className="fade-rise mt-9 flex flex-wrap items-center gap-3" style={at(740)}>
            <MagneticLink href="#contact" className={btnPrimary}>
              {fm.cta}
            </MagneticLink>
            <a
              href="#services"
              className="rounded-full border border-wax/15 bg-card px-7 py-4 text-base font-semibold text-wax transition-colors hover:border-honey hover:text-honey"
            >
              See our services
            </a>
          </div>

          <p className="fade-rise mt-9 max-w-[36rem] text-[15px] leading-relaxed text-wax/70" style={at(860)}>
            <span className="font-semibold text-honey">Who we serve: </span>
            {fmWhoWeServe.join(", ").toLowerCase()}.
          </p>
        </div>

        {/* Photo collage */}
        <div className="relative mx-auto h-[clamp(26rem,64vh,38rem)] w-full max-w-[38rem]">
          <Hexes className="hex-spin absolute -right-10 -top-12 h-56 w-56 text-honey/25 md:h-72 md:w-72" />
          <div
            className="photo-in absolute right-0 top-0 h-[80%] w-[80%] overflow-hidden rounded-[36px] shadow-[0_40px_90px_-40px_var(--shadow-soft)]"
            style={at(150)}
          >
            <div data-parallax className="absolute -inset-y-12 inset-x-0">
              <Image
                src="/images/consultancy/photos/hero-villa.webp"
                alt="A white villa with neatly trimmed hedges and a green lawn"
                fill
                priority
                sizes="(min-width: 1024px) 32rem, 80vw"
                className="object-cover"
              />
            </div>
          </div>
          <div
            className="photo-in absolute bottom-0 left-0 h-[44%] w-[48%] overflow-hidden rounded-[28px] border-[6px] border-card shadow-[0_30px_60px_-30px_var(--shadow-soft)]"
            style={at(420)}
          >
            <Image
              src="/images/consultancy/photos/hero-gardener.webp"
              alt="A gardener in gloves tending ornamental grasses"
              fill
              sizes="(min-width: 1024px) 18rem, 45vw"
              className="object-cover"
            />
          </div>

          {/* Floating card: the three ways to book */}
          <div
            className="signal-in absolute left-[2%] top-[8%] w-[14.5rem] rounded-2xl border border-wax/[0.07] bg-card/90 p-4 shadow-[0_24px_50px_-24px_var(--shadow-soft)] backdrop-blur-xl"
            style={{ animationDelay: "calc(var(--intro) + 900ms), 0s" }}
          >
            <p className="text-xs font-medium text-wax/55">Ways to book</p>
            <ul className="mt-3 space-y-2">
              {fmBookingOptions.map((o) => (
                <li key={o.id} className="flex items-center gap-2.5 text-sm font-medium text-wax/85">
                  <Check />
                  {o.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Floating status chip */}
          <div
            className="signal-in absolute -bottom-3 right-[4%] hidden items-center gap-3 rounded-2xl border border-honey/25 bg-card/90 px-4 py-3 shadow-[0_24px_50px_-24px_var(--shadow-soft)] backdrop-blur-xl sm:flex"
            style={{ animationDelay: "calc(var(--intro) + 1100ms), 1.2s" }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-honey/60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-honey" />
            </span>
            <span className="text-sm leading-tight">
              <span className="block text-wax/60">After each visit</span>
              <span className="block font-medium text-wax">A report back to you</span>
            </span>
          </div>
        </div>
      </div>

      <Stats />
    </section>
  );
}

/* ---------------- Stats: facts from the brief, nothing invented ---------------- */

const stats = [
  { value: fmServices.length, label: "licensed services, open for booking" },
  { value: fmBookingOptions.length, label: "ways to book: one-off, monthly or annual" },
  { value: fmProcess.length, label: "simple steps from request to service" },
  { value: 1, label: "point of contact for your property" },
];

function Stats() {
  return (
    <div className="relative mx-auto max-w-7xl px-5 pb-20 sm:px-8 md:pb-28">
      <dl
        data-reveal
        className="grid grid-cols-2 overflow-hidden rounded-[28px] border border-wax/[0.07] bg-card shadow-[0_30px_60px_-44px_var(--shadow-soft)] lg:grid-cols-4"
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse justify-end gap-2 p-6 sm:p-8 ${i % 2 ? "border-l border-wax/[0.07]" : ""} ${
              i > 1 ? "border-t border-wax/[0.07] lg:border-t-0" : ""
            } ${i === 2 ? "lg:border-l" : ""}`}
          >
            <dt className="text-[15px] leading-snug text-wax/65">{s.label}</dt>
            <dd className="display text-[clamp(2rem,3.6vw,3.2rem)] leading-none text-honey">
              <span data-count={s.value}>{s.value}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------------- Services: the two we offer ---------------- */

function Services() {
  return (
    <section id="services" data-stage="1" aria-labelledby="services-title" className="relative scroll-mt-16 bg-comb py-24 md:py-32">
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

        <ul className="mt-12 grid gap-5 [perspective:1400px] md:mt-16 lg:grid-cols-2">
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
        <div data-reveal className="mt-5 flex flex-col gap-5 rounded-[28px] border border-wax/[0.07] bg-card p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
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
    <section id="process" data-stage="2" aria-labelledby="process-title" className="theme-dark relative scroll-mt-16 bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          id="process-title"
          eyebrow="How it works"
          title="From your first message to regular care"
          intro="We visit before we quote, so the scope and schedule fit your property."
        />
        <ol className="relative mt-14 grid gap-8 sm:grid-cols-2 md:mt-20 lg:grid-cols-4 lg:gap-6">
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
              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-wax">{st.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-wax/70">{st.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Why Aura Hive ---------------- */

function Why() {
  return (
    <section data-stage="3" aria-labelledby="why-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead id="why-title" eyebrow="Why Aura Hive" title="Care you can count on, visit after visit" />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-5">
          {fmWhy.map((t, i) => (
            <li key={t} data-reveal>
              <div className="flex h-full flex-col justify-between gap-10 rounded-[28px] border border-wax/[0.07] bg-card p-7 shadow-[0_30px_60px_-44px_var(--shadow-soft)] transition-[border-color,translate] duration-500 ease-[var(--ease-honey)] hover:-translate-y-1 hover:border-honey/50">
                <span className="display text-[1.9rem] leading-none text-honey/90">{pad(i + 1)}</span>
                <p className="text-xl font-semibold leading-snug tracking-tight text-wax">{t}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Upcoming services: a gold band with one button ---------------- */

function Upcoming() {
  return (
    <section data-stage="4" aria-labelledby="upcoming-title" className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
      <div
        data-reveal
        className="relative flex flex-col gap-8 overflow-hidden rounded-[32px] bg-gradient-to-br from-[#ebcb95] via-[#dfb576] to-[#b8894a] p-8 sm:p-12 md:flex-row md:items-center md:justify-between"
      >
        <Hexes className="hex-spin pointer-events-none absolute -right-16 -top-20 h-72 w-72 text-black/10" />
        <div className="relative max-w-2xl">
          <p className="text-sm font-semibold text-black/60">On the way</p>
          <h2 id="upcoming-title" className="display mt-2 text-[clamp(1.7rem,3.2vw,2.8rem)] text-[#16120c]">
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
    <section id="contact" aria-labelledby="contact-title" className="theme-dark relative scroll-mt-16 overflow-hidden bg-ink py-24 md:py-32">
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
      <BackgroundCanvas scene="fmHome" />
      <FmMotion className="relative z-10">
        <Hero />
        <Marquee items={fmHome.marquee} label="What we look after" />
        <Services />
        <Process />
        <Why />
        <Upcoming />
        <Faq division="fm" stage={5} title="Frequently asked questions" intro="Can't find your answer? Send us your question and we'll get back to you." />
        <Contact />
      </FmMotion>
    </>
  );
}
