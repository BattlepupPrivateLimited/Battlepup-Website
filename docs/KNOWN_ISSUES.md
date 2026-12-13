# Known issues

- PR creation via `gh` was blocked by a token/OAuth restriction; resolved
  (PR #1 created 2026-12-14).
- Legal and privacy pages were rewritten for the rebuild (plain language, entity:
  Battlepup OPC Private Limited) but still need professional legal review before launch.
- Games content is placeholder-grade: the old site only listed a "Next game", so
  titles, artwork and platforms are "to be announced" until real details exist.
- No automated checks yet; HTML validation and Lighthouse CI are planned
  after the rebuild (see `TESTING.md`).
- While `reset/restart` is unmerged, `main` still serves the old site.
