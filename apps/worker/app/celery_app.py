import os

from celery import Celery

redis_url = os.environ.get("REDIS_URL", "redis://localhost:6379/0")

celery_app = Celery(
    "lawbotics_worker",
    broker=redis_url,
    backend=redis_url,
    include=["app.tasks.example"],
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    # One failed task must not silently vanish — PRD §8 "No silent
    # document-processing failures".
    task_acks_late=True,
    task_reject_on_worker_lost=True,
)
