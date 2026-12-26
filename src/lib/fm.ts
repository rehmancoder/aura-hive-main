// Copy for the FM Services side of the site. Paths all live under /fm.
//
// Only the two licensed activities are offered here:
//   Landscape care and maintenance service activities (8130)  -> Landscape Care and Maintenance
//   Residential Property Care Services (8130.96)              -> Residential Property Care
// Everything else is listed on /fm/upcoming-services as "not available yet", with no pages of its own.

import type { Service, ServiceDetail } from "./site";

export const fmBase = "/fm";
export const fmServicePath = (slug: string) => `${fmBase}/services/${slug}`;
export const fmContactPath = `${fmBase}/contact`;
export const fmUpcomingPath = `${fmBase}/upcoming-services`;

/** Shown in the FM footer on every page. */
export const fmLicence =
  "Aura Hive Creative Solutions L.L.C. Licensed activities: Landscape care and maintenance service activities (8130); Residential Property Care Services (8130.96).";

/**
 * Areas we cover, e.g. "Dubai, Sharjah and Ajman". Leave empty to hide the
 * "What areas do you serve?" question until the client confirms them.
 */
export const serviceAreas = "";

/* ------------------------------------------------------------------ */
/* The two services                                                    */
/* ------------------------------------------------------------------ */

export const fmServices = [
  {
    slug: "landscape-care",
    title: "Landscape Care and Maintenance",
    short: "Gardens, lawns, plants and outdoor areas, cared for on a schedule",
    body: "Regular care for gardens, lawns, plants and outdoor areas, so your grounds look good in every season.",
    tags: ["Lawns", "Planting", "Irrigation"],
    word: "Garden",
    includes: [
      "Lawn care: mowing, edging, feeding, reseeding",
      "Plant care: pruning, trimming, planting",
      "Irrigation checks and basic repairs",
      "Seasonal clean-ups and mulching",
      "Pest and disease watch",
      "Green waste removal and tidy-up",
      "Communal gardens, entrances, pathways",
    ],
    image: "/images/consultancy/photos/lawn.webp",
    alt: "Two gardeners mowing and trimming a residential lawn",
    explore: "Explore landscape care",
  },
  {
    slug: "property-care",
    title: "Residential Property Care",
    short: "Day-to-day care for homes, with one dependable contact",
    body: "Day-to-day care for homes and residential properties, so owners have one dependable contact.",
    tags: ["Villas", "Apartments", "Communities"],
    word: "Home",
    includes: [
      "Regular property checks and condition reports",
      "Cleaning and tidy-up of common and private areas",
      "Minor repairs and upkeep requests",
      "Care of vacant properties",
      "Coordination with approved trades",
      "Move-in and move-out preparation",
      "Seasonal checks and preparation",
    ],
    image: "/images/consultancy/hero-care.webp",
    alt: "A worker in boots and gloves pressure-washing a garden patio",
    explore: "Explore property care",
  },
] as const satisfies readonly (Service & { image: string; alt: string; explore: string })[];

export type FmSlug = (typeof fmServices)[number]["slug"];

/** One group for the navigation and the services page. */
export const fmGroups = [
  {
    id: "property-and-landscape-care",
    title: "Property and landscape care",
    intro: "Gardens, grounds and homes kept clean, safe and presentable, with clear schedules and reliable follow-up.",
    slugs: ["landscape-care", "property-care"],
  },
].map((g) => ({ ...g, items: g.slugs.map((s) => fmServices.find((x) => x.slug === s)!) }));

export const fmGroupOf = (slug: string) => fmGroups.find((g) => g.slugs.includes(slug))!;

/** How each service can be booked. */
export const fmBookingOptions = [
  { id: "one-off", title: "One-off visit", body: "A single visit for a clean-up, a check or a specific job." },
  { id: "monthly", title: "Monthly plan", body: "Scheduled visits every month, with a report after each one." },
  { id: "annual", title: "Annual contract", body: "Year-round care on an agreed schedule, for homes, communities and developments." },
] as const;

/** Request → Visit → Quote → Service. Used on the home page, the service pages and the contact page. */
export const fmProcess = [
  { title: "Request", body: "Tell us about your property and what you need." },
  { title: "Visit", body: "We inspect the site and agree the scope." },
  { title: "Quote", body: "You receive a clear written quote and schedule." },
  { title: "Service", body: "We carry out the work and report back after each visit." },
] as const;

