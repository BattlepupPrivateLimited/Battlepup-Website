# Contributing

## Branching model

```
feature/*  ->  develop  ->  main
```

- **`main`** is the stable line. It is protected: changes land only through a pull request.
- **`develop`** is the integration branch. Day-to-day work is merged here first.
- **`feature/*`** are short-lived branches for individual changes.

## Workflow

1. Start from an up-to-date `develop`:

   ```sh
   git checkout develop
   git pull
   git checkout -b feature/my-change
   ```

2. Make your changes and commit them.
3. Push the branch and open a pull request **into `develop`**.
4. Once reviewed and merged, `develop` is periodically merged into `main`
   through a pull request (e.g. when a batch of changes is ready to ship):

   ```sh
   git checkout develop
   git pull
   git checkout main
   git pull
   git merge --no-ff develop
   git push
   ```

   (Or open a PR from `develop` to `main` on GitHub.)

## Rules

- Never commit directly to `main`; it is protected.
- Keep feature branches small and short-lived.
- Rebase or merge `develop` into your feature branch before opening a PR if it has drifted.
- Write clear commit messages describing *what* changed and *why*.

## Releases (optional)

If you later need versioned releases, cut a short-lived `release/x.y` branch
from `develop` for final stabilization, then merge it into `main` and tag it.
