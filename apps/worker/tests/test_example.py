from app.celery_app import celery_app
from app.tasks.example import ping


def test_ping_runs_without_a_broker() -> None:
    # task_always_eager runs the task inline, no Redis needed for this check.
    celery_app.conf.task_always_eager = True
    result = ping.delay()
    assert result.get(timeout=5) == "pong"
