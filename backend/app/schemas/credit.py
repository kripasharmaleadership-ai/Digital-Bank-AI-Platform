from pydantic import BaseModel, Field


class CreditRiskRequest(BaseModel):
    customer_id: str = Field(min_length=1)
    age: int = Field(ge=18, le=120)
    annual_income: float = Field(ge=0)
    employment_length: float = Field(ge=0)
    credit_utilization: float = Field(ge=0, le=1)
    existing_loans: int = Field(ge=0)
    missed_payments: int = Field(ge=0)
    credit_history_length: float = Field(ge=0)


class CreditRiskResponse(BaseModel):
    customer_id: str
    risk_probability: float
    risk_category: str
    recommendation: str
    model_version: str
    top_risk_factors: list[str]
