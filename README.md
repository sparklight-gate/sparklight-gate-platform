# Sparklight Gate

Sparklight Gate is a visitor access management platform for gated estates.

## Repository structure

- `apps/web` — Next.js App Router frontend (resident, guard, visitor and admin experiences)
- `apps/api` — Fastify REST API
- `packages/shared` — shared Zod schemas and TypeScript types
- `docs` — engineering decisions, API contract and contribution guide

## Prerequisites

- Node.js 20+
- pnpm 10+
- Git

## Getting started

```bash
corepack enable
pnpm install
```

Copy each `.env.example` to `.env` in the relevant app and fill in local values.

Run both applications:

```bash
pnpm dev
```

Or run separately:

```bash
pnpm dev:web
pnpm dev:api
```

## Branch workflow

- `main`: production-ready code only
- `develop`: shared integration branch
- `feature/*`: individual feature work
- `fix/*`: bug fixes
- `chore/*`: tooling and maintenance

Never commit directly to `main` or `develop`. Open a pull request and wait for CI checks and review.

## Pull request checklist

- [ ] Scope is clear and focused
- [ ] Relevant tests added or updated
- [ ] Lint and typecheck pass
- [ ] No secrets or `.env` files committed
- [ ] API contract changes documented
- [ ] Screenshots added for UI changes where useful

See `docs/CONTRIBUTING.md` and `docs/ARCHITECTURE.md`.