export const fmWhy = [
  "Clear scope and schedule before work starts",
  "Trained, supervised teams",
  "Regular reports and quick follow-up",
  "One point of contact",
] as const;

export const fmWhoWeServe = [
  "Homeowners",
  "Landlords and property owners",
  "Villa and apartment communities",
  "Residential developments",
] as const;

/* ------------------------------------------------------------------ */
/* Upcoming services: listed on /fm/upcoming-services only              */
/* ------------------------------------------------------------------ */

/**
 * Not offered yet. They have no pages and can't be chosen in the enquiry form.
 * To open one: once it is licensed, give it full copy and move it into fmServices.
 */
export const fmUpcomingServices = [
  { slug: "fm-operating-model", title: "FM operating model", short: "In-house, bundled or integrated: the right model per site" },
  { slug: "scope-sla-kpi-design", title: "Scope, SLA and KPI design", short: "Contract-ready specifications, service levels and penalties" },
  { slug: "tendering-and-selection", title: "Tendering and selection", short: "Bid packs, technical evaluation and commercial comparison" },
  { slug: "mobilisation-and-handover", title: "Mobilisation and handover", short: "Asset surveys, snagging, staffing plans and day-one readiness" },
  { slug: "monitoring-and-audit", title: "Monitoring and audit", short: "Monthly audits, mystery inspections and KPI scoring" },
  { slug: "hse-and-fire-safety", title: "HSE and fire safety", short: "Permits, inspections, drills and corrective actions" },
  { slug: "energy-and-sustainability", title: "Energy and sustainability", short: "Baselines, audits and savings plans tied to ESG targets" },
  { slug: "asset-management", title: "Asset management", short: "Asset registers, planned maintenance and lifecycle costing" },
  { slug: "iso-and-ims-readiness", title: "Quality, ISO and IMS readiness", short: "One integrated system for ISO 41001, 9001, 14001, 45001 and more" },
  { slug: "guest-satisfaction", title: "Hospitality guest satisfaction", short: "Voice of the guest, service standards and mystery stays" },
  { slug: "wellness-and-experience", title: "Wellness and experience", short: "Spa, fitness and healthy-stay programmes" },
  { slug: "outsourced-management", title: "Outsourced management", short: "Your FM function and contractors, managed for you" },
] as const;

export const fmUpcomingGroups = [
  {
    id: "fm-strategy",
    title: "FM strategy and contracts",
    slugs: ["fm-operating-model", "scope-sla-kpi-design", "tendering-and-selection", "outsourced-management"],
  },
  {
    id: "audit-and-compliance",
    title: "Audit and compliance",
    slugs: ["mobilisation-and-handover", "monitoring-and-audit", "hse-and-fire-safety"],
  },
  {
    id: "assets-and-iso",
    title: "Assets, energy and ISO",
    slugs: ["energy-and-sustainability", "asset-management", "iso-and-ims-readiness"],
  },
  {
    id: "hospitality-and-wellness",
    title: "Hospitality and wellness",
    slugs: ["guest-satisfaction", "wellness-and-experience"],
  },
].map((g) => ({ ...g, items: g.slugs.map((s) => fmUpcomingServices.find((x) => x.slug === s)!) }));

export const fmUpcomingPage = {
  title: "Upcoming Services",
  description:
    "Services Aura Hive plans to add in future. They are not available yet. Today we offer landscape care and maintenance and residential property care.",
  hero: {
    headline: ["More", "services,", "coming", "soon."],
    body: "These services are not available yet. Today we offer landscape care and maintenance and residential property care. Email us if you'd like to hear when one of these opens.",
  },
  note: "Not available to book yet",
} as const;

/* ------------------------------------------------------------------ */
/* Home page (/fm)                                                     */
/* ------------------------------------------------------------------ */

export const fmHome = {
  seoTitle: "Landscape Care and Property Care | Aura Hive FM Services",
  description:
    "Landscape care and maintenance and residential property care from Aura Hive: clean, safe, well-kept homes and gardens, with clear schedules and reports.",
  hero: {
    eyebrow: "Property and Landscape Care",
    body: "Aura Hive provides landscape care and maintenance and residential property care. We keep gardens, grounds and homes clean, safe and presentable, with clear schedules and reliable follow-up.",
  },
  marquee: [
    "Lawn care",
    "Pruning and planting",
    "Irrigation checks",
    "Seasonal clean-ups",
    "Property checks",
    "Vacant property care",
    "Move-in and move-out",
    "One point of contact",
  ],
  cta: {
    lines: ["Request", "a quote."] as [string, string],
    body: "Tell us about your property and what you need. We'll arrange a site visit, agree the scope and send you a clear written quote and schedule.",
  },
} as const;

