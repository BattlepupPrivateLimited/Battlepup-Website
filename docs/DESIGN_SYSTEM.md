# Design system

Status: implemented for the rebuild (Concept B "Quiet Studio", homepage prototype approved).
Tokens live in `styles/base.css`, components in `styles/components.css`, page styles in `styles/pages.css`.

## Foundations

- display font: Outfit (headings)
- body font: Inter (text)
- both self-hosted; no third-party font requests
- light and dark theme, follows system preference, manual toggle
- cool neutral palette, one accent: deep emerald (green)
- logo tan is not used in the palette; existing logo kept as-is

## Tokens (implemented in `styles/base.css`)

- color: background, surface, text, muted text, accent, border, focus ring
  (light and dark values; accent must meet WCAG AA contrast on both themes)
- spacing scale
- type scale (heading sizes, body size, line heights)
- radius and shadow values
- motion easing and duration, respecting `prefers-reduced-motion`

## Components (implemented in `styles/components.css`)

- header/nav and footer
- buttons and links
- cards (page cards, game cards)
- theme toggle
- table of contents for long legal pages
- form controls (if a contact form is added)

Each component: anatomy, states (hover, focus-visible, disabled), and usage notes.
