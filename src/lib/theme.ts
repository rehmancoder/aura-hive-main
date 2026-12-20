// FM Services (/fm) uses the white theme; Marketing and the home page stay dark.

export type Theme = "light" | "dark";

export const themeForPath = (pathname: string): Theme =>
  pathname === "/fm" || pathname.startsWith("/fm/") ? "light" : "dark";

/** Runs before the first paint (root layout), so an FM page never flashes dark on load. */
export const themeScript = `var p=location.pathname;document.documentElement.dataset.theme=p==="/fm"||p.indexOf("/fm/")===0?"light":"dark"`;
