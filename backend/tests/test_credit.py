from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_credit_placeholder_prediction() -> None:
    response = client.post(
        "/api/v1/credit/risk/predict",
        json={
            "customer_id": "cust-1001",
            "age": 42,
            "annual_income": 82000,
            "employment_length": 7,
            "credit_utilization": 0.41,
            "existing_loans": 2,
            "missed_payments": 0,
            "credit_history_length": 12,
        },
    )
    assert response.status_code == 200
    body = response.json()
    assert body["data"]["customer_id"] == "cust-1001"
    assert body["data"]["risk_category"] in {"low", "medium", "high"}
