from app.domain.customer.models import CustomerProfile


class CustomerRepository:
    def get_profile(self, customer_id: str) -> CustomerProfile:
        return CustomerProfile(
            customer_id=customer_id,
            full_name="Placeholder Customer",
            segment="Mass Market",
            product_relationships=["Checking Account", "Debit Card"],
            transaction_summary={"monthly_spend": 2450.0, "monthly_income": 5800.0},
            digital_engagement={"mobile_app_sessions": 24, "web_logins": 12},
            risk_indicators=["low_product_depth"],
        )
