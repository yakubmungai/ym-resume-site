# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A personal portfolio for Jacob J. Mungai (legal name Yakub J. Mungai), deployed to **jacobjjmungai.com via Vercel** (pushes to GitHub trigger builds; the build output is `dist/`). The home page is **jacob/os**: the portfolio as a dark, minimal (Linear/Vercel-style) desktop with draggable windows, a dock, a menu bar, a ⌘K palette, a working terminal and WebGL (a shader wallpaper plus a dot-matrix globe).

## Commands

- `npm run dev` — Vite dev server on port 3000, host `0.0.0.0`
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built `dist/`
- `npm run lint` — **typecheck only** (`tsc --noEmit`). There is no ESLint and no test framework/runner in this repo, so "run the tests" does not apply.
- `npm run clean` — `rm -rf dist`

**Before considering a change done, run both `npm run lint` and `npm run build`.** Lint is the only automated type gate, and the build catches asset/bundle errors (e.g. a bad image import) that `tsc` alone misses.

## Architecture

Render tree: [src/main.tsx](src/main.tsx) (wraps in react-router's `BrowserRouter`) → [src/App.tsx](src/App.tsx). `App` wraps everything in `LanguageProvider` + a `ScrollToTop` on route change, then a `<Routes>` with two routes: `/` → [`OsDesktop`](src/os/OsDesktop.tsx) and `/studio` → [src/pages/Studio.tsx](src/pages/Studio.tsx) (lazy-loaded so its WebGL/Lenis stay out of the portfolio's first load). Crossing between the two uses react-router `<Link>`/`navigate` (dock, ~/work sidebar, menu bar, palette, terminal `studio`). [vercel.json](vercel.json) rewrites all paths to `/index.html` so deep links like `/studio` resolve to the SPA.

**jacob/os (`/`, [src/os/](src/os/))** picks one of three views in `OsDesktop`:
- **Desktop (≥768px):** `WindowManagerProvider` ([WindowManager.tsx](src/os/WindowManager.tsx), a `useReducer` of window rects/z/open/minimized) + [Desktop.tsx](src/os/Desktop.tsx): menu bar, wallpaper, windows, dock, toasts, ⌘K palette, right-click menu, idle screensaver. `overviewLayout()` tiles README, ~/work, terminal, contact and ~/origin on load at ≥1280px (README + Work at 768–1279) so recruiters see everything with zero clicks; README's height is reserved so its résumé buttons never scroll. Windows are [Window.tsx](src/os/Window.tsx) (Motion drag on the title bar, resize handle, double-click maximize, genie-style minimize toward the `data-dock-id` dock tile, border beam on the focused window). App bodies live in [src/os/apps/](src/os/apps/).
- **Mobile (<768px):** [MobileHome.tsx](src/os/MobileHome.tsx), stacked cards + bottom dock + bottom sheets; no window manager.
- **Simple view** (`?view=simple`, or the toggle; saved in localStorage `jos-view`): [SimpleView.tsx](src/os/SimpleView.tsx), a plain single-column document for ATS tools/printing.

Deep links: `#work`/`#about`/`#contact`/… open windows (see `HASH_TO_APP` in Desktop.tsx; old section anchors keep working) and `?open=<slug>` opens a project preview. The boot card shows once per session (`jos-booted`), never under reduced motion; the screensaver starts after 45s idle, never in a first visit's first minute.

**Signature colors:** the base is monochrome; each app/project has a hue (`--color-app-*` in index.css, `hue` in portfolio.ts, `APPS` in [apps.ts](src/os/apps.ts); keep them in sync). The focused window's hue drives its glow and the wallpaper tint via [wallpaper-bus.ts](src/os/wallpaper-bus.ts) (a tiny pub/sub so the DOM shell never imports three.js).

