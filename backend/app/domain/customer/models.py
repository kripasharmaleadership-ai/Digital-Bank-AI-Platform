from dataclasses import dataclass, field


@dataclass(slots=True)
class CustomerProfile:
    customer_id: str
    full_name: str
    segment: str
    product_relationships: list[str] = field(default_factory=list)
    transaction_summary: dict[str, float] = field(default_factory=dict)
    digital_engagement: dict[str, float] = field(default_factory=dict)
    risk_indicators: list[str] = field(default_factory=list)
