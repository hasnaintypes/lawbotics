# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

LawBotics is an AI-powered contract review workspace for small law firms and independent lawyers — not a legal-advice bot (see `docs/product/01-PRD.md` for the full product spec: problem, positioning, MVP scope, roadmap). The repo is a pnpm/Turborepo monorepo, currently mid-build: most of the Next.js surface (auth, settings, org onboarding) is implemented; `apps/api` (FastAPI) and `apps/worker` (Celery) are scaffolds, and the AI contract-review features in the PRD are not yet built.

License is proprietary/all-rights-reserved (not the MIT starter it was forked from).

## Product docs

Product/business documentation for this project (PRD, architecture, roadmap, decisions, etc.) lives in the Obsidian vault, owned by `solo-cto-agent`, and is only symlinked here for convenience at `docs/product` (gitignored — not part of this repo's history). **Do not create or edit product docs in this repo** (no new `docs/PRD.md`, `ROADMAP.md`, etc.) — any agent or session working in this repo that needs to propose a product/roadmap change should flag it for a `solo-cto-agent` session rather than writing it here. `docs/guides/` (the Better Auth implementation guides) is unaffected by this — those are developer-facing technical docs, not product docs, and stay in this repo as before.

## Commands

```bash
pnpm install                 # install deps (pnpm 11, Node >=22)
cp .env.example .env.local   # copy env defaults

pnpm auth:generate           # regenerate packages/database/src/schema/auth.ts from packages/auth/src/auth.ts
pnpm db:push                 # sync schema to DB directly (dev only, never prod)
pnpm db:generate             # diff schema -> write a new drizzle migration
pnpm db:migrate              # apply pending migrations
pnpm db:studio               # open Drizzle Studio

pnpm dev                     # turbo dev — all apps
pnpm build / lint / typecheck / test   # turbo-orchestrated, run across the whole workspace

pnpm env:check                # validate required env vars are present
pnpm dedupe:check             # detect duplicated deps across the workspace
```

Scope any of the above to one workspace with `pnpm --filter <name> <script>`, e.g.:

```bash
pnpm --filter @workspace/database test         # vitest watch
pnpm --filter @workspace/database test:run     # vitest run (CI mode)
pnpm --filter @workspace/database test:run -- schema.test.ts   # single file
pnpm --filter @workspace/auth test:run
pnpm --filter @workspace/app dev               # just apps/app
```

Python apps (`apps/api`, `apps/worker`) are **not** part of the pnpm/Turbo graph — they have their own `pyproject.toml`/`uv.lock` and are managed with `uv` from their own directory.

## Architecture

### Monorepo layout

- `apps/web` — public marketing site (Next.js, content-collections for MDX blog/changelog, no auth)
- `apps/app` — the authenticated product (Next.js). Route groups: `(protected)` (gated by `proxy.ts`) vs `(unprotected)/(auth)` (login/signup/etc.)
- `apps/admin` — platform administration, currently a minimal Next.js shell
- `apps/docs` — Fumadocs documentation site
- `apps/api` — FastAPI backend scaffold; verifies Better Auth JWTs, owns future business logic (see PRD §7)
- `apps/worker` — Celery backend scaffold for async document/AI processing (see PRD §7)
- `packages/auth` — Better Auth config; **single source of truth**, see below
- `packages/database` — Drizzle ORM schema + migrations; the `auth.ts` schema file is CLI-generated, never hand-edit it
- `packages/storage` — Neon Object Storage (S3-compatible, via `files-sdk`), branch-scoped buckets declared in root `neon.ts`
- `packages/email` — React Email templates; console transport in dev, Resend in prod
- `packages/ui` — shadcn/ui ("radix-nova" style) + Tailwind v4 design tokens, shared by every Next.js app
- `packages/env` — Zod-validated server/client env, loaded lazily (fails at runtime on first access, not at import/build time)
- `packages/cookies`, `packages/utils` — small shared utilities

`pnpm-workspace.yaml` uses a strict dependency **catalog** — add/bump shared versions there, not per-package `package.json`.

### Auth: Better Auth, custom org/membership layer, JWT bridge to Python

- All Better Auth config lives in `packages/auth/src/auth.ts`. Routes/components import from `@workspace/auth`, never configure auth inline.
- Drizzle adapter + Postgres. Email verification is enforced (`requireEmailVerification: true`). Session: 7-day expiry, 1-day `updateAge`.
- The **Better Auth organization plugin is intentionally not used** — `docs/guides/better-auth/org.md` documents known upstream bugs (auto-create-on-signup hook, `useActiveOrganization` stale cache) that ruled it out.
- Multi-tenancy is instead a **plain application schema**: `packages/database/src/schema/organizations.ts` defines `organization`, `membership` (role enum: `owner`/`admin`/`senior_lawyer`/`lawyer`/`paralegal`/`viewer`), and `invitation`, all referencing Better Auth's `user.id` directly — not a Better Auth plugin table. Helpers (`getActiveMembership`, `hasRole`) live in `packages/auth/src/membership.ts`.
  - ⚠️ `docs/guides/better-auth/index.md` and `org.md` still describe the repo as "single-tenant, no org schema" — that's now stale relative to `organizations.ts` and the onboarding flow below. Trust the code over those docs for org/membership questions; the docs are accurate about the Better Auth *plugin* not being used.
- The `jwt()` plugin publishes `/api/auth/jwks` so `apps/api` (FastAPI) can verify sessions **statelessly** — signature + issuer + audience only, no DB/network call back into Next.js. See `apps/api/app/core/security.py` (`PyJWKClient`, EdDSA) for the verification side.
- `apps/app/proxy.ts` (Next.js 16 renamed `middleware.ts` → `proxy.ts`) is the auth gate: redirects unauthenticated users on protected prefixes to `/login`, unverified users to `/verify-email`, and verified users with no org membership to `/onboarding/organization` (checked via an internal `GET /api/membership/status` call, kept as HTTP rather than a direct DB query so the edge-compatible proxy doesn't need `DATABASE_URL`/`pg`).
- Read `docs/guides/better-auth/pitfalls.md` before changing anything in `packages/auth` or `schema/auth.ts` — it documents the fire-and-forget email pattern and other locked-in gotchas; `docs/guides/better-auth/index.md` lists which decisions are locked and why.

### Database

- `packages/database/src/schema/` is the single source of truth: `auth.ts` (generated, includes the Better Auth `jwks` key-storage table) + `organizations.ts` (hand-written).
- Tests run against **pg-mem** by default (no Docker needed); set `TEST_DATABASE_URL` to run the same suite against a real Postgres instead (see `packages/database/tests/setup.ts`).

### apps/app specifics

- `apps/app/AGENTS.md` (pulled in via `CLAUDE.md` there): this app runs a Next.js version with breaking API/convention changes from training data — check `node_modules/next/dist/docs/` before writing Next.js code in `apps/app`.
- shadcn style is `radix-nova`; use the `ui`/`components`/`lib`/`hooks` aliases from `components.json`, pulling shared primitives from `@workspace/ui/components/*` rather than reinventing them per app.

### Object storage

- `neon.ts` (root) declares buckets (`uploads`, currently private); `.neon` holds the local branch/project pointer and is gitignored, like `.env.local`.
- `packages/storage` wraps `files-sdk`'s Neon adapter — buckets are branch-scoped, so each Neon branch gets its own isolated storage, wired from `AWS_*` env vars that `neon checkout`/`neon deploy` populate.

### Release process

- Changesets (`pnpm changeset`) gate releases: CI fails a PR with workspace changes and no changeset (`pnpm changeset status --since master`). `.github/workflows/release.yml` opens/updates a "Version Packages" PR on `master`; no publish step since every package is private.
