from dataclasses import asdict

from fastapi import APIRouter

from app.core.logging import get_request_id
from app.ml.monitoring.metrics import prediction_count, prediction_errors, prediction_latency
from app.schemas.common import api_response
from app.schemas.credit import CreditRiskRequest
from app.services.credit_service import CreditService

router = APIRouter(prefix="/credit", tags=["credit-intelligence"])
service = CreditService()


@router.post("/risk/predict")
async def predict_credit_risk(request: CreditRiskRequest) -> dict[str, object]:
    try:
        with prediction_latency.time():
            prediction_count.inc()
            assessment = service.predict_risk(request)
        payload = asdict(assessment)
        return api_response(payload, get_request_id(), model_version=assessment.model_version)
    except Exception:
        prediction_errors.inc()
        raise
