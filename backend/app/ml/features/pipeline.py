from typing import Any


def build_features(raw_data: dict[str, Any]) -> dict[str, Any]:
    return {"features": raw_data, "status": "placeholder"}


def validate_features(features: dict[str, Any]) -> bool:
    return True


def transform_features(raw_data: dict[str, Any]) -> dict[str, Any]:
    return build_features(raw_data)
