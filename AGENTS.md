# AGENTS.md

Guidance for coding agents working in this repository.

## Project

Sanad Software is a **bilingual (English / Arabic) static marketing site** built with
Astro 5 and Tailwind CSS 4. It was generated from a Stitch design and is deployed
as plain static files. There is no backend, database, or client framework.

- Astro with static output (`src/pages` → `dist/`)
- Tailwind CSS 4 via `@tailwindcss/vite`; design tokens live in `src/styles/global.css`
- Routes exist as `/en/...` and `/ar/...`; `/` redirects to `/en/`
- All copy is content-as-data, not hardcoded in templates

## Commands

```bash
npm install                  # install deps (package-lock.json is the source of truth)
npm run dev                  # dev server, http://localhost:4321 (picks next free port if busy)
npm run build                # static build into dist/
npm run preview              # serve the production build
npm run check                # astro check: type + template diagnostics
npm test                     # Vitest unit/data tests (run once)
npm run test:watch           # Vitest in watch mode
npm run test:e2e             # Playwright E2E (builds + previews on :4322)
npm run test:all             # check + unit + E2E
```

`npx playwright install chromium` is required once after `npm install` (or on a new
machine/CI) before running E2E tests. Playwright builds the site and serves
`dist/` on port **4322**, so it can run alongside a dev server on 4321. E2E tests
must never point at the dev server.

Before finishing a change, run **`npm run test:all`** (or at minimum
`npm run check` and `npm run build`). If the dev server is already running, do not
start a second one blindly — check the port first.

## Layout

```
astro.config.mjs            site URL, i18n config, "/" -> "/en/" redirect
src/layouts/Base.astro      <html lang/dir>, SEO + hreflang, font loading, all client JS
src/components/Header.astro nav, language switcher, mobile drawer
src/components/Footer.astro
src/pages/[lang]/           index, services, pricing, projects (one file per page)
src/pages/404.astro
src/data/site.ts            Lang type, path()/dir() helpers, brand, nav, footer, meta
src/data/home.ts            home page copy
src/data/services.ts        services page copy
src/data/pricing.ts         pricing copy + figures
src/data/projects.ts        project cards, quote, CTA
src/styles/global.css       @theme tokens, base styles, shared component classes
tests/unit/                 Vitest: i18n parity, pricing data, helpers, font stacks
tests/e2e/                  Playwright: pages, SEO, RTL, menu/tabs/filters/billing
.github/workflows/ci.yml    CI: check + unit, E2E, build
.github/pull_request_template.md
.github/dependabot.yml      weekly npm updates, monthly Actions updates
CONTRIBUTING.md             branch, commit, PR and release workflow
vitest.config.ts            unit test config
playwright.config.ts        E2E config (build + preview on :4322)
tsconfig.json               Astro strict TypeScript config
public/                     favicon package, images, robots.txt, sitemap.xml
```

## Testing rules

- **Unit tests (`tests/unit/`)** cover pure data and build-time regressions. When
  adding a data file or a `[lang]` page, extend `i18n.test.ts` so English/Arabic
  parity is enforced. `fonts.test.ts` asserts every `--font-*` stack keeps the
  Arabic fallback — keep it passing when touching typography.
- **E2E tests (`tests/e2e/`)** cover rendered behaviour only: navigation, SEO tags,
  language switch, mobile drawer, tabs, filters, billing toggle and Arabic fonts.
  Use role/`data-*` selectors, not brittle CSS classes.
- Tests run against the **production build** (preview server), not the dev server.
  Run `npm run build` when debugging markup assumptions.
- Playwright is configured for Chromium via `npx playwright install chromium`. Add
  a spec for any new `data-*` interaction rather than leaving JS untested.
- No linter or formatter is configured; match the existing style.

## Content and i18n rules

- Every user-visible string lives in `src/data/*.ts` with an `en` and an `ar`
  entry of the **same shape**. The exported types enforce this; keep both sides
  updated or the build fails.
- In pages, read the active language from `Astro.params.lang` and select content
  with `content[lang]` (see `src/pages/[lang]/index.astro`).
- Build URLs with `path(lang, page)` from `src/data/site.ts`; never hardcode
  `/en/` or `/ar/` prefixes.
- Every `[lang]` page must export `getStaticPaths()` returning both `en` and `ar`.
- Direction is handled once in `Base.astro` (`<html lang dir>`). Use logical CSS
  utilities (`ms-*/me-*`, `ps-*/pe-*`, `start-*/end-*`, `text-start`) instead of
  `left/right`. Mirror directional icons with the `rtl-flip` class.
