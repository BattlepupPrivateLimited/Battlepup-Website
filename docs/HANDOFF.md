# Handoff: build website prototypes from aesthetic reference images

A complete prompt for a fresh session. Start with `/recreate <subfolder>`
(see `.opencode/commands/recreate.md`) or point the agent at this file.

## Goal

The images in `docs/references/<name>/` are **not websites**. They are
aesthetic sources — art, photos, textures, screenshots, anything. For each
subfolder the agent gleans that aesthetic and creates a website prototype
(pages) expressing it, iterating with the user until good enough.

Later, when the user asks, the agent combines the approved results from
all subfolders into reusable components, and those components build the
final production website.

## Inputs

- Reference images: `docs/references/<name>/` (png/jpg/webp/svg),
  one subfolder per aesthetic source.
- `docs/references/<name>/README.md` — where the images came from and
  user notes. Read it before analyzing.
- Project constraints: `docs/VISION.md`, `docs/REQUIREMENTS.md`,
  `docs/ARCHITECTURE.md`, `docs/TECH_STACK.md`, `docs/CONVENTIONS.md`.
- Approved prototypes from earlier subfolders in `prototype/`.

## Rules

- One subfolder at a time: finish (or park) one before starting the next.
- Reference images may be embedded in throwaway prototypes only.
  Production must use original assets — never copy logos, artwork,
  photos or trademarks from references.
- Stay a static site: HTML/CSS/vanilla JS, no build step. Keep `CNAME`.
- Accessibility is not optional: WCAG 2.2 AA targets, visible focus,
  `prefers-reduced-motion` respected, patterns decorative (`aria-hidden`)
  and never behind body text at unreadable contrast.
- Follow the v3 critique rules below in every prototype.
- Work on the current branch. Do not commit prototypes unless asked.

## Phase 1 — one website per subfolder

1. **Analyze the aesthetic.** Read every image in the subfolder and its
   README. Extract the aesthetic DNA:
   - mood & character: playful/serious, minimal/dense, retro/modern
   - color palette: sample background/surface/text/accent values, light/dark
   - texture & pattern: motifs, repetition, grain, shapes (flat fills)
   - typography feel: serif/sans, weight, case, scale, tracking
   - composition: symmetry/asymmetry, whitespace, focal points, layering
   - imagery style: illustration/photo/3D, treatment (crop, duotone, grain)
   - motion feel: calm/bouncy/snappy — translated into CSS transitions
2. **Build a website prototype for this subfolder** expressing the
   aesthetic: `prototype/<name>-v<N>.html` (N = iteration round).
   A full homepage at minimum: header, hero, games section, footer.
   Keep every version; never overwrite silently. The approved version
   of each subfolder is its final contribution to Phase 2.
3. **Serve and show.** Run `python -m http.server 8000` from the repo root,
   open `http://localhost:8000/prototype/<file>.html` in the OpenCode
   browser tab, screenshot it, reload after every edit.
4. **Ask (MCQ via the question tool), every round:**
   - What specific changes? (user types specifics here)
   - Is it good enough for this subfolder? If yes, move to the next
     subfolder. If no, loop to step 2 with the typed changes applied.
5. **Repeat step 4 until the user says good enough** for that subfolder.

Use the `designer`, `researcher` and `programmer` subagents: researcher
gathers facts/principles, designer proposes directions, programmer builds.
Use the `grilling` skill (OpenCode MCQ scheme) for design decisions;
facts are the agent's job, decisions are the user's.

## Phase 2 — combine into reusable components (user triggers this)

Only when the user asks (e.g. `/combine`):

1. Inventory the approved prototype from every subfolder.
2. Extract reusable components from each: header/nav, hero, buttons,
   game cards, section layouts, footer, menus — noting which subfolder's
   aesthetic each component carries.
3. Ask the user (MCQ) which component variants to keep, merge, or drop,
   and how to reconcile conflicts (palette, type, density).
4. Build a component library page (`prototype/components.html`) showing
   every kept component in the unified style, tokenized (colors, type,
   spacing as CSS variables).
5. Iterate with the same ask-loop (typed changes / good enough?) as Phase 1.

## Phase 3 — final production website (user triggers this)

Only when the user asks: assemble the production pages
(Home, About, Games, Contact, Legal, Privacy, 404) from the Phase 2
components, replace the current site on this branch, update docs
(`DESIGN_SYSTEM.md`, `DECISIONS.md`, `PROGRESS.md`, `CHANGELOG.md`),
verify locally, then commit and push for the user to merge.

## Current settled direction (v3, for context)

Dark-first, deep forest green (`#060B08` bg, `#0E9F6E` 2px accent line,
`#067647` fills). Black header bar, logo left, visible nav, no CTA button,
accessibility menu (theme/text size/contrast/reduce-motion/underline links).
Full-screen hero carousel, flat tone-on-tone patterns (no gradients/stripes),
consistent bottom-left headlines, minimal corporate copy (STUDIO/GAMES/CONTACT).
Portrait 4:5 game cards with full-bleed art and overlaid text. Autoplay 6s,
no pause button. Superseded only when a picked prototype replaces it.

## v3 critique — do not repeat (user verdict, 2026-12-14)

Prototype v3 (`prototype/v3.html`) is **parked**. Development on it stopped.
Its files stay on disk as reference only. Apply these lessons:

- **Links: no underline by default.** The header wordmark and nav links must
  not be underlined. "Underline links" in the accessibility menu defaults OFF.
- **Patterns must be all-encompassing.** Funky pattern motifs cover the whole
  slide/card area edge to edge — not small corner clusters.
- **Carousel timer:** manually switching slides must reset the autoplay
  timer. The interval must be one consistent duration on every slide
  (v3 felt too fast and uneven). No pause button; pause on hover/focus stays.
- **No filler copy.** Never add invented explanatory text like "Every
  Battlepup game starts with one idea…". Headings, one short flavour line,
  done. If there is nothing real to say, say less.
- **Card tints must match.** The two game cards use the same tint/background.
- **Contact section:** the v3 emerald CTA band was judged ugly. Redesign or
  drop it; do not carry it forward unchanged.
- **No About section on the homepage.** (About still exists as its own page.)
- **Footer: small and horizontal.** No sitemap columns. One compact bar:
  copyright + Legal + Privacy links only. Copyright year is a `<span>` filled
  with the current year via JS (`new Date().getFullYear()`), never hard-coded.

## Next session — start here

1. The user provides aesthetic images in `docs/references/<name>/`
   (one subfolder per aesthetic source, each with a README.md: source + notes).
2. Run `/recreate <name>` (`.opencode/commands/recreate.md`).
3. Follow Phase 1: analyze the aesthetic → build a website prototype for
   that subfolder → serve on `http://localhost:8000` in the browser tab →
   ask (typed changes / good enough?) → repeat until good enough.
4. Repeat for each subfolder. When the user asks, run Phase 2 (`/combine`)
   to merge the approved per-subfolder results into reusable components,
   then Phase 3 to build the final production site from them.
5. Carry the v3 critique rules above into every prototype round.
