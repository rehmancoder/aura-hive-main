"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";
import { divisionFromPath } from "@/lib/divisions";

const sideOf = (pathname: string) => divisionFromPath(pathname) ?? "home";

/**
 * Moving between Marketing (dark) and FM Services (light), or to and from the home page chooser,
 * plays one smooth view transition: the old side fades and softens away while the new side rises in.
 * The key changes only when the side changes, so ordinary page-to-page links inside a side are untouched.
 * The colour theme flips in the same commit (see ThemeSync), so content, header and background all
 * cross-fade together instead of the content jumping first and the colours following.
 */
export function SideTransition({ children }: { children: ReactNode }) {
  const side = sideOf(usePathname());
  return (
    <ViewTransition key={side} enter="side-in" exit="side-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
