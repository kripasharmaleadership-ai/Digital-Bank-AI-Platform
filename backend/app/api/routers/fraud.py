from dataclasses import asdict

from fastapi import APIRouter

from app.core.logging import get_request_id
from app.ml.monitoring.metrics import prediction_count, prediction_errors, prediction_latency
from app.schemas.common import api_response
from app.schemas.fraud import FraudTransactionRequest
from app.services.fraud_service import FraudService

router = APIRouter(prefix="/fraud", tags=["fraud-intelligence"])
service = FraudService()


@router.post("/predict")
async def predict_fraud(request: FraudTransactionRequest) -> dict[str, object]:
    try:
        with prediction_latency.time():
            prediction_count.inc()
            assessment = service.predict_fraud(request)
        return api_response(asdict(assessment), get_request_id(), model_version=assessment.model_version)
    except Exception:
        prediction_errors.inc()
        raise


@router.get("/thresholds")
async def thresholds() -> dict[str, object]:
    payload = service.get_thresholds()
    return api_response(payload, get_request_id())


@router.get("/metrics")
async def metrics() -> dict[str, object]:
    payload = service.get_metrics()
    return api_response(payload, get_request_id())


@router.get("/diagnostics")
async def diagnostics() -> dict[str, object]:
    payload = service.get_diagnostics()
    return api_response(payload, get_request_id())
