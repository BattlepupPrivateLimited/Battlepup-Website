# Security

This is a static site: no server code, accounts, payments or user data collection.

- Never commit secrets, tokens or private keys.
- Keep `CNAME` and branch protection on `main` (PR required, signed commits).
- Self-host fonts; avoid third-party scripts unless there is a clear need.
- If a third-party embed is ever added, review what it loads and document it here.
- Report a vulnerability to the maintainer privately (see Contact page details
  in git history / `docs/REQUIREMENTS.md` entity info). Do not open a public issue.
