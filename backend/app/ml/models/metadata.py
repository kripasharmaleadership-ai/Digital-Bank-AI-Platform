from dataclasses import dataclass


@dataclass(slots=True)
class ModelMetadata:
    model_name: str
    version: str
    stage: str
    created_at: str
    metrics: dict[str, float]
    artifact_uri: str
