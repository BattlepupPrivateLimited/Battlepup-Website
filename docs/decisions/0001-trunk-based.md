# ADR 0001: Trunk-based development

Date: 2026-12-14. Status: accepted.

## Context

The repo previously used a `develop` branch. The maintainer wants a simple model.

## Decision

- `main` is the trunk and is protected (PR required).
- Short-lived branches merge back quickly.
- Conventional commits.

See `CONVENTIONS.md` and `CONTRIBUTING.md`.
