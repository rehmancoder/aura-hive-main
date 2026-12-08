import { socialLinks } from "@/lib/site";

type Network = (typeof socialLinks)[number]["id"];

/** Brand glyphs, drawn in the current text colour (24×24 grid). */
function Glyph({ id }: { id: Network }) {
  switch (id) {
    case "instagram":
      return (
        <g fill="none" stroke="currentColor" strokeWidth="1.9">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
        </g>
      );
    case "facebook":
      return (
        <path
          fill="currentColor"
          d="M9.2 21.5v-8.2H6.5V10h2.7V7.6c0-2.7 1.6-4.1 4-4.1 1.1 0 2.1.1 2.4.1v2.8h-1.6c-1.3 0-1.6.6-1.6 1.5V10h3.1l-.4 3.3h-2.7v8.2z"
        />
      );
    case "tiktok":
      return (
        <path
          fill="currentColor"
          d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
        />
      );
    case "youtube":
      // Rounded screen with the play triangle cut out of it.
      return (
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M21.6 7.2a2.5 2.5 0 0 0-1.77-1.77C18.27 5 12 5 12 5s-6.27 0-7.83.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.77 1.77C5.73 19 12 19 12 19s6.27 0 7.83-.43a2.5 2.5 0 0 0 1.77-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.2V8.8l5.4 3.2z"
        />
      );
  }
}

/**
 * Row of social icon links. Each link has an accessible name ("Aura Hive on Instagram"),
 * so screen readers still hear where it goes.
 */
export function SocialIcons({ className = "", linkClassName = "", iconClassName = "h-5 w-5" }: { className?: string; linkClassName?: string; iconClassName?: string }) {
  return (
    <ul className={`flex items-center ${className}`}>
      {socialLinks.map((s) => (
        <li key={s.id}>
          <a href={s.href} target="_blank" rel="noopener" aria-label={`Aura Hive on ${s.label}`} title={s.label} className={linkClassName}>
            <svg aria-hidden viewBox="0 0 24 24" className={iconClassName}>
              <Glyph id={s.id} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
