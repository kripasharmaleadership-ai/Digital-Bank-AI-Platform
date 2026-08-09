from app.domain.customer.models import CustomerProfile
from app.repositories.customer_repository import CustomerRepository
from app.schemas.customer import CustomerChurnRequest


class CustomerService:
    def __init__(self, repository: CustomerRepository | None = None) -> None:
        self.repository = repository or CustomerRepository()

    def get_customer_profile(self, customer_id: str) -> CustomerProfile:
        return self.repository.get_profile(customer_id)

    def predict_churn(self, request: CustomerChurnRequest) -> dict[str, object]:
        score = min(0.95, max(0.05, 0.75 - request.monthly_usage_score * 0.5 + request.complaints_last_90d * 0.08 - request.tenure_months * 0.002))
        risk_level = "high" if score >= 0.7 else "medium" if score >= 0.4 else "low"
        return {
            "customer_id": request.customer_id,
            "churn_probability": round(score, 3),
            "risk_level": risk_level,
            "recommendation": "Engage with retention offer" if risk_level != "low" else "Maintain current engagement",
            "model_version": "placeholder-churn-v0",
        }

    def get_segment(self, customer_id: str) -> dict[str, object]:
        segment = "Affluent" if customer_id.endswith("8") else "Mass Market"
        return {
            "customer_id": customer_id,
            "segment": segment,
            "rationale": ["placeholder rules-based assignment"],
            "model_version": "placeholder-segmentation-v0",
        }
