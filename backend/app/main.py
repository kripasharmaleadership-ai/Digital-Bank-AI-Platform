from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from app.api.routers import health, customers, credit, fraud, models, metrics
from app.core.config import get_settings
from app.core.exceptions import register_exception_handlers
from app.core.logging import configure_logging, get_request_id, reset_request_id, set_request_id

settings = get_settings()
configure_logging(settings.log_level)

app = FastAPI(
    title="Digital Bank AI Platform",
    version="0.1.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def request_context_middleware(request: Request, call_next):
    request_id = request.headers.get("X-Request-ID") or get_request_id()
    token = set_request_id(request_id)
    try:
        response = await call_next(request)
    finally:
        reset_request_id(token)
    response.headers["X-Request-ID"] = request_id
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "geolocation=(), microphone=(), camera=()"
    return response


@app.get("/")
async def root() -> dict[str, str]:
    return {"message": "Digital Bank AI Platform API"}


app.include_router(health.router)
app.include_router(customers.router, prefix="/api/v1")
app.include_router(credit.router, prefix="/api/v1")
app.include_router(fraud.router, prefix="/api/v1")
app.include_router(models.router, prefix="/api/v1")
app.include_router(metrics.router)

register_exception_handlers(app)
