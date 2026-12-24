import Image from "next/image";
import { FmMotion } from "./FmMotion";
import { Contact, MarqueeBand, PhotoBanner, SectionHead, ServiceLinks, band, btnOnPhoto, btnPrimary, icons, IconTile } from "./ui";
import { MagneticLink } from "@/components/motion/Magnetic";
import { fm } from "@/lib/divisions";
import { fmAbout, fmServices } from "@/lib/fm";

/** /fm/about, in the same style as the FM home page: photo banner, then white, gray and dark bands in turn. */
export function FmAboutPage() {
  const { hero, name, mission, values, online, team, services, cta } = fmAbout;
  return (
    <FmMotion className="relative z-10">
      <PhotoBanner
        id="about-title"
        image="/images/consultancy/photos/hero-gardener.webp"
        alt="A gardener in gloves tending ornamental grasses"
        position="50% 28%"
        crumbs={[{ label: "About us" }]}
        eyebrow="About us"
        title={hero.headline.map((w, i) => (
          <span key={i} className={w === hero.highlight ? "text-honey" : ""}>
            {w}
            {i < hero.headline.length - 1 ? " " : null}
          </span>
        ))}
        body={hero.body}
      >
        <MagneticLink href="#contact" className={btnPrimary}>
          {fm.cta}
        </MagneticLink>
        <a href="#story" className={btnOnPhoto}>
          Read our story
        </a>
      </PhotoBanner>

      <MarqueeBand items={fmAbout.marquee} label="What we bring" />

      {/* What the name means: two cards, Aura and Hive */}
      <section id="story" aria-labelledby="story-title" className={`relative scroll-mt-16 bg-card ${band}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead id="story-title" eyebrow="Our name" title={name.title} />
          <ul className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2">
            {name.parts.map((p) => (
              <li key={p.word} data-reveal className="rounded-[28px] border border-wax/[0.07] bg-ink p-7 sm:p-9">
                <p className="display text-[clamp(3rem,6vw,5rem)] leading-none text-honey">{p.word}</p>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-wax/80">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mission: one statement on a dark band */}
      <section aria-labelledby="mission-title" className={`theme-dark relative overflow-hidden bg-ink ${band}`}>
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <p data-reveal id="mission-title" className="flex justify-center">
            <span className="flex items-center gap-3 text-sm font-medium text-honey">
              <span aria-hidden className="flex h-3.5 items-end gap-[3px]">
                {[0.55, 1, 0.55].map((h, i) => (
                  <span key={i} className="w-[3px] rounded-full bg-honey" style={{ height: `${h * 100}%` }} />
                ))}
              </span>
              {mission.label}
            </span>
          </p>
          <p data-reveal className="display mt-6 text-balance text-[clamp(1.9rem,4.2vw,3.6rem)] text-wax">
            {mission.lines.map((l, i) => (
              <span key={l} className={i === 2 ? "text-honey" : ""}>
                {l}
                {i < mission.lines.length - 1 ? " " : null}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* Why owners choose us: three principles */}
      <section aria-labelledby="values-title" className={`relative bg-comb ${band}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead id="values-title" eyebrow="Our principles" title={values.title} intro={values.intro} />
          <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 lg:gap-5">
            {values.items.map((v, i) => (
              <li key={v.title} data-reveal>
                <div className="group flex h-full flex-col gap-6 rounded-[28px] border border-wax/[0.07] bg-card p-6 transition-[border-color,translate] duration-500 ease-[var(--ease-honey)] hover:-translate-y-1 hover:border-honey/50 sm:p-7">
                  <IconTile d={[icons.clipboard, icons.team, icons.headset][i]} />
                  <span>
                    <h3 className="text-2xl font-semibold tracking-tight text-wax">{v.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-wax/70">{v.body}</p>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work: four points */}
      <section aria-labelledby="online-title" className={`relative bg-card ${band}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead id="online-title" eyebrow={online.badge} title={online.title} intro={online.intro} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 lg:grid-cols-4 lg:gap-5">
            {online.points.map((pt, i) => (
              <li key={pt.title} data-reveal>
                <div className="group flex h-full flex-col gap-6 rounded-[28px] border border-wax/[0.07] bg-ink p-6 transition-[border-color,translate] duration-500 ease-[var(--ease-honey)] hover:-translate-y-1 hover:border-honey/50 sm:p-7">
                  <IconTile d={[icons.home, icons.contract, icons.calendar, icons.report][i]} />
                  <span>
                    <h3 className="text-xl font-semibold leading-snug tracking-tight text-wax">{pt.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-wax/70">{pt.body}</p>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership */}
      <section aria-labelledby="team-title" className={`relative bg-comb ${band}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead id="team-title" eyebrow="Our team" title={team.title} intro={team.intro} />
          <ul className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2">
            {team.people.map((p) => (
              <li key={p.name} data-reveal>
                <div className="flex h-full flex-col gap-6 rounded-[28px] border border-wax/[0.07] bg-card p-6 sm:flex-row sm:items-center sm:p-8">
                  <span className="relative block h-28 w-28 flex-none overflow-hidden rounded-full bg-[radial-gradient(120%_100%_at_50%_100%,#5a4527_0%,#2a2620_55%,#171717_100%)] ring-2 ring-honey/40 ring-offset-4 ring-offset-card">
                    <Image src={p.photo} alt={`${p.name}, ${p.role}`} fill sizes="112px" className="object-cover object-top" />
                  </span>
                  <span>
                    <h3 className="display text-[clamp(1.4rem,2vw,1.8rem)] text-wax">{p.name}</h3>
                    <p className="mt-1.5 text-base font-medium text-honey">{p.role}</p>
                    <p className="mt-3 text-base leading-relaxed text-wax/75">{p.body}</p>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we do: the two services */}
      <section aria-labelledby="what-title" className={`relative bg-card ${band}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead id="what-title" eyebrow="Our services" title={services.title} intro={services.intro} />
          <div className="mt-8 md:mt-10">
            <ServiceLinks slugs={fmServices.map((s) => s.slug)} card="bg-ink" />
          </div>
        </div>
      </section>

      <Contact lines={cta.lines} body={cta.body} />
    </FmMotion>
  );
}