const faqSingleVisit = { q: "Can I book a single visit?", a: "Yes. One-off visits and ongoing plans are both available." };
const faqQuote = { q: "How do I get a quote?", a: "Send the enquiry form and we will arrange a site visit." };

export const fmFaqs = [
  ...(serviceAreas ? [{ q: "What areas do you serve?", a: serviceAreas }] : []),
  faqSingleVisit,
  faqQuote,
  { q: "Do you work with communities and landlords?", a: "Yes, with homeowners, landlords and multi-unit properties." },
  {
    q: "Can I book both services together?",
    a: "Yes. Choose both on the enquiry form and we'll quote for landscape care and property care together, with one point of contact.",
  },
];

/* ------------------------------------------------------------------ */
/* About page                                                          */
/* ------------------------------------------------------------------ */

export const fmAbout = {
  title: "About Our Landscape and Property Care Team",
  description:
    "Meet Aura Hive FM Services: landscape care and residential property care for homeowners, landlords, communities and residential developments.",
  hero: {
    headline: ["Well-kept", "homes", "and", "green", "spaces."],
    highlight: "homes",
    body: "Aura Hive Creative Solutions L.L.C. looks after gardens, grounds and homes for homeowners, landlords, villa and apartment communities and residential developments, with clear schedules and reliable follow-up.",
  },
  chips: [
    { label: "Ways to book", value: "One-off visit" },
    { label: "Ways to book", value: "Monthly plan" },
    { label: "Ways to book", value: "Annual contract" },
    { label: "After each visit", value: "A report back to you" },
  ],
  marquee: ["Clean", "Safe", "Presentable", "Scheduled", "Reported", "Reliable"],
  name: {
    title: "What Aura Hive means for your property",
    parts: [
      {
        word: "Aura",
        body: "The feeling you get when you come home or walk through the garden: clean, safe and cared for. It comes from small jobs done right, visit after visit.",
      },
      {
        word: "Hive",
        body: "Many hands working as one. Our landscape and property care teams share one schedule, one report and one point of contact for your property.",
      },
    ],
  },
  mission: {
    label: "Our mission",
    lines: ["To keep every home", "and green space we look after", "clean, safe", "and presentable."],
  },
  values: {
    title: "Why owners choose us",
    intro: "Three principles, like the three bars in our logo. The one in the middle carries the most weight.",
    items: [
      {
        title: "Clear scope and schedule",
        body: "We visit first and agree the scope. You get a written quote and schedule before any work starts.",
      },
      {
        title: "Trained, supervised teams",
        body: "Our teams follow a clear plan, so the result stays consistent from one visit to the next.",
      },
      {
        title: "One point of contact",
        body: "One person to call for your garden and your home, with regular reports and quick follow-up.",
      },
    ],
  },
  online: {
    badge: "How we work",
    title: "From first visit to regular care",
    intro: "Every property is different, so we start on site. After that, the work runs to a schedule you agreed, and you hear from us after every visit.",
    points: [
      { title: "We visit before we quote", body: "We inspect the site and agree the scope with you, so the quote matches what your property needs." },
      { title: "A clear written quote", body: "You receive a written quote and schedule before any work starts." },
      { title: "Scheduled visits", body: "Book a one-off visit, a monthly plan or an annual contract." },
      { title: "A report after each visit", body: "Photo reports for landscape care and written reports for property care, with quick follow-up on anything we find." },
    ],
  },
  team: {
    title: "Our leadership",
    intro: "The people who run Aura Hive Creative Solutions L.L.C.",
    people: [
      {
        name: "Muhammad Shareef",
        role: "Chief Executive, Management and Investment",
        photo: "/images/consultancy/team/muhammad-shareef.webp",
        body: "Leads company management and investment direction: business planning, operational priorities and growth.",
      },
      {
        name: "Sana Akhtar",
        role: "Chief Executive, Technical and AI Teams",
        photo: "/images/consultancy/team/sana-akhtar-portrait.webp",
        body: "Leads the technical and AI teams, and applies technology to practical business needs.",
      },
    ],
  },
  services: {
    title: "What we do",
    intro: "Two services: landscape care and maintenance, and residential property care. Book one or both.",
  },
  cta: {
    lines: ["Let's look after", "your property."] as [string, string],
    body: "Tell us about your property and what you need. We'll arrange a site visit and send you a clear written quote.",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Services page                                                       */
/* ------------------------------------------------------------------ */

export const fmServicesPage = {
  title: "Landscape and Property Care Services",
  description:
    "Aura Hive FM Services: landscape care and maintenance, and residential property care for homeowners, landlords, communities and developments.",
  hero: {
    headline: ["Two", "services.", "Well-kept", "homes", "and", "green", "spaces."],
    body: "Landscape care and maintenance, and residential property care. Book a one-off visit, a monthly plan or an annual contract.",
  },
  /** Used by contact links like /fm/contact?plan=both (not shown as a section). */
  combos: {
    title: "Popular starting points",
    intro: "Book one service, or both together with one point of contact.",
    items: [
      {
        id: "both",
        title: "Landscape and property care together",
        body: "Garden and home looked after together, with one point of contact.",
        slugs: ["landscape-care", "property-care"],
      },
    ],
  },
  booking: {
    title: "Three ways to book",
    intro: "Start with a single visit, or set up regular care on a monthly plan or an annual contract.",
  },
  faqs: [faqSingleVisit, faqQuote, { q: "Can I book just one service?", a: "Yes. Each service can be booked on its own, or both together with one point of contact." }],
  cta: {
    lines: ["Not sure which", "you need?"] as [string, string],
    body: "Tell us about your property. We'll arrange a site visit and recommend the right service and schedule.",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Individual service pages                                            */
/* ------------------------------------------------------------------ */

export const fmDetails: Record<FmSlug, ServiceDetail> = {
  "landscape-care": {
    seoTitle: "Landscape Care and Garden Maintenance",
    seoDescription:
      "Regular landscape care for gardens, lawns, planting and outdoor areas: scheduled visits, trained crews and a photo report after each visit.",
    headline: "Landscape care that keeps your outdoor spaces healthy and welcoming.",
    intro:
      "We look after gardens, lawns, planting and outdoor areas on a regular schedule. Our crews follow a clear plan, so the result stays consistent from one visit to the next.",
    shape: "leaf",
    steps: fmProcess,
    waysToBook: fmBookingOptions.map((o) => o.title),
    promise: "Scheduled visits, trained crews, photo reports after each visit, one contact person.",
    quoteCta: "Request a landscape quote",
    includedTitle: "What we cover",
    faqs: [
      faqSingleVisit,
      faqQuote,
      { q: "Do you look after communal gardens?", a: "Yes. We look after communal gardens, entrances and pathways as well as private gardens." },
    ],
  },
  "property-care": {
    seoTitle: "Residential Property Care and Upkeep",
    seoDescription:
      "Residential property care for owners and landlords: routine checks, day-to-day upkeep and written reports that keep your home clean, safe and in order.",
    headline: "One dependable team for the everyday care of your home.",
    intro:
      "We look after residential properties so owners and landlords do not have to. From routine checks to day-to-day upkeep, we keep your property clean, safe and in good order.",
    shape: "tower",
    steps: fmProcess,
    waysToBook: fmBookingOptions.map((o) => o.title),
    promise: "Scheduled visits, written reports, quick response, one contact for the whole property.",
    quoteCta: "Request a property care quote",
    includedTitle: "What we cover",
    faqs: [
      faqSingleVisit,
      faqQuote,
      { q: "Can you look after a vacant property?", a: "Yes. Care of vacant properties is part of the service, with regular checks and condition reports." },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Contact page                                                        */
/* ------------------------------------------------------------------ */

export const fmContact = {
  title: "Request a Landscape or Property Care Quote",
  description:
    "Request a quote for landscape care and maintenance or residential property care. Tell us about your property and we'll arrange a site visit.",
  hero: {
    headline: ["Let's", "look", "after", "your", "property."],
    highlight: "property.",
    body: "Tell us about your property and what you need. We'll arrange a site visit, agree the scope and send you a clear written quote and schedule.",
  },
  badge: "We visit before we quote",
  steps: fmProcess,
  faqs: [
    faqQuote,
    faqSingleVisit,
    { q: "Do you work with communities and landlords?", a: "Yes, with homeowners, landlords and multi-unit properties." },
  ],
} as const;
