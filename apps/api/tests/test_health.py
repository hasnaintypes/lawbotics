from fastapi.testclient import TestClient

from app.core.config import Settings
from app.main import app


def test_health() -> None:
    client = TestClient(app)
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_cors_origins_parses_comma_separated_list() -> None:
    settings = Settings(allowed_origins="http://a.com, http://b.com,http://c.com")
    assert settings.cors_origins == ["http://a.com", "http://b.com", "http://c.com"]
