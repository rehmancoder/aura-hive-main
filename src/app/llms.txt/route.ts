import { divisions } from "@/lib/divisions";
import { fmLicence } from "@/lib/fm";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/env";

/**
 * /llms.txt: a plain-text summary of the company for AI assistants and answer engines (ChatGPT, Claude,
 * Perplexity, Gemini). Built from the same copy as the pages, so it stays in step with the site.
 * Format: https://llmstxt.org
 */
export function GET() {
  const sides = Object.values(divisions).map((d) => {
    const services = d.services
      .map((s) => `- [${s.title}](${siteUrl}${d.servicePath(s.slug)}): ${d.details[s.slug].seoDescription}`)
      .join("\n");
    const faqs = d.faqs.map((f) => `- **${f.q}** ${f.a}`).join("\n");
    return [
      `## ${d.name}`,
      "",
      d.summary,
      "",
      `- [${d.name} home](${siteUrl}${d.base})`,
      `- [All services](${siteUrl}${d.servicesPath})`,
      `- [About](${siteUrl}${d.aboutPath})`,
      `- [Contact](${siteUrl}${d.contactPath})`,
      "",
      `### ${d.name} services`,
      "",
      services,
      "",
      `### ${d.name}: common questions`,
      "",
      faqs,
    ].join("\n");
  });

  const body = [
    `# ${site.legalName}`,
    "",
    `> ${site.companyDescription}`,
    "",
    `${site.name} has two sides: Marketing Solutions, an online digital marketing agency, and FM Services, landscape care and residential property care. ${fmLicence}`,
    "",
    ...sides.flatMap((s) => [s, ""]),
    "## Contact",
    "",
    `- Email: ${site.email}`,
    `- Areas served: ${site.areaServed.join(", ")}`,
    ...Object.entries(site.socials).map(([name, url]) => `- ${name[0].toUpperCase()}${name.slice(1)}: ${url}`),
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
