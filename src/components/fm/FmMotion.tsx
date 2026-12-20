"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGsap } from "@/lib/motion";

/**
 * Scroll animations for the FM Services pages. The sections are server-rendered; this wrapper
 * only animates what they mark:
 *   data-reveal            rises and fades in when it scrolls into view ("left" / "right" slide in sideways)
 *   data-count="90"        counts up from 0 (the server HTML already shows the final number)
 *   data-bar               grows from the left
 *   data-row               table rows slide in one after another
 *   data-parallax          drifts slower than the page
 * Nothing runs for visitors who prefer reduced motion: the page is complete without it.
 */
export function FmMotion({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLElement>(null);

  useGsap(root, (el) => {
    const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));

    q("[data-reveal]").forEach((n) => {
      const dir = n.dataset.reveal;
      gsap.set(n, { opacity: 0, y: dir ? 0 : 44, x: dir === "left" ? -60 : dir === "right" ? 60 : 0 });
    });
    ScrollTrigger.batch(q("[data-reveal]"), {
      start: "top 90%",
      once: true,
      // clearProps hands the transform back to CSS afterwards, so hover lifts keep working.
      onEnter: (batch) =>
        gsap.to(batch, { opacity: 1, x: 0, y: 0, duration: 1.05, ease: "power3.out", stagger: 0.09, overwrite: true, clearProps: "transform" }),
    });

    q("[data-count]").forEach((n) => {
      const end = Number(n.dataset.count);
      const obj = { v: 0 };
      n.textContent = "0";
      gsap.to(obj, {
        v: end,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: { trigger: n, start: "top 92%", once: true },
        onUpdate: () => {
          n.textContent = String(Math.round(obj.v));
        },
      });
    });

    q("[data-bar]").forEach((n) => {
      gsap.fromTo(
        n,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: n, start: "top 94%", once: true } },
      );
    });

    const rows = q("[data-row]");
    if (rows.length) {
      gsap.from(rows, {
        x: 50,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.07,
        scrollTrigger: { trigger: rows[0], start: "top 88%", once: true },
      });
    }

    q("[data-parallax]").forEach((n) => {
      gsap.fromTo(
        n,
        { yPercent: -4 },
        { yPercent: 8, ease: "none", scrollTrigger: { trigger: n, start: "top top", end: "bottom top", scrub: true } },
      );
    });
  });

  return (
    // overflow-x-clip: elements waiting to slide in from the right must not widen the page on phones.
    <main ref={root} id="main" className={`overflow-x-clip ${className ?? ""}`}>
      {children}
    </main>
  );
}
