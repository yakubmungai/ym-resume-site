# Studio Site Revamps — jacs.ai (`/studio`)

Idea backlog for elevating the studio site from "high-end" to "I need to hire this person."
Guiding principle: **the site itself is the proof of skill** — every idea should make a
visitor think *"if they can make their site feel like this, imagine mine."*

Effort: 🟢 quick (≤1h) · 🟡 half-day · 🔴 big / needs content

Status: `proposed` → `greenlit` → `built`

---

## A — The first 10 seconds (intrigue)

| # | Idea | Effort | Status |
|---|------|--------|--------|
| 1 | **Make the fog fight back** — clicking the hero sends a shockwave ripple through the GLSL fog; fast cursor movement "tears" it, blooming lime veins along the path. Interactive WebGL is the single most memorable thing a visitor can encounter. | 🟡 | proposed |
| 2 | **Living headline** — the italic word in "WEBSITES THAT *move* PEOPLE." cycles on an interval: *move → convert → load fast → stay with*. Shows copywriting + motion craft at once; must be implemented in both `en` and `sw`. | 🟢 | proposed |
| 3 | **Scroll-velocity type** — Lenis exposes scroll velocity; the huge display headlines subtly skew/stretch with scroll speed and snap back. Transform-only (no blur/filters). The detail people scroll up and down just to *feel*. | 🟡 | proposed |

## B — Proof of prowess (the prompting / craft flex)

| # | Idea | Effort | Status |
|---|------|--------|--------|
| 4 | **The prompt console** — in Process/About, a fake terminal auto-types a real prompt ("build a hero with a WebGL fog that reacts to the cursor…") and the actual site around it responds — fog pulses, section assembles. Demonstrates jacs.ai as an **AI-native studio** with zero backend (no API keys in frontend — hard rule). Signature piece; nobody else has it. | 🟡 | proposed |
| 5 | **"This site is the demo" stats badge** — small live panel (footer or hero corner): real FPS counter, page weight, load time, with the line *"This page runs at 120fps. Yours can too."* Converts harder than testimonials for a performance-branded studio. **Depends on #8** — don't ship a stats badge next to a 3.8 MB PNG. | 🟢 | proposed |
| 6 | **Hover-scrub video previews** — replace static work screenshots with muted screen recordings that play on hover. Sites in motion sell 10× better than stills. **Blocked on content:** ~10s screen recordings of each site (Jacob records, I wire). Capture at 16:9 to match the frames. | 🔴 | proposed |

## C — Closing the deal (conversion)

| # | Idea | Effort | Status |
|---|------|--------|--------|
| 7 | **Sticky "Start a project" pill** — after the hero scrolls away, a small lime pill docks bottom-right so the CTA is never more than one click away. Boring, effective, every top studio does it. | 🟢 | proposed |
| 8 | **Compress preview images to WebP** — `tansha_preview.png` is **3.8 MB**. A savvy client opening DevTools on a "high-performance studio" site and seeing that loses the plot instantly. ~10× smaller, visually identical. Credibility patch. | 🟢 | proposed |
| 9 | **Guided inquiry chips** — tap-to-select budget/timeline chips on the contact form ("< $2k / $2–5k / $5k+", "ASAP / this quarter"). Lowers effort to reach out and pre-qualifies leads. Both languages. | 🟢 | proposed |

---

## Recommended signature set

**1 + 2 + 4 + 5 + 8 + 7** — shockwave fog and living headline own the first impression,
the prompt console is the unique flex, and stats badge + WebP + sticky CTA turn intrigue
into emails. Roughly a day of work, no new content needed. #6 (videos) is the biggest
single upgrade but waits on screen recordings.

---

## Full UI Revamp v2 — "Luxury Futurism" (greenlit direction, NOT yet implemented)

> Status: **direction locked, implementation on hold.** Do not build until Jacob says go.

### The five identity answers (2026-07-15)

1. **Brand personality** — *"jacs.ai is definitely a futurist, and a craftsman with close
   attention to detail and motivated to do quality high performance work. He is also smooth
   and values luxury."* → **Luxury futurism**: AI-native engineering aesthetics × obsessive
   craft × smooth, expensive-feeling pacing.
2. **The one feeling** — *"I want MY site to feel like this."* → Desire-led. The site is a
   **test drive** of what clients are buying: lead with the experience itself (motion,
   pacing, materials), not with spectacle-for-spectacle or biography.
3. **Personal signature** — **A real logomark** + **AI-native workflow**. (Heritage and
   face/story explicitly NOT the lead — Swahili stays first-class functionally but isn't
   the visual identity driver.)
4. **Dream client** — **Mix, keep it broad.** Founders, creatives, and premium local/diaspora
   all need to feel at home → luxury-tech reads as competence to founders, taste to
   creatives, and seriousness to orgs. Avoid exotic/alienating structure.
5. **How far** — **Luxury-tech rebuild** (ground-up v2), chosen over refine/split/radical.

