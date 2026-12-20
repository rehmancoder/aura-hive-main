# Aura Hive website

Website for Aura Hive Creative Solutions L.L.C. The home page lets visitors choose one of two sides:

- **Marketing Solutions** (`/marketing`): online digital marketing agency. Google Ads, Meta Ads, advertising, social media management, brand building, digital marketing, AI video creation, CRM AI automation and CRM management.
- **FM Services** (`/fm`): the two licensed activities only. Landscape Care and Maintenance (activity 8130) and Residential Property Care (activity 8130.96). Other services are listed as "coming soon" on `/fm/upcoming-services`, with no pages of their own and no place in the enquiry form.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4, three.js (React Three Fiber), GSAP ScrollTrigger and Lenis smooth scroll. Ready to deploy on Vercel.

## Pages

| Page | Marketing | FM Services |
|---|---|---|
| Choose a side | `/` | `/` |
| Home | `/marketing` | `/fm` |
| About us | `/marketing/about` | `/fm/about` |
| Services | `/marketing/services` | `/fm/services` |
| Service pages | `/marketing/services/[slug]` (9) | `/fm/services/landscape-care`, `/fm/services/property-care` |
| Upcoming services | | `/fm/upcoming-services` (not indexed by search engines) |
| How we work | `/marketing#process` | `/fm#process` |
| Contact us | `/marketing/contact` | `/fm/contact` |

The old addresses (`/about`, `/services`, `/services/[slug]`, `/contact`) permanently redirect to their `/marketing/...` versions (`next.config.ts`), so existing links and search results keep working. Every old `/consultancy/...` address sends a 301 to its `/fm/...` page; removed consultancy service pages go to `/fm/services`.

Any address that doesn't exist shows a branded "page not found" screen (`src/app/not-found.tsx`) with a real 404 status. For service pages, `src/proxy.ts` checks the slug against each side's service list, so a new service page works as soon as it's added there.

### Buttons and the contact forms

Each side has its own contact form with its own services dropdown. Every main button opens that side's form (`/marketing/contact#contact-form` or `/fm/contact#contact-form`). Some buttons also fill in the form:

- Service pages link to `?service=<slug>`, which pre-selects that service.
- "Popular starting points" link to `?plan=<id>`, which writes the chosen combination into the message.

The FM Services form is a quote request: name, email, phone (required), location (required), property type (villa, apartment, community, other), service (landscape care, property care or both) and a message. Enquiry emails say which side they came from.

Use `getDivision("fm").contactHref({ service: "landscape-care" })` from `src/lib/divisions.ts` to build these links in new pages.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project**, import the repository and keep the detected settings (Framework: Next.js, Build command: `next build`). Node.js 22 is picked up from `package.json`.
3. In **Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL` (optional): the live domain, `https://aura-hive.com` (without a trailing slash). If you skip it, `https://aura-hive.com` is used anyway (set in `src/lib/env.ts`).
   - Contact form delivery: nothing needed. Enquiries go to Formspree (`https://formspree.io/f/mnpvnlar`, set in `src/app/actions.ts`), which emails them to the inbox set up in your Formspree account. Set `FORMSPREE_ENDPOINT` only to use a different form. Optional extras:
     - **Email (Resend):** `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (your inbox) and `CONTACT_FROM_EMAIL` (a sender on a domain verified in Resend). Sign up free at resend.com and verify your domain.
     - **Webhook:** `CONTACT_WEBHOOK_URL` from Zapier, Make or n8n, to forward enquiries to WhatsApp, HubSpot, Google Sheets and so on.
   - If every delivery method is turned off, the live form shows visitors your email address instead, so no enquiry is lost. See `.env.example`.
4. Deploy. Then add your domain under **Settings → Domains**, and redeploy after setting `NEXT_PUBLIC_SITE_URL`.
5. In Google Search Console, add the domain and submit `https://your-domain/sitemap.xml`.

Already handled for Vercel:

- Only the **production** deployment can be indexed. Preview deployments send `noindex` and a `Disallow: /` robots.txt, so test links never appear in Google.
- Canonical URLs, Open Graph, sitemap and structured data use your domain automatically.
- Security headers (`next.config.ts`), image optimisation (AVIF/WebP) and caching for `/images`.
- Every page is pre-rendered as static HTML, so it is served from Vercel's CDN.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## The 3D scroll story

