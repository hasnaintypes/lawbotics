from app.celery_app import celery_app


@celery_app.task(name="app.tasks.example.ping", bind=True, max_retries=3)
def ping(self) -> str:
    """Smoke-test task proving the worker is wired to the broker."""
    return "pong"
