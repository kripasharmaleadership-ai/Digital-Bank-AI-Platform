from app.domain.fraud.models import FraudAssessment
from app.repositories.fraud_repository import FraudRepository
from app.schemas.fraud import FraudTransactionRequest


class FraudService:
    def __init__(self, repository: FraudRepository | None = None) -> None:
        self.repository = repository or FraudRepository()

    def predict_fraud(self, request: FraudTransactionRequest) -> FraudAssessment:
        score = 0.08
        score += min(request.amount / 5000, 0.4)
        score += min(request.transaction_velocity / 20, 0.25)
        if request.channel.lower() in {"card-not-present", "ecommerce"}:
            score += 0.1
        if request.account_age < 6:
            score += 0.08
        if request.historical_behavior_features.get("chargeback_ratio", 0) > 0.02:
            score += 0.08
        score = max(0.01, min(score, 0.99))

        threshold = 0.62
        decision = "block" if score >= threshold else "allow"
        assessment = FraudAssessment(
            transaction_id=request.transaction_id,
            fraud_probability=round(score, 3),
            decision=decision,
            threshold=threshold,
            model_version="placeholder-fraud-v0",
            explanation=self._explanation(request),
        )
        return self.repository.save_placeholder_assessment(assessment)

    def get_thresholds(self) -> dict[str, object]:
        return {
            "threshold": 0.62,
            "target_metric": "precision_recall_balance",
            "rationale": "Placeholder threshold chosen for educational scaffold",
        }

    def get_metrics(self) -> dict[str, object]:
        return {
            "fraud_detection_rate": 0.0,
            "false_positive_rate": 0.0,
            "model_version": "placeholder-fraud-v0",
        }

    def get_diagnostics(self) -> dict[str, object]:
        return {
            "status": "ok",
            "notes": ["This endpoint will later surface drift, feature quality, and explanation checks."],
        }

    def _explanation(self, request: FraudTransactionRequest) -> list[str]:
        explanation = ["placeholder rules-based assessment"]
        if request.amount > 1000:
            explanation.append("high_transaction_amount")
        if request.transaction_velocity > 5:
            explanation.append("elevated_velocity")
        return explanation
