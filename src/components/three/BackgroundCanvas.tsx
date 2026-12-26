"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { themeForPath } from "@/lib/theme";
import type { SceneName } from "./scenes";
import type { ShapeName } from "./shapes";

// three.js loads only in the browser, after the page's HTML and copy are already on screen.
const Experience = dynamic(() => import("./Experience"), { ssr: false, loading: () => null });

/**
 * True once the page has loaded and the browser has a quiet moment. Building the 3D scene is heavy work;
 * waiting keeps it from delaying the first paint and the moment buttons and links respond. The canvas
 * fades in (globals.css), so starting a little later never shows as a pop.
 */
function useIdle() {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const hasIdle = "requestIdleCallback" in window;
    let handle = 0;
    const start = () => {
      // Fetch the 3D code now, so it's ready by the time the browser is idle.
      void import("./Experience");
      handle = hasIdle
        ? window.requestIdleCallback(() => setIdle(true), { timeout: 1500 })
        : window.setTimeout(() => setIdle(true), 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
    };
  }, []);
  return idle;
}

/**
 * Fixed 3D background for a page. Pick the page's particle scene from scenes.ts,
 * or pass `shape` for a service page built around one particle shape.
 */
export function BackgroundCanvas({ scene = "home", shape }: { scene?: SceneName; shape?: ShapeName }) {
  // FM Services pages are white: the swarm switches to darker gold drawn without glow.
  const light = themeForPath(usePathname()) === "light";
  const idle = useIdle();
  return (
    <div aria-hidden className="bg-canvas pointer-events-none fixed inset-0 z-0">
      {idle ? <Experience scene={scene} shape={shape} light={light} /> : null}
    </div>
  );
}
