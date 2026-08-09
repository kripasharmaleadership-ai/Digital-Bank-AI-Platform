from pydantic import BaseModel, Field


class CustomerChurnRequest(BaseModel):
    customer_id: str = Field(min_length=1)
    monthly_usage_score: float = Field(ge=0, le=1)
    complaints_last_90d: int = Field(ge=0)
    tenure_months: int = Field(ge=0)


class CustomerProfileResponse(BaseModel):
    customer_id: str
    full_name: str
    segment: str
    product_relationships: list[str]
    transaction_summary: dict[str, float]
    digital_engagement: dict[str, float]
    risk_indicators: list[str]


class CustomerChurnResponse(BaseModel):
    customer_id: str
    churn_probability: float
    risk_level: str
    recommendation: str
    model_version: str


class CustomerSegmentResponse(BaseModel):
    customer_id: str
    segment: str
    rationale: list[str]
    model_version: str