- SEO titles/descriptions live in `meta` in `src/data/site.ts`.
- When changing the domain, update both `site.url` in `src/data/site.ts` and
  `site` in `astro.config.mjs`.

## Design language

The site follows the Stitch design **“Software Company Responsive Website”**: a
bright, editorial, engineering-brand aesthetic — white canvas, ink-slate text,
one confident blue, and a lime accent used sparingly.

### Voice and composition

- Editorial and calm: generous whitespace, centered hero blocks, short uppercase-free
  headings, muted supporting copy.
- Sections are full-width bands that alternate between white and a faint slate tint;
  bands are separated by a 1px border, never by shadows or heavy dividers.
- Content sits in a centered `max-w-7xl` container; text blocks are deliberately
  narrow (`max-w-4xl`, `2xl`, `xl`) for readable line lengths.
- Page rhythm: eyebrow pill → display headline → muted paragraph → CTA row → content grid.

### Color

The palette is a Material-style light scheme; only the light side is implemented.

| Role | Token | Value |
|---|---|---|
| Primary action / links | `light-primary` | `#2563eb` (blue) |
| Primary hover | `light-tertiary` | `#3b82f6` |
| Brand lime (CTAs, highlights, badges) | `light-secondary-container` | `#aef825` |
| Lime hover accent | `accent` | `#9ee600` |
| Success / trust badges | `light-tertiary-container` | `#dcfce7` |
| Ink text | `light-on-surface` | `#0f172a` |
| Muted text | `light-on-surface-variant` | `#475569` |
| Canvas / cards | `light-surface`, `light-surface-container-lowest` | `#ffffff` |
| Tinted bands | `light-surface-container-low` | `#f8fafc` |
| Borders / outlines | `light-outline-variant` | `#e2e8f0` |
| Soft blue panel | `light-primary-container` | `#eff6ff` |

Usage rules:

- CTAs are pills: **lime with ink text** (`light-secondary-container`) or **blue with
  white text** (`light-primary`). Use lime for the strongest emphasis and blue for
  standard actions; hover moves blue to `light-tertiary` and lime to `accent`.
- Blue and lime must never compete in one composition: blue carries actions,
  lime carries emphasis (badges, highlighted CTA, icon circles).
- Text on lime is always `light-on-secondary-container` (dark ink), never white.
- Error red (`light-error`) is reserved for validation/404 states.
- Do not introduce new hues; extend this token set instead.

### Typography

- **Thmanyah Sans** is the brand font for all text, Latin and Arabic. It is
  self-hosted (`public/fonts/thmanyahsans/woff2/`) and leads every `--font-*` stack.
- **Outfit** (display/headline), **Instrument Sans** (title/body/label) and
  **Source Code Pro** (mono) remain as fallbacks and load from Google Fonts.
- Mono details still use `font-mono` with `tabular-nums`: metrics, identifiers,
  dates, phone numbers.
- Scale (desktop / mobile): display-lg 52/32, display-md 40/28, headline-lg 34/24,
  headline-md 24, title-lg 20, title-md 16, body-lg 18, body-md 16, body-sm 14,
  label-lg 14, label-sm 12, mono-md 14.
- Labels and eyebrow badges are small (12–14px), semibold, slightly tracked; body copy
  is 14–18px with 1.4–1.6 line height.
- Arabic runs 1.75 line height (`html[dir="rtl"] body`) and must use Thmanyah
  Sans in every stack, including `font-mono`.

### Shape and elevation

- Very rounded, geometric: cards use `rounded-xl` (24px), inner panels `rounded-lg`
  (16px), all controls, badges, and toggles are fully pill-shaped (`rounded-full`).
- Elevation is minimal: `shadow-sm` on cards, otherwise flat. Depth comes from
  borders and background tint, not shadows.
- Featured pricing tier: soft blue panel with a 2px blue border (not a shadow).
- Icon containers are 40×40 circles (`w-10 h-10 rounded-full`) with a lime or blue
  fill.
- Standard card recipe: `bg-light-surface-container-lowest border
  border-light-outline-variant rounded-xl p-gutter-lg shadow-sm text-start`.

### Spacing and layout

- Spacing scale: 4 / 8 / 16 / 24 / 32 px (`gutter-xs…xl`); section padding is
  `py-section` (48px) and `md:py-section-lg` (64px).
