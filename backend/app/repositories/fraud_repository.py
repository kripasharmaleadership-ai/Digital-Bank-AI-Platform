from app.domain.fraud.models import FraudAssessment


class FraudRepository:
    def save_placeholder_assessment(self, assessment: FraudAssessment) -> FraudAssessment:
        return assessment
