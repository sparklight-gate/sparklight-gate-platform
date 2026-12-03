# Contributing

## Branches

- `main` — production-ready
- `develop` — integration
- `feature/<area>-<description>` — feature work
- `fix/<area>-<description>` — bug fixes
- `chore/<description>` — tooling/maintenance

Examples:
- `feature/web-resident-login`
- `feature/api-auth`
- `feature/shared-invite-schema`

## Daily workflow

```bash
git checkout develop
git pull origin develop
git checkout -b feature/<your-branch-name>

# make changes
pnpm lint
pnpm typecheck
pnpm test

git add .
git commit -m "feat(web): add resident login"
git push -u origin feature/<your-branch-name>
```

Open a PR into `develop`. Do not push directly to `main` or `develop`.

## Commit convention

Use Conventional Commit prefixes:

- `feat`: new functionality
- `fix`: bug fix
- `chore`: maintenance/tooling
- `docs`: documentation
- `test`: tests
- `refactor`: code restructuring

Examples:
- `feat(web): add resident login`
- `feat(api): implement invite creation`
- `chore(repo): configure pnpm workspace`

## Review expectations

The other developer reviews each PR. Review for correctness, security, readability, tests and API-contract consistency. Keep PRs small enough to review comfortably.
