# ADR 0002: Restart the site

Date: 2026-12-14. Status: accepted.

## Context

The old site is immature; the maintainer wants a full restart.

## Decision

- Only `CNAME` survives the reset.
- The reset happens on branch `reset/restart` (PR #1); `main` keeps serving
  the old site until the rebuild is ready to merge.
- Old content stays in git history only (no archive branch).
