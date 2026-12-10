import pytest

from app.core.config import get_cors_origins, normalize_database_url


def test_cors_origins_are_parsed_and_trimmed():
    assert get_cors_origins("https://app.example.com, https://admin.example.com/") == [
        "https://app.example.com",
        "https://admin.example.com",
    ]


def test_cors_origins_default_to_local_development():
    assert get_cors_origins("") == [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]


def test_wildcard_cors_origin_is_rejected():
    with pytest.raises(ValueError, match="wildcard"):
        get_cors_origins("*")


def test_render_postgres_url_is_normalized():
    assert normalize_database_url("postgres://user:pass@host:5432/db") == (
        "postgresql://user:pass@host:5432/db"
    )


def test_existing_postgresql_url_is_unchanged():
    url = "postgresql+psycopg2://user:pass@host:5432/db"
    assert normalize_database_url(url) == url
