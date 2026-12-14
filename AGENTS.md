# AGENTS.md

This file provides guidance to Codex (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server (http://localhost:5173)
npm run build     # Production build → dist/
npm run preview   # Preview the production build locally
node server.js    # Start the Express email backend (port 10000)
npm run lint      # ESLint (lint:fix to auto-fix)
npm run format    # Prettier write (format:check in CI)
npm test          # Vitest (jsdom), tests in tests/
npm run contributions  # Refresh src/data/contributions.json from GitHub (needs GH_CONTRIBUTIONS_TOKEN)
npm run cv:pdf    # Regenerate public/cv-erwan-marega-{fr,en}.pdf from the /cv page (needs Chrome)
```

CI (`.github/workflows/ci.yml`) runs lint, format:check, tests and build on every PR, then Lighthouse and `npm audit`.

## Architecture

This is a **Vue 3 + Vite** personal portfolio (ewmdev.com) composed of two independent parts:

### Frontend (`src/`)

Three routes via `vue-router` (`src/router.js`, history mode), each with an optional `/en` prefix (`/:locale(en)?…`): `/` → `pages/HomePage.vue` (the scroll page: five views, each wrapped in `<div class="section" id="…">`), `/now` → `pages/NowPage.vue` ("En ce moment"), `/cv` → `pages/CvPage.vue` ("CV"). `App.vue` is the shared shell (header, hero on home only, `<RouterView>`, footer). Each new route needs a rewrite to `/index.html` in `vercel.json` for both the French path and its `/en` twin (unknown paths must keep falling through to `404.html`).

**Languages (FR default, EN under `/en`):** no i18n library. Every user-facing string lives in `src/data/locales/fr.js` and `en.js` (same key structure, keep them in sync). `composables/useLocale.js` gives `locale`, `t` (messages of the current locale), `localeRoute(name, extra)` and `switchRoute`. Internal links must go through `localeRoute()`: vue-router does not carry the optional locale param over on named navigation. The switch is a plain `FR / EN` text line in the header. `router.afterEach` sets the title, `<html lang>`, the meta description and the `hreflang` alternate links. The 404 page is a static file: French by default, `src/notFound.js` swaps in the `notFound.*` texts of `en.js` when the missing URL is under `/en`.

Home section order (top → bottom, with anchor ids): `Home #home → Projects #projects → Journey #journey → Skills #skills → Contact #contact`.

**Content lives in data files:** the locale files hold all texts (including the Now page rows + `updated` label). `src/data/journey.js` (experience/education entries: id, kind, logo, `home` flag) and `src/data/projects.js` hold the non-text data and are shared by the home sections and the CV page; their texts are keyed by id in the locale files. Entries flagged `placeholder: true` render muted/italic and are meant to be replaced. Projects flagged `cv: false` stay on the home page but are left out of the CV (it must fit one A4 page).

- `CvPage.vue` (`/cv`, `/en/cv`): NOT in the menu and `noindex`. It is the HTML template of the downloadable CV (all journey entries, including those with `home: false`). `npm run cv:pdf` (`scripts/generate-cv-pdf.mjs`, headless Chrome) prints it to `public/cv-erwan-marega-fr.pdf` and `-en.pdf`, which the header/footer "CV" links serve by language. **Run `npm run cv:pdf` after any change to journey, projects or CV texts**, and commit the two PDFs; the script fails if a CV no longer fits one A4 page. Print styles: global block in `main.css` + scoped rules in the page, site chrome hidden via `print:hidden`, print-only identity header. No phone number, on purpose.

**Design direction (important):** warm palette (cream page, warm near-black ink, terracotta accent) with full-bleed, scroll-driven sections inspired by gemini.google's image-generation page. The art is a single family of AI-generated two-color risograph stipple illustrations (flat terracotta sky `--sky`, cream plain, one tiny warm-black figure, no text) in `src/assets/images/hero/` and `src/assets/images/illustrations/`; any new illustration must match it (generate with the hero image as style reference, export WebP in two widths). Headlines use `.display` (Geist light + one serif-italic part in `<em>`, texts in `*.headline.{start,emphasis}`). No tag pills, no animation library.

**Layout (`App.vue`):** `SiteHeader` (fixed, 64px) → `IllustratedHero` (home only) → `<main>` → `SiteFooter`. On home, `<main>` gets `.hero-overlap` (rises 40svh over the end of the pinned hero) and each section is full-bleed and owns its `.container-page` and vertical padding (no margins in `HomePage.vue`). Other routes are wrapped in `.container-page pt-28` with `PageBreadcrumb`. Print: header/footer hidden, the CV page prints alone.

- **Hero (home only):** `IllustratedHero.vue`. A 200svh section with a sticky 100svh stage: flat terracotta sky, mono `<h1>` eyebrow (the home page's only h1), `<h2>` headline, one sentence and one "see the projects" button (`hero.*`), over `src/assets/images/hero/rings-{wide,tall}-*.webp` (`<picture>`: tall crop on portrait viewports), anchored so the horizon lands at a fixed height. Scroll progress zooms the image toward the figure, lifts/fades the copy (then hides it), and a page-colored veil fades in for a seamless hand-off. Reduced motion: static, no pin.
- `IntroSplash.vue` (mounted first in `App.vue`): ~4 s full-screen intro, a hand-drawn SVG story (seed planted → sun → sprout → a browser window as the fruit → name). Pure CSS keyframes with delays (no GSAP), wobble via an SVG displacement filter. Shown once per session (`sessionStorage` key `intro-seen`), never with reduced motion; any click/key or "Passer l'intro" skips; slides up to reveal the page. `DURATION_MS` must match the last animation delays in the scoped CSS.
- `SiteHeader.vue`: name (link home), section links + page links (lg+, active section via `useActiveSection()` on home), FR / EN switch, CV pill (PDF by language). Below lg a "Menu" button opens a panel (links, CV/GitHub/LinkedIn/Email; closes on link, Escape, route change). Transparent with cream text while over the hero, solid blurred cream otherwise.
- `SiteFooter.vue`: © line + CV, GitHub, LinkedIn, Email links with icons.
- `composables/useSectionNav.js`: shared `SECTION_LINKS`, `PAGE_LINKS` (ids/names only, labels come from the locale files), `useActiveSection()` and `playTick()` (short synthesized Web Audio tick, no audio file), played on every click on a link or button through one global capture listener in this file (do not add `@click="playTick"` in components). Scrolling into another section also plays one soft note per section, only after a first real interaction (browser autoplay rule) and muted for a moment after a menu click.
- `composables/useScrollProgress.js`: `useScrollProgress(elRef, { mode: 'pin' | 'through', staticValue, onUpdate })` writes the scroll progress `--p` (0 → 1) on the element (rAF, passive listeners, only while on screen) and returns `{ progress, reduced }`. Under reduced motion it attaches nothing and sets `staticValue`. Every scroll animation goes through it and is driven by CSS from `--p`. Never bind a JS-written custom property in a template `:style` too (Vue re-applies the whole style binding on re-render and resets it).

**Views:**

- `Home.vue` ("À propos", page-colored background): `home.p1` as a large statement whose words fill from muted to ink as it scrolls through (bold parts in serif italic), then avatar + `home.p2` + role line.
- `Projects.vue`: label + headline, then `ProjectScenes.vue` for projects flagged `featured: true` (Hovly, SpotCalendar): a pinned stage (`n × 100svh + 60svh`) where each project's full-screen illustration (`scene` in `projects.js`) wipes up over the previous one while one frosted `.glass` card in the center swaps its content (`ProjectSceneItem.vue`: screenshot, counter + group, title, sentence, case study in a `<details>`, stack, visit/code links; inactive items are `inert`). Then `ProjectFan.vue`: the other projects as cards that start fanned in the middle and spread into a single row (one column per project) as the list scrolls in (lg+); a scroll-snap carousel below lg. Screenshots grayscale → color on hover (hover devices only). Tags must be the real stack of the repo. Reduced motion: scenes become plain stacked blocks, the fan is laid out flat.
- `ContributionGraph.vue` (end of the Projects section, no menu entry): GitHub contribution calendar drawn from the snapshot `src/data/contributions.json` (`{ user, total, days: [{ date, count, level 0-4 }] }`). Brand color at four alphas, no legend, no axis labels; hovering (or pressing) a square shows one shared ink label above it with the count and date (`data-label` on each cell); below `sm` only the last 26 weeks. When the block is revealed, the squares pop in as a quick column-by-column wave (scoped CSS transition keyed on `.reveal.is-in`, skipped with reduced motion). The snapshot is refreshed by `scripts/fetch-contributions.mjs` (GitHub GraphQL), which runs as `prebuild`: with `GH_CONTRIBUTIONS_TOKEN` set (Vercel env var, never `VITE_`-prefixed) it rewrites the file, otherwise or on any error it keeps the committed one and never fails the build. `.github/workflows/refresh-contributions.yml` calls the Vercel deploy hook (secret `VERCEL_DEPLOY_HOOK_URL`) every night so the graph stays fresh.
- `Journey.vue` ("Parcours"): label + headline, then on lg+ a sticky 4:5 illustration card on the left (one illustration per entry, `illustration` in `journey.js`, cross-fading) and entries on the right; the entry in the middle of the viewport is active (full opacity, logo in color), the others dimmed. Below lg each entry shows its illustration inline. Entries keep `tasks` and `tools`.
- `Skills.vue` ("Stack"): label + headline, `<dl>` of three groups (3 columns on lg) of logo + name; logos grayscale, brand colors on hover; staggered `v-reveal`.
- `Contact.vue`: full-bleed closing scene mirroring the hero (paper-plane illustration `contact-{wide,tall}`, cream headline over the sky, sentence, email button, CV/GitHub/LinkedIn links); the image settles from a zoom and the copy rises as it scrolls in. No form (the Render backend is currently unused by the frontend).
- `NowPage.vue`: label, `<h1>` headline, intro, the `now` illustration card (light parallax), rows.

**Key patterns:**

- Shared classes in `main.css` `@layer components`: `.container-page` (1120px content width), `.display`, `.glass`, `.section-label` (mono uppercase label with a hairline underneath) and `.text-link`. Color var `--sky` = the illustrations' flat sky.
- **Motion:** scroll-driven scenes via `useScrollProgress` (above), plus the `v-reveal` directive (`src/directives/reveal.js`) that fades an element up 12px the first time it enters the viewport (optional value = delay in ms; on `.section-label` it also draws the hairline). Do not put `v-reveal` on an element that has its own CSS `transition` (wrap it instead). Everything must have a static final state under `prefers-reduced-motion`. Route changes: `PageWipe.vue` slides a cream panel across the screen with a hand-drawn scene in the IntroSplash style (a paper plane loops along a dashed trail, destination page name underneath) (~1.7 s, skipped with reduced motion, hash and language changes), then the new page fades in (`.page-enter-*` in `App.vue`); there is deliberately no leave animation so hash scrolling and section tracking never wait.
- `@` alias resolves to `src/`.

**Legacy design removed:** the former dark "blueprint + Eiffel tower" design (components, `src/lib/eiffel/`, `src/lib/motion.js`, GSAP, three.js, `.lane-*` classes) was deleted; it lives only in git history. The ASCII engine (`src/lib/ascii/`, `--ascii-*` variables) went with the old 404 page. Font Awesome is imported locally by `SiteHeader.vue`, `SiteFooter.vue` and `ProjectSceneItem.vue` (case-study label icons) only (no global registration). The old sidebar layout, `MobileNav`, `FeaturedProject` and the video/SVG hero bands (`VideoHero`, `HorizonHero`) were removed; they live in git history.

**Styling:** Fonts: Geist (sans) + Geist Mono (mono) via Google Fonts, set in `tailwind.config.js`. Tailwind CSS v3. Global styles in `src/assets/main.css`. Color tokens (CSS vars in `main.css`, mapped in `tailwind.config.js`): `page` (#F7F2E9), `surface`, `surface-strong`, `ink` (`-soft`, `-muted`), `brand` (`-text`), `line` (used with alpha, e.g. `border-line/10`).

**404:** `404.html` is a second Vite entry (`vite.config.js` `rollupOptions.input`) driven by `src/notFound.js`; Vercel serves it for unmatched routes. Same art direction as the site: the `not-found` stipple illustration (paper plane stuck nose first in the ground; image set from `notFound.js`, styles in `src/assets/not-found.css`, gentle entrance skipped with reduced motion), mono `Erreur 404` label, heading, one sentence and a `.text-link` back home. Its texts are written in `404.html` and mirrored in the locale files (`notFound.*`): keep both in sync.

**Naming conventions:**

- Components and views: PascalCase, English (`BlueprintFrame.vue`). Composables: `useXxx.js`. Other JS: camelCase.
- Section anchor ids: kebab-case English, no accents (`#projects`). User-facing text is never hardcoded in components: add it to both locale files.
- Assets: kebab-case English, no redundant prefixes, grouped by type — `assets/icons/{frontend,backend,data,ai,tools}/`, `assets/images/projects/`, `assets/images/illustrations/`, `assets/docs/`. Prefer `.webp` for photos/screenshots.
- `public/googlebced33a1d060beed.html` is the Google Search Console verification file — do not rename.

### Backend (`server.js`)

An Express server deployed separately on **Render** (`https://ewmnode.onrender.com`). Its only endpoint is `POST /send-email`, which forwards contact form submissions via Nodemailer/Gmail. Requires `USER` and `PASS` env vars (Gmail credentials).

The frontend no longer has a contact form (`Contact.vue` is an email link), so nothing calls this endpoint at the moment. The `vercel.json` still proxies `/api/*` to Render.

### Deployment

- Frontend → **Vercel** (static, `dist/`)
- Backend → **Render** (Node.js, `server.js`)
- Domain: `https://www.ewmdev.com`

### Environment variables

| Variable                 | Used by                                             | Purpose                                              |
| ------------------------ | --------------------------------------------------- | ---------------------------------------------------- |
| `VITE_API_URL`           | (unused since the contact form was removed)         | Email API base URL                                   |
| `GH_CONTRIBUTIONS_TOKEN` | `scripts/fetch-contributions.mjs` (build time only) | Read-only GitHub token for the contribution calendar |
| `USER`                   | `server.js`                                         | Gmail sender address                                 |
| `PASS`                   | `server.js`                                         | Gmail app password                                   |
