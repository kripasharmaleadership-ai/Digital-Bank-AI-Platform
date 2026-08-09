from fastapi import APIRouter

from app.core.logging import get_request_id
from app.schemas.common import api_response

router = APIRouter(tags=["health"])


@router.get("/health")
async def health() -> dict[str, object]:
    return api_response({"status": "ok"}, get_request_id(), model_version="n/a")


@router.get("/ready")
async def ready() -> dict[str, object]:
    return api_response({"status": "ready"}, get_request_id(), model_version="n/a")


@router.get("/live")
async def live() -> dict[str, object]:
    return api_response({"status": "alive"}, get_request_id(), model_version="n/a")
