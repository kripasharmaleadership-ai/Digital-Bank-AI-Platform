from dataclasses import dataclass, field


@dataclass(slots=True)
class CreditRiskAssessment:
    customer_id: str
    risk_probability: float
    risk_category: str
    recommendation: str
    model_version: str
    top_risk_factors: list[str] = field(default_factory=list)
