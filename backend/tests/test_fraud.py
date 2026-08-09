from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_fraud_placeholder_prediction() -> None:
    response = client.post(
        "/api/v1/fraud/predict",
        json={
            "transaction_id": "txn-2001",
            "customer_id": "cust-1001",
            "amount": 1250,
            "timestamp": "2026-08-09T10:00:00Z",
            "merchant_category": "electronics",
            "channel": "ecommerce",
            "device_id": "device-123",
            "location": "US",
            "account_age": 14,
            "transaction_velocity": 4,
            "historical_behavior_features": {"chargeback_ratio": 0.01},
        },
    )
    assert response.status_code == 200
    body = response.json()
    assert body["data"]["transaction_id"] == "txn-2001"
    assert body["data"]["decision"] in {"allow", "block"}
