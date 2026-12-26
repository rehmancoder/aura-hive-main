import Link from "next/link";
import { LogoMark } from "./Logo";
import { SocialIcons } from "./shared/SocialIcons";
import { site } from "@/lib/site";
import { divisions, getDivision, type DivisionId } from "@/lib/divisions";

// The year of the latest deploy (set in next.config.ts), so the copyright line moves on by itself.
const year = new Date(process.env.BUILD_DATE ?? Date.now()).getFullYear();

/** Site footer. With a division it lists that side's services; on the home page it lists both sides. */
export function Footer({ division }: { division?: DivisionId }) {
  const d = division ? getDivision(division) : null;
  const other = d ? Object.values(divisions).find((x) => x.id !== d.id)! : null;

  return (
    <footer className="relative z-10 overflow-hidden border-t border-wax/10 bg-ink pt-16 text-wax/70 md:pt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.5fr_1.3fr_1fr_1fr] lg:gap-10">
        <div>
          <Link href={d ? d.base : "/"} className="flex w-fit items-center gap-3">
            <LogoMark className="h-8 w-auto text-honey" />
            <span className="flex flex-col leading-none">
              <span className="text-xl font-semibold text-wax">{site.name}</span>
              <span className="mt-1 text-[13px] font-medium uppercase leading-none tracking-[0.1em] text-honey">
                {d ? d.name : "Creative Solutions"}
              </span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed">
            {d ? d.footer.blurb : "Two teams under one name: Marketing Solutions and FM Services."}
          </p>
          {d ? (
            <Link
              href={d.contactHref()}
              className="mt-6 inline-block rounded-full border border-honey/50 px-5 py-2.5 text-[15px] font-medium text-honey transition-colors hover:bg-honey hover:text-ink"
            >
              {d.cta}
            </Link>
          ) : null}
        </div>

        {d ? (
          <>
            <nav aria-labelledby="footer-services">
              <h2 id="footer-services" className="text-[15px] font-semibold text-wax">
                Services
              </h2>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {d.services.map((s) => (
                  <li key={s.slug}>
                    <Link href={d.servicePath(s.slug)} className="transition-colors hover:text-honey">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-company">
              <h2 id="footer-company" className="text-[15px] font-semibold text-wax">
                Company
              </h2>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {d.footer.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-honey">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {other ? (
                <Link
                  href={other.base}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-wax/15 px-4 py-2 text-sm font-medium text-wax transition-colors hover:border-honey hover:text-honey"
                >
                  Go to {other.name}
                </Link>
              ) : null}
            </nav>
          </>
        ) : (
          Object.values(divisions).map((x) => (
            <nav key={x.id} aria-labelledby={`footer-${x.id}`}>
              <h2 id={`footer-${x.id}`} className="text-[15px] font-semibold text-wax">
                <Link href={x.base} className="transition-colors hover:text-honey">
                  {x.name}
                </Link>
              </h2>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {x.footer.links.slice(1).map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-honey">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))
        )}

        <div>
          <h2 className="text-[15px] font-semibold text-wax">Connect</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            <li className="select-all break-all">{site.email}</li>
          </ul>
          <SocialIcons
            className="mt-5 gap-2.5"
            linkClassName="flex h-10 w-10 items-center justify-center rounded-full border border-wax/15 text-wax/80 transition-colors hover:border-honey hover:text-honey"
          />
          {d ? <p className="mt-6 max-w-[16rem] text-sm leading-relaxed text-wax/65">{d.footer.note}</p> : null}
        </div>
      </div>

      {/* Oversized wordmark that bleeds off the bottom edge. FM Services goes without it. */}
      {d?.id === "fm" ? null : (
        <p
          aria-hidden
          data-allow-overflow
          className="display mt-16 select-none whitespace-nowrap text-center text-[16vw] leading-[0.75] text-comb"
        >
          Aura Hive
        </p>
      )}
      <div className={`mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-[13px] text-wax/65 sm:flex-row sm:justify-between sm:px-8 ${d?.id === "fm" ? "mt-10 md:mt-14" : ""}`}>
        <span>© {year} {site.legalName}. All rights reserved.</span>
        <span>{d ? d.footer.tagline : "Marketing Solutions and FM Services"}</span>
      </div>
      {d?.footer.licence ? (
        <p className="mx-auto max-w-7xl border-t border-wax/10 px-5 py-5 text-[13px] leading-relaxed text-wax/65 sm:px-8">{d.footer.licence}</p>
      ) : null}
    </footer>
  );
}
