from __future__ import annotations

from datetime import datetime, timezone

from app.ml.models.metadata import ModelMetadata


class InMemoryModelRegistry:
    def __init__(self) -> None:
        self._models: list[ModelMetadata] = [
            ModelMetadata(
                model_name="credit-risk-placeholder",
                version="v0.1.0",
                stage="staging",
                created_at=datetime.now(timezone.utc).isoformat(),
                metrics={"accuracy": 0.0},
                artifact_uri="inmemory://credit-risk-placeholder",
            ),
            ModelMetadata(
                model_name="fraud-detection-placeholder",
                version="v0.1.0",
                stage="staging",
                created_at=datetime.now(timezone.utc).isoformat(),
                metrics={"precision": 0.0},
                artifact_uri="inmemory://fraud-detection-placeholder",
            ),
        ]

    def list_models(self) -> list[ModelMetadata]:
        return self._models

    def get_model(self, model_name: str) -> ModelMetadata | None:
        for model in self._models:
            if model.model_name == model_name:
                return model
        return None
