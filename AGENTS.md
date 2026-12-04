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
Three routes via `vue-router` (`src/router.js`, history mode), each with an optional `/en` prefix (`/:locale(en)?…`): `/` → `pages/HomePage.vue` (the scroll page: five views, each wrapped in `<div class="section" id="…">`), `/now` → `pages/NowPage.vue` ("En ce moment"), `/cv` → `pages/CvPage.vue` ("CV"). `App.vue` is the shared shell (mobile nav, hero on home only, sidebar, `<RouterView>`, footer). Each new route needs a rewrite to `/index.html` in `vercel.json` for both the French path and its `/en` twin (unknown paths must keep falling through to `404.html`).

**Languages (FR default, EN under `/en`):** no i18n library. Every user-facing string lives in `src/data/locales/fr.js` and `en.js` (same key structure, keep them in sync). `composables/useLocale.js` gives `locale`, `t` (messages of the current locale), `localeRoute(name, extra)` and `switchRoute`. Internal links must go through `localeRoute()`: vue-router does not carry the optional locale param over on named navigation. The switch is a plain `FR / EN` text line in the sidebar and one extra item in the mobile nav. `router.afterEach` sets the title, `<html lang>`, the meta description and the `hreflang` alternate links. The 404 page is a static file: French by default, `src/notFound.js` swaps in the `notFound.*` texts of `en.js` when the missing URL is under `/en`.

Home section order (top → bottom, with anchor ids): `Home #home → Projects #projects → Journey #journey → Skills #skills → Contact #contact`.

**Content lives in data files:** the locale files hold all texts (including the Now page rows + `updated` label). `src/data/journey.js` (experience/education entries: id, kind, logo, `home` flag) and `src/data/projects.js` hold the non-text data and are shared by the home sections and the CV page; their texts are keyed by id in the locale files. Entries flagged `placeholder: true` render muted/italic and are meant to be replaced.

- `CvPage.vue` (`/cv`, `/en/cv`): NOT in the menu and `noindex`. It is the HTML template of the downloadable CV (all journey entries, including those with `home: false`). `npm run cv:pdf` (`scripts/generate-cv-pdf.mjs`, headless Chrome) prints it to `public/cv-erwan-marega-fr.pdf` and `-en.pdf`, which the sidebar "CV" link serves by language. **Run `npm run cv:pdf` after any change to journey, projects or CV texts**, and commit the two PDFs; the script fails if a CV no longer fits one A4 page. Print styles: global block in `main.css` + scoped rules in the page, site chrome hidden via `print:hidden`, print-only identity header. No phone number, on purpose.

**Design direction (important):** light, CV-like two-column page with a warm palette (cream page, warm near-black ink, terracotta accent) — typography and white space first. The only decorative element is the hero band. No tag pills, no widgets, no animation library.

**Layout (`App.vue`):** one `max-w-[1120px]` container: `HorizonHero` on top, then on lg+ a grid `[260px | 1fr]` with `SiteSidebar` (sticky, full viewport height) and `<main>` (`<RouterView>` + `SiteFooter`). Below lg: single column (hero, sidebar block without nav, sections). Vertical rhythm between sections (`mt-20 sm:mt-24`) lives in `App.vue`, not in the views.

- **Hero band (home only):** `App.vue` renders `VideoHero.vue` when `src/assets/videos/hero/` contains `.mp4` clips, otherwise the fallback `HorizonHero.vue`.
  - `VideoHero.vue`: real footage, capped at 300px tall on wide screens. Two stacked muted `<video>` players cross-fade through the clips (`CLIP_MS` each, file-name order); the hidden one preloads the next clip. Paused off-screen / tab hidden; first frame only with reduced motion. Clips are auto-discovered by `src/data/heroClips.js` (`import.meta.glob`), which also holds optional `heroCaptions` (serif words over the clips). Prepare every clip with `scripts/prepare-hero-clip.sh <input> <name> [start] [y] [zoom] [x]` (ffmpeg: 6 s, 8:3 crop, 1600 px, silent, ~0.2-2 MB).
  - `HorizonHero.vue` (fallback): hand-drawn SVG scenes in the IntroSplash style (garden, rain, Paris by night) on a shared curved hill, cross-fading every `SCENE_MS`; pure CSS keyframes.
