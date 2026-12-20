// The two sides of the site. Shared components (header, footer, service pages, contact form…)
// take a division id and read their links and copy from here.

import {
  fmBase,
  fmContact,
  fmContactPath,
  fmDetails,
  fmFaqs,
  fmGroups,
  fmHome,
  fmLicence,
  fmServicePath,
  fmServices,
  fmServicesPage,
  fmUpcomingPath,
} from "./fm";
import {
  contactPage,
  contactPath,
  faqs as marketingFaqs,
  footerLinks,
  marketingBase,
  nav as marketingNav,
  servicePath,
  serviceDetails,
  serviceGroups,
  services,
  servicesPage,
  type Service,
  type ServiceDetail,
} from "./site";

export type DivisionId = "marketing" | "fm";

type Group = { id: string; title: string; intro: string; slugs: readonly string[]; items: readonly Service[] };
type Plan = { id: string; title: string; body: string; slugs: readonly string[] };
type Link = { label: string; href: string };
type NavItem = Link & { dropdown?: boolean };

export type FormSelect = {
  name: "service" | "budget" | "propertyType";
  label: string;
  /** First option, sent as an empty value. */
  empty: string;
  options: readonly string[];
  optional?: boolean;
  /** Take the full width of the form on tablet and desktop. */
  wide?: boolean;
};

export type Division = {
  id: DivisionId;
  /** "Marketing Solutions" / "FM Services" */
  name: string;
  /** "Marketing" / "FM Services" */
  short: string;
  /** One line under the name on the home page chooser and in the footer. */
  summary: string;
  base: string;
  servicesPath: string;
  aboutPath: string;
  contactPath: string;
  servicePath: (slug: string) => string;
  /** Contact link that pre-selects a service (or a popular combination) in the form. */
  contactHref: (opts?: { service?: string; plan?: string }) => string;
  services: readonly Service[];
  groups: readonly Group[];
  details: Record<string, ServiceDetail>;
  plans: readonly Plan[];
  nav: readonly NavItem[];
  /** Label of the main call-to-action button. */
  cta: string;
  /** Under the services dropdown. */
  menuNote: string;
  /** Next to the email address at the bottom of the mobile menu. */
  reachNote: string;
  /** "nine" — used in "See all nine services". */
  countWord: string;
  /** Added to every service page's meta description. */
  seoSuffix: string;
  /** Structured-data id of this side of the business. */
  orgId: string;
  faqs: readonly { q: string; a: string }[];
  finalCta: { lines: [string, string]; body: string };
  footer: {
    blurb: string;
    links: readonly Link[];
    note: string;
    tagline: string;
    /** Licensed activities, shown in the bottom line of the footer. */
    licence?: string;
  };
  form: {
    title: string;
    messageLabel: string;
    placeholder: string;
    selects: readonly FormSelect[];
    successNote: string;
    /** Ask for a company or brand name (optional field). */
    company: boolean;
    /** Phone number is required instead of optional. */
    phoneRequired?: boolean;
    /** Required free-text field for where the property is. */
    location?: { label: string; placeholder: string };
  };
  contact: { badge: string; headline: readonly string[]; highlight: string; body: string };
};

const withQuery = (path: string) => (opts: { service?: string; plan?: string } = {}) => {
  const q = new URLSearchParams();
  if (opts.service) q.set("service", opts.service);
  if (opts.plan) q.set("plan", opts.plan);
  const qs = q.toString();
  return qs ? `${path}?${qs}#contact-form` : `${path}#contact-form`;
};

