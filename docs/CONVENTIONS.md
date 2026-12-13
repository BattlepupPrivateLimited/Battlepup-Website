# Conventions

## Git

- Trunk-based: short-lived branches from `main`, merged back quickly.
- `main` is protected; merge through pull requests.
- Conventional commits: `type(scope): summary`
  - types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`
  - example: `docs: add architecture overview`
- One logical change per commit.

## Files

- lowercase-with-dashes for new files
- keep `CNAME` untouched

## Docs

- Markdown, short sentences, plain technical English
- one home per fact; link instead of copying
- update the doc that owns a fact when the fact changes

## Code

- follow the style of the file you edit
- new files: 2-space indentation
- no framework or build step unless documented