- Page gutters: `px-gutter-md` on mobile, `md:px-gutter-xl` on desktop.
- Grids are 1 column on mobile, 2–3 columns at `md`/`lg`; card gaps are
  `gap-gutter-md`/`lg`.
- Tables scroll horizontally inside a bordered `rounded-xl` wrapper with a
  `min-w-[600px]`; header row uses the tinted surface.
- Never use physical `left/right` padding or borders — use logical properties so
  Arabic mirrors correctly.

### Motion

- Transitions are short and functional: `transition-colors duration-[120ms]`,
  mostly `hover:` color swaps (blue → lighter blue, lime → accent).
- Smooth scrolling for in-page anchors; all animation is disabled under
  `prefers-reduced-motion: reduce`.
- No entrance animations, parallax, or auto-rotating carousels.

### Iconography

- Material Symbols Outlined throughout, rendered at `1em`, `FILL 0`, weight 400,
  optical size 24; decorative icons get `aria-hidden="true"`.
- Icons sit in a pill or circle beside a label, never as the sole content of a
  control without an accessible name.
- Directional icons mirror in RTL via `rtl-flip`.

### Accessibility baseline

- Visible focus ring: 2px `light-primary` outline with 2px offset.
- Skip-to-content link is the first focusable element.
- Color is never the only signal (active tab/filter also changes `aria-selected` /
  `aria-pressed` and background).
- Content remains in the HTML; JS only toggles visibility/state.

## Styling rules

- Use the design tokens from `@theme` in `src/styles/global.css` rather than
  arbitrary values:
  - Typography: `font-display|headline|title|body|label|mono` + `text-display-lg`,
    `text-headline-md`, `text-body-md`, `text-label-lg`, `text-mono-md`, etc.
  - Colors: `bg-light-surface`, `text-light-on-surface`, `bg-light-primary`,
    `text-light-on-surface-variant`, `border-light-outline-variant`, ...
  - Spacing/shape: `px-gutter-md`, `py-section`, `rounded-lg`, `rounded-full`.
- The dark color tokens exist but are **not wired to any theme switch**. The site
  renders in the light scheme only; adding dark mode means implementing the
  switching mechanism, not just using `dark-*` classes.
- Thmanyah Sans is the brand font and is self-hosted: `@font-face` rules in
  `src/styles/global.css` point at `public/fonts/thmanyahsans/woff2/*.woff2`.
  Every `--font-*` stack starts with `"Thmanyah Sans"` so Latin and Arabic both
  render in it — including `--font-mono`, otherwise Arabic text falls back to a
  system font. Outfit (display/headline), Instrument Sans (title/body/label) and
  Source Code Pro (mono) are Latin fallbacks loaded from Google Fonts in
  `Base.astro`.
- Prefer `font-body` for prose; brand headings use `font-headline`; identifiers,
  metrics, and table dates use `font-mono` with `tabular-nums`.
- Material Symbols ligatures are used for icons: `<span class="material-symbols-outlined">name</span>`.
  Mark decorative icons `aria-hidden="true"`.

## Client-side behaviour

All JavaScript is a small inline `<script>` in `src/layouts/Base.astro`; no client
framework is used. It is attribute-driven, so add markup with the right
attributes instead of writing new component scripts:

- Mobile menu: `#mobile-menu-toggle` + `#mobile-nav-drawer`
- Tabs: `[data-tab-group]` containing `[data-tab]` buttons and `[data-panel]` panels
- Filters: `[data-filter-group]` with `[data-filter]` buttons and `[data-category]` cards
- Billing toggle: `[data-billing-group]`, `[data-billing]`, `[data-price-monthly]`,
  `[data-price-quarterly]`

Keep it progressive: content must remain in the HTML, JS only toggles visibility
and state. Respect `prefers-reduced-motion` (already handled globally).

## Conventions

- Follow the existing component/page style: frontmatter first, then one semantic
  section per block, Tailwind utility classes inline, no CSS modules.
- Keep bilingual content adjacent (English and Arabic entries side by side in the
  same object) and preserve Arabic punctuation and typography.
- Placeholder company details (name, domain, email, phone) and sample metrics are
  documented in `README.md`; do not treat them as real data.
- Do not commit `dist/`, `.astro/`, or `node_modules/` (already ignored).
- Commit messages use Conventional Commits prefixes (`fix:`, `feat:`, `docs:` …)
  — see **Git and GitHub** below.

## Git and GitHub

### Branches

- The default branch is **`master`**. It must always be green: `npm run test:all`
  passes on every commit that lands there.
