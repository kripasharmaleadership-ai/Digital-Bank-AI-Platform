from functools import lru_cache

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_env: str = Field(default="local", alias="APP_ENV")
    log_level: str = Field(default="info", alias="LOG_LEVEL")
    api_host: str = Field(default="0.0.0.0", alias="API_HOST")
    api_port: int = Field(default=8000, alias="API_PORT")
    database_url: str = Field(default="sqlite:///./digital_bank_ai_platform.db", alias="DATABASE_URL")
    mlflow_tracking_uri: str = Field(default="http://localhost:5000", alias="MLFLOW_TRACKING_URI")
    model_registry_uri: str = Field(default="inmemory://model-registry", alias="MODEL_REGISTRY_URI")
    cors_origins: list[str] = Field(default_factory=lambda: ["http://localhost:5173"])
    service_name: str = "digital-bank-ai-platform"


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()