**WebGL on `/`:** [Wallpaper.tsx](src/os/Wallpaper.tsx) is a per-pixel dot-grid shader (`frameloop="demand"`, ~15fps idle tick, full rate only while ripples/hue/pointer are settling; skipped under reduced motion and on mobile, where `.os-dotgrid` CSS stands in). [globe/Globe.tsx](src/os/globe/Globe.tsx) is a lazy-loaded dot-matrix globe with the Dar es Salaam → Gainesville arc, shared by the ~/origin window, the mobile card and the screensaver. Its land dots come from [globe/land-points.ts](src/os/globe/land-points.ts), generated from Natural Earth 110m (do not hand-edit).

**Third-party registry components** (installed via the shadcn CLI with [components.json](components.json); restyled, not wrapped): beUI dynamic island (menu-bar status pill) and animated toast stack in [src/components/motion/](src/components/motion/), Arc UI command palette in [src/components/arc/](src/components/arc/) (its CSS variables are scoped to `.os-root` in index.css), and the `border-beam` npm package. Kobra's menubar/context menu are paid, so the menu bar, context menu and dock are hand-built with Motion.

**`/studio` is a separate brand, not another portfolio page.** It's the **jacs.ai** web-agency site: dark & cinematic, mono + one pop color, fully immersive. Its components live in [src/components/studio/](src/components/studio/) and deliberately do NOT reuse `BentoCard`/`.glass` — full-bleed editorial sections numbered (01)–(05) (work rows reusing `WEB_SHOWCASE`, services, process, about, mailto contact form). Studio-specific systems:
- **Design tokens** in `@theme` ([src/index.css](src/index.css)): `--color-void` (#050505), `--color-fog` (#F2F2F0), `--color-pop` (#4285F4 — deliberately the same blue as the portfolio's `--color-accent`, the sites are siblings; also hardcoded as `POP` in [shared.tsx](src/components/studio/shared.tsx), keep all three in sync), plus `--font-serif-display` (Instrument Serif, loaded in index.html) for italic accent words inside grotesk headlines.
- **Lenis smooth scroll**, created/destroyed in `Studio.tsx` (skipped under `prefers-reduced-motion`), shared via [lenis-context.ts](src/components/studio/lenis-context.ts); in-page nav must use `useScrollToSection()` (plain `#hash` anchors fight Lenis). Global CSS `scroll-behavior: smooth` is suspended while Studio is mounted.
- **GLSL fog shader** ([StudioShader.tsx](src/components/studio/StudioShader.tsx)): fullscreen domain-warped FBM quad in the hero; octave count via compile-time define (5 desktop / 3 mobile), `frameloop` switched to `'never'` when the hero scrolls out of view, static gradient fallback under reduced motion.
- **Custom cursor** ([StudioCursor.tsx](src/components/studio/StudioCursor.tsx)): desktop fine-pointer only; opt elements in with `data-cursor="link"` or `data-cursor="view"`. The native cursor is never hidden.
- **`Reveal` (line-mask text reveal, [shared.tsx](src/components/studio/shared.tsx))**: visibility is observed on the outer (unclipped) span via `useInView` with a vertical-only margin. Do not "simplify" it back to `whileInView` on the inner span — a fully-clipped element never intersects, which deadlocks the reveal (see comment in file).

**Two hard-won CSS gotchas** (violating either silently breaks the studio): `body` uses `overflow-x: clip`, NOT `hidden` — `hidden` makes body a scroll container and kills every `position: sticky` descendant (the process section relies on sticky). And IntersectionObserver margins that shrink the root horizontally (e.g. `-8%` shorthand) exclude narrow elements near the viewport edges.

Three cross-cutting systems matter more than any individual component:

### 1. Content is data-driven — [src/data/portfolio.ts](src/data/portfolio.ts)
All structured content lives in exported constants: `PERSONAL_INFO` (name, links, email, resume paths), `PROJECTS`, `WEB_SHOWCASE` (both typed `WorkItem`: `slug`, `status` live/in-build/research, `hue`, `blurb`, `tags`…), `SKILLS`. Components are shells that map over this data. To change what the site shows, edit the data — not the JSX.
- **Images are imported as ES modules** at the top of `portfolio.ts` (e.g. `import kosmosImage from '../assets/kosmos_launch.png'`) and referenced by the imported binding. Add a new image to `src/assets/` and import it here; do not use string paths for bundled assets.
- **`PROJECTS` entries support `hidden: true`** to drop an item everywhere (HeadshotAI is hidden). `ALL_WORK`/`AI_WORK` in [src/os/apps.ts](src/os/apps.ts) filter these out.
- Resumes are static PDFs in [public/resumes/](public/resumes/), referenced by absolute path in `PERSONAL_INFO.resumes`.

### 2. i18n via a hand-rolled context — [src/context/LanguageContext.tsx](src/context/LanguageContext.tsx) + [src/data/translations.ts](src/data/translations.ts)
`useLanguage()` exposes `t('dot.path')`, which walks a nested object in `translations.ts`. Language (`'en' | 'sw'`) is persisted to `localStorage` under `portfolio-language`. A missing key returns the path string itself and logs a `console.warn` — so untranslated copy shows up as a literal like `hero.role` on screen.
- **Swahili (`sw`) is first-class. Every user-facing string change must be made in BOTH the `en` and `sw` trees of `translations.ts`.** Keep the two trees structurally identical.
- Note the split of responsibilities: display copy comes from `t()`/`translations.ts`, structural data (links, email, images, resume paths, project metadata) from `portfolio.ts`. Project copy is localized under `os.projects.<slug>` and read through `useWorkCopy()` ([src/os/work-copy.ts](src/os/work-copy.ts)); the English `category`/`blurb`/`description` in `portfolio.ts` are fallbacks (and what the studio's work list still shows).

### 3. Styling: Tailwind 4, CSS-first — [src/index.css](src/index.css)
Tailwind is configured entirely in CSS (no `tailwind.config.js`) via the `@tailwindcss/vite` plugin. Design tokens are declared in the `@theme` block and used as normal Tailwind classes. jacob/os uses the `os-*` tokens (`bg-os-window`, `text-os-ink`, `text-os-muted`, `text-os-subtle`, …), `app-*` hues and fonts `font-os` / `font-os-mono` (Geist / Geist Mono); the studio uses `void`/`fog`/`pop` and `font-display` (Space Grotesk) / `font-sans` (Inter). The shadcn-style tokens (`foreground`, `muted-foreground`, …) and the `@theme inline`/`@utility` blocks at the bottom were added for the registry components. Use `cn()` from [src/lib/utils.ts](src/lib/utils.ts) (clsx + tailwind-merge) to compose/override classes.

### Conventions that recur across components
- **Animations use Motion** (`motion/react`, the successor to framer-motion). The signature entrance easing `[0.16, 1, 0.3, 1]` is used site-wide — reuse it for visual consistency.
- **Viewport tiers are decided in JS** (`tierFor()` / `useViewport()` in [src/os/flags.ts](src/os/flags.ts): mobile <768, tablet <1280, desktop ≥1280), not CSS media queries alone: the tier picks the view and the window layout, and crossing a tier re-tiles the windows.
- **Respect reduced motion everywhere:** no boot card, no wallpaper WebGL, no screensaver, static globe arc, instant window moves.

## Gotchas

- **No live AI integration.** `.env.example` (`GEMINI_API_KEY`, `APP_URL`) and `vite.config.ts`'s `DISABLE_HMR` handling are leftover scaffold from the Google AI Studio template — there is no Gemini usage anywhere in `src/`, and the vite `define` block is intentionally empty. Do not assume an AI backend exists. If AI is ever added, keep keys server-side (backend proxy / serverless) — never expose them in the frontend bundle.
- **`@` path alias** maps to the **project root** (not `src/`) in both `vite.config.ts` and `tsconfig.json`. Existing code uses relative imports throughout; match that.
- [website_technical_guide.md](website_technical_guide.md) is an interview-prep "cheat sheet" written as first-person talking points, not an engineering reference. It has been reconciled with the code, but if it ever drifts again, trust the code.
