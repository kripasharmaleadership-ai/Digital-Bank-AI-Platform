from dataclasses import dataclass, field


@dataclass(slots=True)
class FraudAssessment:
    transaction_id: str
    fraud_probability: float
    decision: str
    threshold: float
    model_version: str
    explanation: list[str] = field(default_factory=list)
