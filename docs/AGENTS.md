# Agents

Instructions for agents working in this repository.

## Read first

- `docs/VISION.md` - what the site is for
- `docs/REQUIREMENTS.md` - what it must do
- `docs/ARCHITECTURE.md` - how it is built
- `docs/CONVENTIONS.md` - style and git rules
- `docs/DEFINITION_OF_DONE.md` - when a change is finished

## Rules

- Static site only: HTML, CSS, vanilla JS. No framework or build step unless `docs/TECH_STACK.md` changes.
- Keep `CNAME` (`www.battlepup.in`). Never rename or delete it.
- `main` is trunk and is protected. Work on a short-lived branch and open a PR.
- Use conventional commits (`docs/CONVENTIONS.md`).
- Update docs when behavior, structure or decisions change.
- Never commit secrets. Public contact details on the site are intentional.

## Layout

- `docs/` - all documentation
- `.opencode/` - agent config, commands and subagents
