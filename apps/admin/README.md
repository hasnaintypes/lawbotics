# `apps/admin`

Platform administration app (PRD §3 Module 15): registered organizations, user
accounts, subscriptions, platform usage, AI job monitoring, system errors.

## Status

Scaffold only. Not yet wired to auth — gating platform-admin access depends on
the Clerk vs. Better Auth decision for the rest of the monorepo. Admin access
must be separately protected and audited once that's settled; do not expose
this app publicly until it is.

## Run

```bash
pnpm --filter admin dev
```
