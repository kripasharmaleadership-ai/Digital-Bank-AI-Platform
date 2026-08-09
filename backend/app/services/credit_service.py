from app.domain.credit.models import CreditRiskAssessment
from app.repositories.credit_repository import CreditRepository
from app.schemas.credit import CreditRiskRequest


class CreditService:
    def __init__(self, repository: CreditRepository | None = None) -> None:
        self.repository = repository or CreditRepository()

    def predict_risk(self, request: CreditRiskRequest) -> CreditRiskAssessment:
        score = 0.12
        score += request.credit_utilization * 0.45
        score += min(request.missed_payments * 0.08, 0.35)
        score += max(0.0, 0.18 - request.annual_income / 250000)
        score += max(0.0, 0.12 - request.employment_length / 100)
        score += max(0.0, 0.05 - request.credit_history_length / 200)
        score = max(0.02, min(score, 0.98))

        if score >= 0.7:
            category = "high"
            recommendation = "Review manually and require stronger underwriting controls"
        elif score >= 0.4:
            category = "medium"
            recommendation = "Consider additional verification"
        else:
            category = "low"
            recommendation = "Proceed with standard review"

        assessment = CreditRiskAssessment(
            customer_id=request.customer_id,
            risk_probability=round(score, 3),
            risk_category=category,
            recommendation=recommendation,
            model_version="placeholder-credit-risk-v0",
            top_risk_factors=self._top_risk_factors(request),
        )
        return self.repository.save_placeholder_assessment(assessment)

    def _top_risk_factors(self, request: CreditRiskRequest) -> list[str]:
        factors: list[str] = []
        if request.credit_utilization >= 0.7:
            factors.append("high_credit_utilization")
        if request.missed_payments > 0:
            factors.append("missed_payments")
        if request.annual_income < 50000:
            factors.append("lower_income_band")
        if request.existing_loans >= 3:
            factors.append("multiple_existing_loans")
        return factors or ["placeholder_rules_based_assessment"]
