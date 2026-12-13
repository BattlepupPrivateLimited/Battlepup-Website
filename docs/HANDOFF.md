# Handoff: recreate website styles from reference images

A complete prompt for a fresh session. Start with `/recreate <reference-name>`
(see `.opencode/commands/recreate.md`) or point the agent at this file.

## Goal

Turn reference images into a Battlepup website design: infer the style
(layout, color, typography, patterns, motion, density), combine it into
original prototypes, and iterate with the user until they say it is good enough.

## Inputs

- Reference images: `docs/references/<reference-name>/` (png/jpg/webp/svg),
  one subfolder per reference.
- `docs/references/<reference-name>/README.md` — source URL and user notes
  ("love the hero", "hate the nav"). Read it before analyzing.
- Project constraints: `docs/VISION.md`, `docs/REQUIREMENTS.md`,
  `docs/ARCHITECTURE.md`, `docs/TECH_STACK.md`, `docs/CONVENTIONS.md`.

## Rules

- One recreation at a time: finish one reference before starting the next.
- Reference screenshots may be embedded in throwaway prototypes only.
  Production must use original assets — never copy logos, artwork,
  photos or trademarks from references.
- Stay a static site: HTML/CSS/vanilla JS, no build step. Keep `CNAME`.
- Accessibility is not optional: WCAG 2.2 AA targets, visible focus,
  `prefers-reduced-motion` respected, patterns decorative (`aria-hidden`)
  and never behind body text at unreadable contrast.
- Work on the current branch. Do not commit prototypes unless asked.

## Workflow

1. **Analyze.** Read every image in the reference subfolder and its README.
   Extract the style DNA:
   - layout: grid, header/nav pattern, hero composition, section order
   - color: background/surface/text/accent values (sample), light or dark
   - typography: pairing, scale, weight, case, tracking
   - patterns/texture: motifs, repetition, rhythm, density
   - components: buttons, cards, links, controls (shapes, corners, states)
   - motion: carousel/autoplay/transitions, hover effects
   - density & mood: minimal/dense, corporate/playful, whitespace
2. **Propose 3 prototypes.** Three genuinely different interpretations in
   `prototype/<reference-name>-v<N>-<a|b|c>.html` (N = round number).
   Keep every version; never overwrite silently. The picked prototype
   becomes the base for the next round.
3. **Serve and show.** Run `python -m http.server 8000` from the repo root,
   open `http://localhost:8000/prototype/<file>.html` in the OpenCode
   browser tab, screenshot each prototype, reload after every edit.
4. **Ask (MCQ via the question tool), every round:**
   - Which prototype do you pick?
   - What specific changes? (user types specifics here)
   - Is it good enough? If yes, stop and report. If no, loop to step 2
     with the picked prototype as base plus the typed changes.
5. **Repeat step 4 until the user says good enough.** Prototypes only —
   do not convert to production until the user separately asks.

Use the `designer`, `researcher` and `programmer` subagents: researcher
gathers facts/principles, designer proposes directions, programmer builds.
Use the `grilling` skill (OpenCode MCQ scheme) for design decisions;
facts are the agent's job, decisions are the user's.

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

1. The user provides reference images in `docs/references/<name>/`
   (one subfolder per reference, each with a README.md: source + notes).
2. Run `/recreate <name>` (`.opencode/commands/recreate.md`).
3. Follow the workflow above: analyze → 3 prototypes → serve on
   `http://localhost:8000` in the browser tab → ask (pick / typed changes /
   good enough?) → repeat with the picked prototype as base.
4. Carry the v3 critique rules above into every prototype round.
