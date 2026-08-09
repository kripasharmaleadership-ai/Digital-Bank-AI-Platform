FROM cgr.dev/chainguard/python:latest-dev AS builder

WORKDIR /build
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

COPY pyproject.toml README.md ./
COPY backend ./backend
RUN python -m pip install --upgrade pip && python -m pip wheel --no-deps --wheel-dir /wheels .

FROM cgr.dev/chainguard/python:latest AS runtime

WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

COPY --from=builder /wheels /wheels
RUN python -m pip install --upgrade pip && python -m pip install --no-cache-dir /wheels/* && rm -rf /wheels

COPY backend ./backend
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--app-dir", "backend"]