- `IntroSplash.vue` (mounted first in `App.vue`): ~4 s full-screen intro, a hand-drawn SVG story (seed planted → sun → sprout → a browser window as the fruit → name). Pure CSS keyframes with delays (no GSAP), wobble via an SVG displacement filter. Shown once per session (`sessionStorage` key `intro-seen`), never with reduced motion; any click/key or "Passer l'intro" skips; slides up to reveal the page. `DURATION_MS` must match the last animation delays in the scoped CSS.
- `SiteSidebar.vue`: avatar, the page's only `<h1>`, role lines, section nav + page links (lg+ only; active section via `IntersectionObserver`, home route only), links (CV, GitHub, LinkedIn, Email) pinned to the bottom, each with a small Font Awesome icon that lifts and turns terracotta on hover/focus.

- `MobileNav.vue`: below lg only — sticky, horizontally scrollable pill menu (sections, then page links) with the active one highlighted; the sidebar nav is the desktop equivalent, never show both.
- `composables/useSectionNav.js`: shared `SECTION_LINKS`, `PAGE_LINKS` (ids/names only, labels come from the locale files), `useActiveSection()` and `playTick()` (short synthesized Web Audio tick, no audio file), played on every click on a link or button through one global capture listener in this file (do not add `@click="playTick"` in components). Scrolling into another section also plays one soft note per section, only after a first real interaction (browser autoplay rule) and muted for a moment after a menu click.

**Views:**
- `Home.vue` ("À propos"): two short paragraphs.
- `Projects.vue`: first a "Projets phares" block: projects flagged `featured: true` in `projects.js` (Hovly, SpotCalendar) render through `FeaturedProject.vue` (large color screenshot, title, stack, sentence, then a problem / role / result mini case study from `projects.items[id].study` in the locale files, visit + code links); entrance is a pure-CSS wipe-in of the screenshot plus staggered `v-reveal` blocks and hairlines drawn from the left. Then compact rows, all visible, grouped under small category headings (`PROJECT_GROUPS` + `group` in `src/data/projects.js`: DevOps, Full-stack, Front-end, Outils & IA; labels in the locale files). Tags must be the real stack of the repo. Each row is a single link: thumbnail left (220px), title, one sentence, stack as mono text (no per-row category label: the group heading already says it). Featured projects are left out of the rows. Thumbnails are grayscale and turn to color on hover/focus (only on devices that can hover; touch screens always show color).
- `ContributionGraph.vue` (end of the Projects section, no menu entry): GitHub contribution calendar drawn from the snapshot `src/data/contributions.json` (`{ user, total, days: [{ date, count, level 0-4 }] }`). Brand color at four alphas, no legend, no axis labels; hovering (or pressing) a square shows one shared ink label above it with the count and date (`data-label` on each cell); below `sm` only the last 26 weeks. When the block is revealed, the squares pop in as a quick column-by-column wave (scoped CSS transition keyed on `.reveal.is-in`, skipped with reduced motion). The snapshot is refreshed by `scripts/fetch-contributions.mjs` (GitHub GraphQL), which runs as `prebuild`: with `GH_CONTRIBUTIONS_TOKEN` set (Vercel env var, never `VITE_`-prefixed) it rewrites the file, otherwise or on any error it keeps the committed one and never fails the build. `.github/workflows/refresh-contributions.yml` calls the Vercel deploy hook (secret `VERCEL_DEPLOY_HOOK_URL`) every night so the graph stays fresh.
- `Journey.vue` ("Parcours"): rows of `years + logo | title / institution / description`, with optional `tasks` (list of what I do there, kept apart from the context sentence) and `tools` (mono line). Logos in `assets/images/journey/` are monochrome and show their colors when the row is hovered.
- `Skills.vue` ("Stack"): `<dl>` of group label + list of logo + name. Logos are monochrome (CSS `grayscale` filter) and show their brand colors on hover.
- `Contact.vue`: one sentence + the email link. No form (the Render backend is currently unused by the frontend).