### Design brief — v2 "Luxury-Tech Rebuild"

**Identity**
- Design an actual **jacs monogram/glyph** (◊-class mark, not just the wordmark). Used as:
  animated loader (replaces current text intro), favicon, cursor accent, section dividers,
  watermark in work frames. This is the "uniquely mine" anchor.
- Type system evolves: keep Space Grotesk for display but add a **precision layer** — small
  technical annotations (mono or micro-tracking labels: `001 — SELECTED WORK`, coordinates,
  version strings) used as a consistent grid ornament. Instrument Serif italic stays as the
  luxury counterpoint but used more sparingly.

**Materials & surfaces** (the "luxury" half)
- Palette stays dark-rooted (void base) but gains **material depth**: dark glass panels,
  subtle metallic/chrome sheens on interactive elements, hairline 1px grids and rules as
  structure made visible. Lime `#CCFF00` pop is retained but audited — luxury means fewer,
  more deliberate pop moments (candidate: re-evaluate against a champagne/platinum accent
  during design; decide with Jacob before build).
- Cinematic pacing everywhere: slower, smoother, confident. Nothing snaps; everything glides.

**The "futurist" half (AI-native made visible)**
- Console/terminal motifs woven into the UI as ornament and interaction (prompt-style
  labels, `>` affordances, blinking caret details).
- Backlog idea **#4 (prompt console)** graduates from section gimmick to **core identity
  moment** in v2.
- Hero fog shader **evolves into something more precise/generative** — engineered rather
  than atmospheric (e.g. particle lattice, flowing wireframe topology, or generative line
  fields that respond to cursor with machined smoothness). Keep: cursor reactivity,
  mobile/reduced-motion gating, frameloop pause off-screen.

**Structure**
- Keep the vertical editorial skeleton (broad-audience answer rules out radical/horizontal).
  Sections re-ordered to lead with feel: Hero → Work (earlier, bigger) → Capabilities →
  Process (prompt console lives here) → Studio → Contact.
- Backlog items folded into v2 build: **#2 living headline, #5 stats badge, #7 sticky CTA,
  #8 WebP compression (do first), #9 inquiry chips**. #1 (fog shockwave) superseded by the
  new generative hero. #3 (scroll-velocity type) included if perf budget allows.
  #6 (video previews) still blocked on screen recordings.

**Non-negotiables carried from v1**
- Swahili co-equal in `translations.ts` (structurally identical trees).
- No API keys in frontend; prompt console is pure theater, no live AI.
- Compositor-only animation rules; `prefers-reduced-motion` fallbacks; mobile gating.
- Native cursor hidden only while custom cursor is active.
- `body { overflow-x: clip }` and the `Reveal` outer-observer pattern (see CLAUDE.md gotchas).

**Estimated effort**: ~2–3 focused days.
1. Monogram design + motion identity (loader, cursor, dividers)
2. New generative hero shader
3. Material/type system pass across all sections
4. Prompt console + folded-in backlog items (#2, #5, #7, #8, #9)
5. Full bilingual copy pass + headless verification sweep

**Open decisions — status after Mockup 002 (2026-07-15)**
- [x] **Structure**: LOCKED — Hero → Work (bigger) → Capabilities → Process (prompt console)
      → Studio → Contact. **Marquee strip is cut.**
- [x] **Accent color**: **RESOLVED — sibling-brand decision (2026-07-15).** The studio uses
      the portfolio's own accent blue **`#4285F4`** on black: two sites, one signature color.
      (Lime and bronze dead; the C1–C5 candidates from Mockup 002 are moot.)
      **Already shipped to v1** — `--color-pop` in index.css + `POP` in shared.tsx.
- [ ] **Logo**: cut-j + caret rejected as too basic. Five concept candidates (Mockup 002),
      each built on one mechanic — L1 Living Prompt (wordmark ends in a caret that types
      ".ai") · L2 Assembly (pixels assemble into a machined j; doubles as the loader) ·
      L3 Knot (two point-symmetric j's locked around a caret) · L4 The Dot (the period
      between jacs and ai is the identity; pixel ↔ full-stop morph) · L5 Completion
      (glyph mid-morph between j and a). Interactivity/blink is a keeper (Jacob likes it).
- [ ] **Hero visual**: liquid chrome liked; five materials now offered live (Mockup 002):
      H1 Liquid Chrome · H2 Ferrofluid · H3 Digital Silk · H4 Murmuration · H5 Prism Facets.

> Mockups: 001 (superseded) and **002 — the live decision sheet**:
> https://claude.ai/code/artifact/8fc5e5b4-0e68-4397-bdd2-d5220f49a811
> The v1 site in production still uses lime `#CCFF00` — the accent swap ships with v2.

**Remaining gates before build starts**
- [ ] Jacob picks a logo concept (L1–L5, mixes welcome).
- [x] ~~Accent~~ — resolved: portfolio blue `#4285F4` (see above).
- [ ] Jacob picks a hero material (H1–H5, combos welcome).
