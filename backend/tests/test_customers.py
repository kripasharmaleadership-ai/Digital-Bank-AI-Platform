from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_customer_routes() -> None:
    profile_response = client.get("/api/v1/customers/cust-1001")
    assert profile_response.status_code == 200
    assert profile_response.json()["data"]["customer_id"] == "cust-1001"

    churn_response = client.post(
        "/api/v1/customers/churn/predict",
        json={
            "customer_id": "cust-1001",
            "monthly_usage_score": 0.54,
            "complaints_last_90d": 1,
            "tenure_months": 18,
        },
    )
    assert churn_response.status_code == 200
    assert churn_response.json()["data"]["customer_id"] == "cust-1001"

    segment_response = client.get("/api/v1/customers/cust-1001/segment")
    assert segment_response.status_code == 200
    assert segment_response.json()["data"]["customer_id"] == "cust-1001"
