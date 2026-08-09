from dataclasses import asdict

from fastapi import APIRouter

from app.core.logging import get_request_id
from app.schemas.common import api_response
from app.schemas.customer import CustomerChurnRequest
from app.services.customer_service import CustomerService
from app.ml.monitoring.metrics import prediction_count, prediction_latency

router = APIRouter(prefix="/customers", tags=["customer-intelligence"])
service = CustomerService()


@router.get("/{customer_id}")
async def get_customer(customer_id: str) -> dict[str, object]:
    profile = service.get_customer_profile(customer_id)
    return api_response(asdict(profile), get_request_id())


@router.post("/churn/predict")
async def predict_churn(request: CustomerChurnRequest) -> dict[str, object]:
    with prediction_latency.time():
        prediction_count.inc()
        payload = service.predict_churn(request)
    return api_response(payload, get_request_id(), model_version=str(payload.get("model_version")))


@router.get("/{customer_id}/segment")
async def get_customer_segment(customer_id: str) -> dict[str, object]:
    payload = service.get_segment(customer_id)
    return api_response(payload, get_request_id(), model_version=str(payload.get("model_version")))
