# Sanad Software — company website

Bilingual (English / Arabic) marketing site for a software company, built from the
Stitch project **“Software Company Responsive Website”**.

- **Framework:** Astro 5 (static output, zero client JS except small interactions)
- **Styling:** Tailwind CSS 4 with design tokens in `src/styles/global.css`
- **Languages:** `/en/…` and `/ar/…`, full RTL support
- **Fonts:** Thmanyah Sans (primary, self-hosted, Latin + Arabic), Outfit + Instrument Sans + Source Code Pro (fallbacks)

## Getting started

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # preview the production build
npm run check    # astro check: type + template diagnostics
npm test         # Vitest: i18n parity, pricing data, helpers, font stacks
npm run test:e2e # Playwright: pages, SEO, RTL, menu/tabs/filters/billing
```

Run `npx playwright install chromium` once before the E2E suite. Playwright builds
the site and serves it on port 4322, so it can run next to a dev server.

## Pages

| Path | Page |
|---|---|
| `/en/`, `/ar/` | Home |
| `/en/services/`, `/ar/services/` | Services |
| `/en/pricing/`, `/ar/pricing/` | Pricing |
| `/en/projects/`, `/ar/projects/` | Projects |
| `/en/projects/pharmatech-pharmacy-management-pos/`, `/ar/projects/pharmatech-pharmacy-management-pos/` | PharmaTech POS case study |
| `/en/projects/almeenu-digital-qr-menu/`, `/ar/projects/almeenu-digital-qr-menu/` | Almeenu QR menu case study |
| `/` | Redirects to `/en/` |
| `/404.html` | Not found |

## Editing content

All copy lives in plain typed objects, one per page, each with an `en` and an `ar`
version of the same shape:

```
src/data/site.ts      brand, nav, footer, contact details, page metadata
src/data/home.ts      hero, stack, project cards, process table, CTA
src/data/services.ts  service tabs and delivery steps
src/data/pricing.ts   tiers, prices, comparison table
src/data/projects.ts  case-study cards, quote, CTA
src/data/pharmatechPos.ts  PharmaTech POS case study copy and screen manifest
src/data/almeenu.ts        Almeenu QR menu case study copy and responsive screen manifest
```

Add or change a string in both `en` and `ar`; the pages pick it up automatically.
Prices are switched client-side by `data-price-monthly` / `data-price-quarterly`
attributes in `src/pages/[lang]/pricing.astro`.

## Placeholders to replace

- Company name `Sanad Software` and the domain `https://sanadsoftware.com` — `src/data/site.ts`
- Email `hello@sanadsoftware.com` and phone `(800) 555-0194` — `src/data/site.ts`
- Project names, metrics and the client quote are sample content — `src/data/home.ts`, `src/data/projects.ts`
- Project screenshots in `public/images/` — replace with real product shots
- Pricing figures are illustrative — `src/data/pricing.ts`

## Structure

```
src/
├─ layouts/Base.astro       <html lang dir>, SEO, hreflang, fonts, interactions
├─ components/Header.astro  nav, language switcher, mobile drawer
├─ components/Footer.astro
├─ pages/[lang]/*.astro     one file per page, rendered for en + ar
├─ pages/404.astro
├─ data/                    bilingual content
└─ styles/global.css        design tokens + base styles
public/
├─ favicon/                 favicon.ico, PNG icons, apple-touch-icon, manifest
├─ images/                  project imagery
├─ robots.txt
└─ sitemap.xml
```

## Deploying

The build is fully static. Deploy `dist/` to Netlify, Vercel, Cloudflare Pages or
any static host. Set the build command to `npm run build` and the output
directory to `dist`.

## Contributing

Branch, commit and PR conventions are in [CONTRIBUTING.md](./CONTRIBUTING.md).
Run `npm run test:all` locally before opening a PR; it must pass before a PR can
be squash-merged into `master`.
