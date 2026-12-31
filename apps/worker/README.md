# `apps/worker`

Asynchronous document and AI processing (PRD §7, §6.1 pipeline): parsing,
OCR, clause/party extraction, risk analysis, embeddings, document comparison.
Celery, Redis broker + result backend.

## Status

Scaffold only: a `ping` smoke-test task proving the Celery app is wired.
The real pipeline tasks (ingestion → extraction → classification → risk →
recommendations, per PRD §6.1) land once the Contracts/Documents DB schema
exists in `apps/api`.

## Run

Requires Redis locally (`docker run -p 6379:6379 redis` or similar).

```bash
cd apps/worker
uv sync
uv run celery -A app.celery_app worker --loglevel=info --pool=solo
```

(`--pool=solo` is for local Windows dev; drop it on Linux/macOS or in
production, where the default prefork pool works.)

## Test

```bash
cd apps/worker
uv run pytest
```

Tests use `task_always_eager`, so they don't need a running Redis instance.

## Env

`REDIS_URL` (defaults to `redis://localhost:6379/0`) — add it to the root
`.env` alongside `DATABASE_URL`.
