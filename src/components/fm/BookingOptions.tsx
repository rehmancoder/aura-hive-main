"use client";

import Link from "next/link";
import { useRef } from "react";
import { fm } from "@/lib/divisions";
import { fmBookingOptions } from "@/lib/fm";
import { gsap, useGsap } from "@/lib/motion";
import { TiltCard } from "../motion/TiltCard";

/** The three ways to book an FM service, as cards that rise in a staggered wave. */
export function BookingOptions({ title, intro, id = "booking", stage }: { title: string; intro: string; id?: string; stage?: number }) {
  const root = useRef<HTMLElement>(null);

  useGsap(root, (el) => {
    gsap.from(el.querySelectorAll("[data-option]"), {
      y: 80,
      rotateX: -22,
      opacity: 0,
      duration: 1.1,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: { trigger: el.querySelector("[data-options]"), start: "top 85%" },
    });
  });

  return (
    <section ref={root} id={id} data-stage={stage} aria-labelledby={`${id}-title`} className="relative scroll-mt-16 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id={`${id}-title`} className="display max-w-3xl text-[clamp(1.68rem,3.78vw,3.51rem)] text-wax">
            {title}
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-wax/70 sm:text-lg">{intro}</p>
        </div>

        <ul data-options className="mt-12 grid gap-4 [perspective:1400px] md:mt-20 md:grid-cols-3 lg:gap-5">
          {fmBookingOptions.map((o, i) => (
            <li key={o.id} data-option className={i === 1 ? "md:translate-y-10" : ""}>
              <TiltCard
                className={`h-full rounded-[24px] border p-6 backdrop-blur-md sm:p-7 md:rounded-[28px] ${
                  i === 1 ? "border-honey/40 bg-honey/[0.08]" : "border-wax/10 bg-comb/55"
                }`}
                innerClassName="flex h-full min-h-[15rem] flex-col justify-between gap-8"
              >
                <span className="text-sm font-medium text-honey">Option {String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-[clamp(1.38rem,1.84vw,1.76rem)] text-wax">{o.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-wax/75">{o.body}</p>
                </div>
              </TiltCard>
            </li>
          ))}
        </ul>

        <Link
          href={fm.contactHref()}
          className="mt-14 inline-block text-base font-semibold text-wax underline decoration-honey/60 underline-offset-[6px] transition-colors hover:text-honey lg:mt-20"
        >
          Not sure which fits? Request a quote and we&apos;ll advise after the site visit
        </Link>
      </div>
    </section>
  );
}
