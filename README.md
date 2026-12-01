# Lord Signs & Printing — Institutional Website

Institutional, responsive, multipage website for **Lord Signs & Printing** in Newark, New Jersey.

Built with **Next.js (App Router)**, **TypeScript**, **CSS Modules with global design tokens**, and **Bootstrap Icons**.

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node 24)
- npm 10+

### Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks & Production Build

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

### Environment Variables

Copy `.env.example` to `.env.local` when deploying:

- `NEXT_PUBLIC_SITE_URL`: Production base URL (e.g., `https://lordsignsandprinting.com`). Enables canonical URLs, absolute Open Graph URLs, and production `sitemap.xml` / `robots.txt` references.
- `NEXT_PUBLIC_ENABLE_SPANISH`: Defaults to `false`. Set to `true` to enable Spanish (`/es`) routes, `hreflang` links, and the `EN / ES` language switcher.

---

## Project Structure

- `src/config/site.ts` — Centralized business data (name, address, phone, WhatsApp, hours, social links, feature flags).
- `src/content/services.ts` — All five service categories, descriptions, quote checklists, related services, and optional photo slots.
- `src/content/portfolio.ts` — Real project showcase items (`PORTFOLIO_ITEMS`).
- `src/content/dictionaries/en.ts` & `es.ts` — Centralized UI and page copy per language.
- `src/styles/tokens.css` & `globals.css` — Brand color palette, typography, spacing, and accessible focus/motion rules.
- `src/components/` — Reusable UI components (`Header`, `Footer`, `FloatingWhatsApp`, `ServiceCard`, `ServiceVisual`, `QuoteForm`, `PortfolioGallery`, `FinalCta`).
- `src/templates/` — Shared page layouts used by both English (`/`) and Spanish (`/es`) routes.
- `public/images/brand/` — Official exported brand logos (`logo-header.png`, `logo-footer.png`, `logo-mark.png`) and shop flyer (`lord-signs-flyer.png`).

---

## How to Update Content

### 1. Edit Business Contact Details & Social Links

Open `src/config/site.ts` and edit `SITE_CONFIG`:

- Address (`address`), phone (`phone`), WhatsApp (`whatsapp`), hours (`hours`), and Google Maps link (`mapsDirectionsUrl`).
- Changes automatically propagate to the header, footer, About page, Contact page, WhatsApp links, and `LocalBusiness` JSON-LD structured data.
- To display social media icons in the footer, add real URLs inside `SITE_CONFIG.socialLinks`. Empty fields remain hidden.

### 2. Update Services & Quote Checklists

Open `src/content/services.ts` and edit the corresponding entry in `SERVICES` (`printing`, `signs`, `custom-apparel`, `vehicle-graphics`, or `graphic-design`):

- Update `shortDescription`, `pageHeadline`, `intro`, `quoteChecklist`, `quoteNote`, or `relatedSlugs` for `en` and `es`.
- Every service page automatically links to `/contact?service=<slug>` with the service pre-selected in the quote form.

### 3. Add or Replace Real Photos

#### Service Photos
1. Place optimized images in `public/images/services/` (e.g., `printing-hero.jpg`).
2. In `src/content/services.ts`, fill `cardImage`, `heroImage`, and/or `galleryImages` with `{ src, alt, width, height }`.
3. Once set, the UI automatically switches from the typographic composition to your real photography.

#### Portfolio ("Our Work") Photos
1. Place optimized project photos in `public/images/portfolio/`.
2. Add entries to `PORTFOLIO_ITEMS` in `src/content/portfolio.ts` with `id`, `serviceSlug`, `image` (`src`, `width`, `height`), `featured`, and localized `title`, `alt`, and `caption`.
3. As soon as `PORTFOLIO_ITEMS` contains at least one item:
   - **Our Work** automatically appears in the header and footer navigation.
   - Up to 4 featured projects appear in the Home page **See What We’ve Made** section with the **View Our Work** link.
   - `/portfolio` displays the filterable gallery and is automatically included in `sitemap.xml`.

### 4. Enable Spanish (`/es`)

Spanish is fully translated and prepared under `/es`, `/es/services`, `/es/services/[slug]`, `/es/portfolio`, `/es/about`, and `/es/contact`, but disabled by default.

To enable it:

1. Set `NEXT_PUBLIC_ENABLE_SPANISH=true` in your `.env.local` or hosting environment variables (or change the fallback in `src/config/site.ts`).
2. Rebuild/restart the app.

When enabled:
- All `/es` pages become live with `lang="es"`.
- The `EN / ES` language switcher appears in the header and mobile menu.
- `hreflang` alternates (`en-US` and `es`) and `/es` entries in `sitemap.xml` are generated automatically.
- WhatsApp quote messages are generated in the active page language.
