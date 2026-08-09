from app.domain.credit.models import CreditRiskAssessment


class CreditRepository:
    def save_placeholder_assessment(self, assessment: CreditRiskAssessment) -> CreditRiskAssessment:
        return assessment
