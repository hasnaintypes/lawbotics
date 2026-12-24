# `apps/api`

LawBotics business backend (PRD §7): auth verification, organization/user
authorization, contract management, review lifecycle, playbooks, approvals,
notifications, analytics. FastAPI, Python 3.12+.

## Status

Scaffold only: health check + CORS wired to the same `ALLOWED_ORIGINS` the
Next.js apps use. No database models yet — ORM choice below.

## ORM decision

PRD §7 says to validate the Python Prisma client before committing to it,
falling back to SQLAlchemy 2.0 otherwise. Going with **SQLAlchemy 2.0**
directly: Prisma's Python client is community-maintained and not kept in
lockstep with upstream Prisma, which is exactly the unvalidated-risk PRD §13
flags. SQLAlchemy 2.0 is the safer default for a backend this central. Add it
(`sqlalchemy[asyncio]`, `asyncpg`, `alembic`) when the first database models
land — not in this scaffold, to avoid unused dependencies.

## Run

```bash
cd apps/api
uv sync
uv run uvicorn app.main:app --reload --port 8000
```

## Test

```bash
cd apps/api
uv run pytest
```

Reads the monorepo's root `.env` (`DATABASE_URL`, `ALLOWED_ORIGINS`) — see
`.env.example` at the repo root. No API-specific env vars yet.
