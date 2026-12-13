# Architecture

Static marketing site. No server, database or build step.

## Overview

- HTML pages served as files
- CSS in `styles/`
- vanilla JS in `scripts/`
- assets (icons, logos, locales) in `assets/`
- hosted on GitHub Pages
- `CNAME` maps the custom domain `www.battlepup.in`

## Deployment

Push to `main` -> GitHub Pages publishes. `main` is protected, so changes arrive
through pull requests. A successful Pages deployment is required before merge.

## Layout

Being rebuilt. The previous layout was `index.html` plus `pages/`, `styles/`,
`scripts/` and `assets/`. The new layout will be recorded here once decided.

## Decisions

Architecture decisions are recorded as short notes here as they are made.