**Key patterns:**
- Shared classes in `main.css` `@layer components`: `.section-label` (mono uppercase section heading with a full-width hairline underneath) and `.text-link` (underlined link, pink on hover/focus).
- **Motion (keep it this quiet):** `v-reveal` directive (`src/directives/reveal.js`, registered in `main.js`) fades an element up 12px the first time it enters the viewport; optional value = delay in ms. Styles are `.reveal` / `.is-in` in `main.css`, wrapped in `prefers-reduced-motion: no-preference`. On `.section-label` it also draws the hairline from the left. Do not put `v-reveal` on an element that has its own CSS `transition` (wrap it instead). Route changes: `PageWipe.vue` slides a cream panel across the screen with a hand-drawn scene in the IntroSplash style (a paper plane loops along a dashed trail, destination page name underneath) (in from the left, page swaps underneath, out to the right, ~1.7 s, skipped with reduced motion, hash and language changes), then the new page fades in (`.page-enter-*` in `App.vue`); there is deliberately no leave animation so hash scrolling and section tracking never wait.
- Journey and Skills share the row grid `sm:grid-cols-[7.5rem_minmax(0,1fr)]` with `border-t border-line/10` separators.
- **Declutter rule:** one idea per section; do not add decorative widgets, tag pills or duplicate CTAs.
- `@` alias resolves to `src/`.

**Legacy design removed:** the former dark "blueprint + Eiffel tower" design (components, `src/lib/eiffel/`, `src/lib/motion.js`, GSAP, three.js, `.lane-*` classes) was deleted; it lives only in git history. The ASCII engine (`src/lib/ascii/`, `--ascii-*` variables) went with the old 404 page. Font Awesome is imported locally by `SiteFooter.vue`, `SiteSidebar.vue` and `FeaturedProject.vue` (case-study label icons) only (no global registration).

**Styling:** Fonts: Geist (sans) + Geist Mono (mono) via Google Fonts, set in `tailwind.config.js`. Tailwind CSS v3. Global styles in `src/assets/main.css`. Color tokens (CSS vars in `main.css`, mapped in `tailwind.config.js`): `page` (#F7F2E9), `surface`, `surface-strong`, `ink` (`-soft`, `-muted`), `brand` (`-text`), `line` (used with alpha, e.g. `border-line/10`).

**404:** `404.html` is a second Vite entry (`vite.config.js` `rollupOptions.input`) driven by `src/notFound.js`; Vercel serves it for unmatched routes. Same art direction as the site: a hand-drawn SVG scene in the PageWipe style (the paper plane loops, then lands nose first in the ground; styles in `src/assets/not-found.css`, static final picture with reduced motion), mono `Erreur 404` label, heading, one sentence and a `.text-link` back home. Its texts are written in `404.html` and mirrored in the locale files (`notFound.*`): keep both in sync.

**Naming conventions:**
- Components and views: PascalCase, English (`BlueprintFrame.vue`). Composables: `useXxx.js`. Other JS: camelCase.
- Section anchor ids: kebab-case English, no accents (`#projects`). User-facing text is never hardcoded in components: add it to both locale files.
- Assets: kebab-case English, no redundant prefixes, grouped by type — `assets/icons/{frontend,backend,data,ai,tools}/`, `assets/images/projects/`, `assets/docs/`. Prefer `.webp` for photos/screenshots.
- `public/googlebced33a1d060beed.html` is the Google Search Console verification file — do not rename.

### Backend (`server.js`)
An Express server deployed separately on **Render** (`https://ewmnode.onrender.com`). Its only endpoint is `POST /send-email`, which forwards contact form submissions via Nodemailer/Gmail. Requires `USER` and `PASS` env vars (Gmail credentials).

The frontend no longer has a contact form (`Contact.vue` is an email link), so nothing calls this endpoint at the moment. The `vercel.json` still proxies `/api/*` to Render.

### Deployment
- Frontend → **Vercel** (static, `dist/`)
- Backend → **Render** (Node.js, `server.js`)
- Domain: `https://www.ewmdev.com`

### Environment variables
| Variable | Used by | Purpose |
|---|---|---|
| `VITE_API_URL` | (unused since the contact form was removed) | Email API base URL |
| `GH_CONTRIBUTIONS_TOKEN` | `scripts/fetch-contributions.mjs` (build time only) | Read-only GitHub token for the contribution calendar |
| `USER` | `server.js` | Gmail sender address |
| `PASS` | `server.js` | Gmail app password |
