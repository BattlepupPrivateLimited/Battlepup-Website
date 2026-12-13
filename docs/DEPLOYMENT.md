# Deployment

- Host: GitHub Pages, served from `main`.
- Domain: `www.battlepup.in`, set by `CNAME` (never rename or delete it).
- HTTPS: enforced by GitHub Pages.
- Flow: feature branch -> PR -> merge to `main` -> Pages publishes.
- `main` requires a successful Pages deployment before merge.

No build step and no separate deploy command.
