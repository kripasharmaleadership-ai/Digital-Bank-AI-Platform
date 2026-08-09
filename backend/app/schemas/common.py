from __future__ import annotations

from datetime import datetime, timezone
from typing import Any


def api_response(data: Any, request_id: str, model_version: str | None = None) -> dict[str, Any]:
    return {
        "data": data,
        "metadata": {
            "request_id": request_id,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "model_version": model_version,
        },
    }
