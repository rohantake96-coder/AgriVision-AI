import os

from dotenv import load_dotenv

load_dotenv()

DEFAULT_CORS_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]


def get_cors_origins(value: str | None = None) -> list[str]:
    """Return explicitly configured browser origins, or local dev defaults."""
    if value is None:
        value = os.getenv("CORS_ORIGINS", "")

    origins = [origin.strip().rstrip("/") for origin in value.split(",") if origin.strip()]
    if not origins:
        return DEFAULT_CORS_ORIGINS.copy()
    if "*" in origins:
        raise ValueError("CORS_ORIGINS must not contain a wildcard origin")
    return origins


def normalize_database_url(url: str) -> str:
    """Normalize common hosted PostgreSQL URL schemes for SQLAlchemy."""
    if url.startswith("postgres://"):
        return "postgresql://" + url.removeprefix("postgres://")
    return url