- Never make changes directly on `master`. Before starting each change, update
  from `origin/master` and create a fresh short-lived branch for that change.
  Use the naming prefixes below and do not reuse a branch from a previous task.
- Work on short-lived branches from `master`:
  `feat/…`, `fix/…`, `test/…`, `docs/…`, `chore/…`, `style/…`.
- Rebase your branch on `master` before opening/updating a PR. Rebase keeps
  history linear; do not merge `master` into a feature branch.
- Delete the branch after it is merged.

### Commits

- Use **Conventional Commits**: `type(scope): imperative summary`.
  Types: `feat`, `fix`, `docs`, `test`, `chore`, `refactor`, `style`, `perf`.
- Subject ≤72 characters, no trailing period; body explains *why*, wrapped at 72
  columns. Reference issues in the footer: `Closes #12`, `Refs #12`.
- One logical change per commit. Never mix a refactor with copy or design changes.
- Never commit generated output (`dist/`, `.astro/`), dependencies, coverage,
  Playwright artifacts, logs, or secrets. `.gitignore` covers the current set.
- Run `npm run test:all` before pushing; do not push known-failing code.

### Pull requests

- All changes go through a PR against `master`, even for solo work. This is the CI
  gate and the reviewable record of the change.
- After pushing a new branch, create its PR immediately with GitHub CLI or the
  GitHub web interface. Enable automatic squash-merge after required checks pass:
  `gh pr merge <number> --auto --squash --delete-branch`.
- Do not merge directly to `master`, and do not use administrator bypasses or
  disable required checks to force a merge. If auto-merge cannot be enabled,
  report the blocking rule and wait for direction.
- Keep PRs small and single-purpose. Fill in
  `.github/pull_request_template.md`: what/why, type, test plan, screenshots for
  UI changes, linked issue.
- The PR title must be a valid Conventional Commit — it becomes the squash commit
  message.
- Merge only when `check`, `e2e` and `build` pass and conversations are resolved.
  Use **squash merge** (one commit per PR) and delete the source branch.
- For UI changes, include before/after screenshots of `/en/` and `/ar/` (desktop
  and mobile) and confirm RTL still looks right.

### Reviews

- When collaborating, request at least one review for anything beyond a trivial
  typo. Reviewers focus on correctness, bilingual parity, RTL, accessibility and
  token usage — not personal style preferences.
- Resolve conversations rather than dismissing them; the author merges after
  approval.
- Do not self-approve or bypass failing checks. Admin bypass stays disabled.

### History hygiene

- `master` history is linear: rebase locally, squash-merge on GitHub. No merge
  commits on `master`.
- Never force-push `master` or any shared branch.
- On your own branch, use `git push --force-with-lease` after a rebase — never
  plain `--force`.
- Do not rewrite published history or amend commits that others may have pulled.

### Releases

- Releases are annotated semver tags created from `master`:
  `git tag -a v1.2.3 -m "v1.2.3"` then `git push origin v1.2.3`.
- Create the matching GitHub Release from the tag with generated notes. Never
  move or delete a published tag.
- Deploy the static `dist/` produced by CI (artifact `dist`) or let the hosting
  integration build `npm run build`.

### GitHub configuration and CI

- `.github/workflows/ci.yml` runs on every PR and push to `master`:
  - `check` — `npm ci`, `astro check`, Vitest unit tests
  - `e2e` — Chromium install, Playwright suite, report artifacts on failure
  - `build` — production `astro build`, `dist/` artifact
- Required status checks on `master`: `check`, `e2e`, `build`. Also enable:
  require a PR before merging, require conversation resolution, require linear
  history, block force-pushes and deletions.
- Keep workflow permissions least-privilege (`contents: read` is set). Pin actions
  to a major version (`@v4`) and bump them deliberately.
- Enable Dependabot for npm and GitHub Actions (`.github/dependabot.yml`); review
  dependency PRs like code. Never put secrets in workflow files, logs or PR
  descriptions.
- Keep the repository description/topics current and the default branch set to
  `master` once a remote exists.

## Verification checklist

1. `npm run check` passes.
2. `npm run build` succeeds (9 static pages).
3. `npm test` passes (unit/data/typography).
4. `npm run test:e2e` passes (pages, SEO, RTL, interactions).
5. Spot-check the affected page in both `/en/` and `/ar/`, including RTL layout
   and the Arabic font on new text.
6. If you touched pricing/JS attributes, confirm the toggle still works.
