from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoints() -> None:
    for path, expected in [("/health", "ok"), ("/ready", "ready"), ("/live", "alive")]:
        response = client.get(path)
        assert response.status_code == 200
        body = response.json()
        assert body["data"]["status"] == expected
        assert "request_id" in body["metadata"]
