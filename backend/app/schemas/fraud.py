from pydantic import BaseModel, Field


class FraudTransactionRequest(BaseModel):
    transaction_id: str = Field(min_length=1)
    customer_id: str = Field(min_length=1)
    amount: float = Field(ge=0)
    timestamp: str
    merchant_category: str
    channel: str
    device_id: str | None = None
    location: str | None = None
    account_age: float = Field(ge=0)
    transaction_velocity: float = Field(ge=0)
    historical_behavior_features: dict[str, float] = Field(default_factory=dict)


class FraudPredictionResponse(BaseModel):
    transaction_id: str
    fraud_probability: float
    decision: str
    threshold: float
    model_version: str
    explanation: list[str]


class FraudThresholdResponse(BaseModel):
    threshold: float
    target_metric: str
    rationale: str


class FraudDiagnosticsResponse(BaseModel):
    status: str
    notes: list[str]
