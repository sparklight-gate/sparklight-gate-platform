# Setup notes

This is a repository foundation, not the complete product implementation.

1. Run `corepack enable`.
2. Run `pnpm install` from the repository root.
3. Generate and commit `pnpm-lock.yaml` by running `pnpm install`.
4. Create `.env` files from the examples; never commit secrets.
5. The web app uses Tailwind CSS v3 configuration. Keep the Tailwind major version consistent with the config until intentionally migrating.
6. The API health route is a minimal integration smoke test.
7. Before production, add Prisma schema/migrations, full auth, CORS/cookie configuration, tests, security headers and deployment secrets.
8. The root ESLint flat config uses the Next.js Core Web Vitals rules. Add project-specific overrides as the API and shared package grow.
9. Decide Serwist vs next-pwa before implementing the service worker. The product document lists both as alternatives.
