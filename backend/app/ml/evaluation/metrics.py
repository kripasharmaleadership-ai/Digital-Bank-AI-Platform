from __future__ import annotations


def evaluate_classification(predictions: list[float], labels: list[int]) -> dict[str, float]:
    if not predictions:
        return {"accuracy": 0.0, "precision": 0.0, "recall": 0.0}
    return {"accuracy": 0.0, "precision": 0.0, "recall": 0.0}
