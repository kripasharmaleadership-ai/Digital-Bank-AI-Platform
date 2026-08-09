from __future__ import annotations

import contextvars
import json
import logging
import sys
from datetime import datetime, timezone

_request_id_var: contextvars.ContextVar[str] = contextvars.ContextVar("request_id", default="-")


class JsonFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        payload = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "log_level": record.levelname,
            "service": getattr(record, "service", "digital-bank-ai-platform"),
            "request_id": getattr(record, "request_id", get_request_id()),
            "message": record.getMessage(),
        }
        return json.dumps(payload)


def configure_logging(log_level: str = "info") -> None:
    root_logger = logging.getLogger()
    root_logger.setLevel(log_level.upper())
    root_logger.handlers.clear()

    handler = logging.StreamHandler(sys.stdout)
    handler.setFormatter(JsonFormatter())
    root_logger.addHandler(handler)


def set_request_id(request_id: str | None) -> contextvars.Token[str]:
    if request_id is None:
        request_id = "-"
    return _request_id_var.set(request_id)


def reset_request_id(token: contextvars.Token[str]) -> None:
    _request_id_var.reset(token)


def get_request_id() -> str:
    return _request_id_var.get()
