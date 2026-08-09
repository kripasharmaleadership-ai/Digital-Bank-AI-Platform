from pydantic import BaseModel, Field


class ModelMetadataResponse(BaseModel):
    model_name: str
    version: str
    stage: str
    created_at: str
    metrics: dict[str, float]
    artifact_uri: str


class ModelRegistryResponse(BaseModel):
    models: list[ModelMetadataResponse]
