from dataclasses import asdict

from fastapi import APIRouter, HTTPException

from app.core.logging import get_request_id
from app.repositories.model_registry import InMemoryModelRegistryRepository
from app.schemas.common import api_response

router = APIRouter(prefix="/models", tags=["ml-operations"])
registry = InMemoryModelRegistryRepository()


@router.get("")
async def list_models() -> dict[str, object]:
    models = [asdict(model) for model in registry.list_models()]
    return api_response({"models": models}, get_request_id())


@router.get("/{model_name}")
async def get_model(model_name: str) -> dict[str, object]:
    model = registry.get_model(model_name)
    if model is None:
        raise HTTPException(status_code=404, detail="Model not found")
    return api_response(asdict(model), get_request_id(), model_version=model.version)
