# ADR 0005: Docs and process

Date: 2026-12-14. Status: accepted.

## Decision

- All docs live in `docs/`; `.opencode/opencode.json` points agents at
  `docs/AGENTS.md` and `docs/CONVENTIONS.md` via `instructions`.
- Specs: one per feature in `docs/specs/`.
- Decisions: summary in `docs/DECISIONS.md`, details as ADRs in `docs/decisions/`.
- API, INTERFACES and DATA_MODEL are N/A stubs for this static site.
- CHANGELOG follows Keep a Changelog.
- Tasks live in GitHub Issues; `docs/PROGRESS.md` is a short status summary.
- HTML validation and Lighthouse CI are added after the rebuild.
- Deployment stays GitHub Pages from `main`.