One fixed WebGL canvas sits behind each page (`src/components/three/Experience.tsx`). As you scroll, gold particles (9,000 on desktop, 4,200 on phones) morph between shapes. Each page has its own scene in `scenes.ts`; add a page with `<BackgroundCanvas scene="about" />` and mark its sections `data-stage="1"`, `"2"`…

- Choose a side (`/`): the solid gold logo between the two doors.
- Marketing home: logo bars over a hexagon floor → hive sphere → signal wave → growth columns → dust → logo.
- FM Services home: a skyline of towers → leaf → hive sphere → signal wave → dust → logo.
- Services pages: one shape per service group (marketing: target, play button, network; FM Services: leaf, tower, then the logo).
- Service pages: each has its own hero shape, set by `shape` in the service details (FM Services uses leaf and tower).
- About: halo → honeycomb → logo bars → globe → logo. Contact: chat bubble → dust → logo.

Rendering pauses for visitors who prefer reduced motion, and all text is server-rendered for SEO.

## Navigation

- The header follows the address: on `/` it shows only the logo; on each side it shows that side's menu, a Marketing / FM Services switch (large screens, the mobile menu and the footer) and that side's main button.
- Desktop: Services opens a mega menu (three columns for Marketing, one for FM Services).
- Tablet and phone: the menu button opens a full-screen menu with the side switch and a Services accordion.

## Contact form

`src/app/actions.ts` checks each enquiry (name, valid email, message), blocks simple spam bots (a hidden field and a minimum time on the page), then sends it to Formspree (plus Resend email or a webhook, if set up). Visitors see clear error messages, and a confirmation when it's sent.

To show a WhatsApp button on the contact pages, set `whatsapp` in `src/lib/site.ts` to your number in international format without + or spaces (e.g. `971501234567`).

## Editing content

- `src/lib/site.ts`: company details (name, legal name, email, socials) and all Marketing Solutions copy.
- `src/lib/fm.ts`: all FM Services copy (the two services, ways to book, how it works, why Aura Hive, upcoming services, team, FAQs, licence line). Set `serviceAreas` there to add the "What areas do you serve?" answer.
- `src/lib/divisions.ts`: what each side's header, footer, buttons and contact form use.

Replace the placeholder email and social links before launch.

`public/images/*.webp` and `public/images/consultancy/*.webp` (used by FM Services) are original 3D renders. Replace them with photos using the same file names if you prefer.

## Structure

```
src/
  app/            root layout (header, smooth scroll), / (choose a side), not-found, robots, sitemap, manifest, icons, OG image, actions.ts
    marketing/    layout (footer), home, about/, services/, services/[slug]/, contact/
    fm/           layout (footer), home, about/, services/, services/[slug]/, contact/, upcoming-services/
  components/
    pages/        About, Services, Service and Contact page templates shared by both sides
    gateway/      Doors (the two choices on /)
    fm/           FmHome, FmMotion, BookingOptions, UpcomingServicesPage
    three/        3D background (Experience.tsx, scenes.ts, shapes.ts)
    sections/     home sections (Hero, HiveSection, ServicesScroller, Industries, Showcase, Process, Faq, FinalCta…)
    about/        AboutHero, NameStory, Mission, Values, OnlineModel, Team, ServicesOverview
    services/     ServicesHero, ServiceGroup, Combos
    service/      ServiceHero, Included, Steps, Related
    contact/      ContactHero, ContactForm, CopyEmail, LookAround
    shared/       Breadcrumb, FloatingCards, GroupMark
    motion/       SmoothScroll, Cursor, Magnetic, TiltCard
    Header, Footer, Preloader, Logo
  lib/
    site.ts, fm.ts, divisions.ts, pages.ts   content
    env.ts        site URL and production detection (server only)
    motion.ts     GSAP setup
    scroll.ts     smooth-scroll control
  fonts/          old Sofia Sans files, no longer used (text is set in Outfit via next/font/google in app/layout.tsx)
```

## SEO

- Each side has its own titles and descriptions: digital marketing keywords on `/marketing`, landscape care and residential property care on `/fm`.
- Structured data: `Organization` (legal name, with both sides as sub-organisations) and `WebSite` on `/`; `OnlineBusiness` (Marketing) and `ProfessionalService` (FM Services) with their service catalogues; `Service`, `CollectionPage`, `AboutPage`, `ContactPage`, `BreadcrumbList` and `FAQPage` on the inner pages.
- One H1 per page, logical headings, descriptive alt text, internal links to every service page, sitemap and robots.txt.
