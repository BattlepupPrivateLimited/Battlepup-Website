# Troubleshooting

## Page not updating after merge

GitHub Pages deploys from `main`. Check the Pages deployment status in the
repo's Actions/Environments, and wait a few minutes. Hard-refresh the browser.

## `gh pr create` fails with permission errors

Check `gh auth status` and the token scopes. The account needs PR access;
if the CLI token is restricted, re-login or use a token with pull-request
permission, or open the PR in the browser.

## Local preview shows wrong page

Run the server from the repo root (`python -m http.server 8080`) and open
`http://localhost:8080`. Port conflicts: pick another port.

## Wrong branch / old content

`main` serves the old site until `reset/restart` is merged. Check
`git branch --show-current` before editing.