export const marketing: Division = {
  id: "marketing",
  name: "Marketing Solutions",
  short: "Marketing",
  summary: "Ads, social media, branding, AI video and CRM automation, run online as one growth plan.",
  base: marketingBase,
  servicesPath: `${marketingBase}/services`,
  aboutPath: `${marketingBase}/about`,
  contactPath,
  servicePath,
  contactHref: withQuery(contactPath),
  services,
  groups: serviceGroups,
  details: serviceDetails,
  plans: servicesPage.combos.items,
  nav: marketingNav,
  cta: "Start a project",
  menuNote: "Not sure what you need? Tell us your goals and we'll recommend a plan.",
  reachNote: "100% online. Email us at",
  countWord: "nine",
  seoSuffix: "Aura Hive is an online digital marketing agency.",
  orgId: `${marketingBase}#business`,
  faqs: marketingFaqs,
  finalCta: {
    lines: ["Let's build", "your hive."],
    body: "Tell us about your brand and your goals. We'll review your ads, social pages and CRM, and send a short plan with a clear proposal.",
  },
  footer: {
    blurb: "Online digital marketing agency. Ads, social media, brand, AI video and CRM automation for growing brands.",
    links: footerLinks.company,
    note: "We're 100% online, with no shop or office. We work with you over video calls, WhatsApp and email.",
    tagline: "Digital marketing, delivered online",
  },
  form: {
    title: "Tell us about your project",
    messageLabel: "Your goals",
    placeholder: "For example: we want more enquiries from Instagram and faster replies on WhatsApp.",
    selects: [
      { name: "service", label: "What do you need help with?", empty: "Not sure yet", options: services.map((s) => s.title) },
      {
        name: "budget",
        label: "Monthly marketing budget",
        empty: "Prefer not to say",
        optional: true,
        options: ["Under AED 10,000", "AED 10,000 to 30,000", "AED 30,000 to 75,000", "Over AED 75,000"],
      },
    ],
    successNote: "While you wait, you can read more about how we work.",
    company: true,
  },
  contact: { badge: contactPage.badge, ...contactPage.hero },
};

export const fm: Division = {
  id: "fm",
  name: "FM Services",
  short: "FM Services",
  summary: "Landscape care and maintenance, and residential property care, with clear schedules and reliable follow-up.",
  base: fmBase,
  servicesPath: `${fmBase}/services`,
  aboutPath: `${fmBase}/about`,
  contactPath: fmContactPath,
  servicePath: fmServicePath,
  contactHref: withQuery(fmContactPath),
  services: fmServices,
  groups: fmGroups,
  details: fmDetails,
  plans: fmServicesPage.combos.items,
  nav: [
    { label: "Services", href: `${fmBase}/services`, dropdown: true },
    { label: "About us", href: `${fmBase}/about` },
    { label: "How we work", href: `${fmBase}#process` },
    { label: "Contact us", href: fmContactPath },
    { label: "Upcoming services", href: fmUpcomingPath },
  ],
  cta: "Request a quote",
  menuNote: "Not sure what you need? Tell us about your property and we'll arrange a site visit.",
  reachNote: "We visit before we quote. Email us at",
  countWord: "our",
  seoSuffix: "Aura Hive provides landscape care and maintenance and residential property care.",
  orgId: `${fmBase}#business`,
  faqs: fmFaqs,
  finalCta: { lines: fmHome.cta.lines, body: fmHome.cta.body },
  footer: {
    blurb: "Landscape care and maintenance, and residential property care for homes, communities and residential developments.",
    links: [
      { label: "FM Services home", href: fmBase },
      { label: "About us", href: `${fmBase}/about` },
      { label: "All services", href: `${fmBase}/services` },
      { label: "How we work", href: `${fmBase}#process` },
      { label: "Upcoming services", href: fmUpcomingPath },
      { label: "Request a quote", href: fmContactPath },
    ],
    note: "Scheduled visits, trained teams and a report after each visit, with one point of contact for your property.",
    tagline: "Property and Landscape Care",
    licence: fmLicence,
  },
  form: {
    title: "Request a quote",
    messageLabel: "What do you need?",
    placeholder: "For example: a villa with a front and back garden. We'd like a monthly plan for lawn care and planting.",
    selects: [
      {
        name: "propertyType",
        label: "Property type",
        empty: "Choose one",
        optional: true,
        options: ["Villa", "Apartment", "Community", "Other"],
      },
      {
        name: "service",
        label: "Service",
        empty: "Not sure yet",
        options: [...fmServices.map((s) => s.title), "Both"],
      },
    ],
    successNote: "We'll be in touch to arrange a site visit. While you wait, you can read more about our services.",
    company: false,
    phoneRequired: true,
    location: { label: "Location", placeholder: "Area and city" },
  },
  contact: { badge: fmContact.badge, ...fmContact.hero },
};

export const divisions = { marketing, fm } as const;

export const getDivision = (id: DivisionId) => divisions[id];

/** The group a service belongs to. */
export const groupOfIn = (d: Division, slug: string) => d.groups.find((g) => g.slugs.includes(slug))!;

const isUnder = (pathname: string, base: string) => pathname === base || pathname.startsWith(`${base}/`);

/** Which side a path belongs to (undefined on the home page, where visitors choose). */
export const divisionFromPath = (pathname: string): DivisionId | undefined =>
  isUnder(pathname, fmBase) ? "fm" : isUnder(pathname, marketingBase) ? "marketing" : undefined;
