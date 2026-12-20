"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import { themeForPath } from "@/lib/theme";
import { prefersReducedMotion } from "@/lib/motion";

type ViewTransitionDocument = Document & { activeViewTransition?: ViewTransition | null };

/**
 * FM Services pages use the light theme, everything else stays dark. On a full page load the
 * inline script in the root layout sets `data-theme` before the first paint; on client navigations
 * this swaps it in the same commit as the new page.
 *
 * Link navigations between sides already run inside React's view transition (see SideTransition), so
 * the theme is set directly and lands in the same "new" snapshot as the content. Back/Forward
 * navigations get no view transition from React, so there the swap gets its own cross-fade.
 */
export function ThemeSync() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const html = document.documentElement;
    const next = themeForPath(pathname);
    if (html.dataset.theme === next) return;
    const apply = () => {
      html.dataset.theme = next;
    };
    const doc = document as ViewTransitionDocument;
    // Browsers that can't tell us whether a transition is running: set it directly (never interrupt React's).
    const canTell = "activeViewTransition" in doc;
    if (doc.activeViewTransition || !canTell || typeof doc.startViewTransition !== "function" || prefersReducedMotion()) {
      apply();
    } else {
      doc.startViewTransition(apply);
    }
  }, [pathname]);

  return null;
}
