# Architecture

## Stack (from the product development document)

| Layer | Choice |
|---|---|
| Frontend | Next.js App Router + TypeScript |
| Styling | Tailwind CSS |
| Client state/data | TanStack Query |
| PWA | Serwist or next-pwa (decide before implementation) |
| Offline storage | IndexedDB via `idb` |
| Map | Start with SVG; MapLibre GL JS can be introduced later |
| Backend | Node.js + Fastify + TypeScript |
| Validation | Zod, shared through `packages/shared` |
| ORM/database | Prisma + PostgreSQL |
| Cache | Redis, optional for MVP |
| Realtime | Server-Sent Events, with polling fallback |
| Push | Web Push (VAPID) |
| Auth | 15-minute JWT access token + refresh token in httpOnly cookie; Argon2 password hashing |
| Monitoring | Sentry + UptimeRobot |
| CI/tooling | GitHub Actions, ESLint, Prettier, Vitest, Playwright |

## Applications

- `apps/web` owns all browser experiences: resident PWA, guard tablet, visitor page and admin panel.
- `apps/api` owns business rules, authentication, persistence and API endpoints.
- `packages/shared` owns cross-application contracts such as Zod request/response schemas and shared types.

## Route groups

The frontend should keep the four experiences in one Next.js app, separated by route groups and layouts. Public visitor routes must not expose private estate data before admission is confirmed.

## Contract-first integration

Before implementing a feature across both apps, agree on:
1. endpoint and HTTP method
2. request schema
3. success response schema
4. error response shape
5. authentication/role requirements
6. loading, empty and failure behaviour

Mock the agreed response in the frontend while the API is being built.
