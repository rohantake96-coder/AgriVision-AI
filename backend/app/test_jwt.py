
import pytest
from datetime import datetime, timedelta, timezone
import jwt

from app.core.jwt_handler import create_access_token, SECRET_KEY, ALGORITHM
from app.core.auth_dependency import get_current_user


def test_create_access_token():
    token = create_access_token({"sub": "9876543210", "role": "farmer"})

    payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])

    assert payload["sub"] == "9876543210"
    assert payload["role"] == "farmer"
    assert "exp" in payload


def test_get_current_user_from_valid_token():
    token = create_access_token({"sub": "9876543210", "role": "farmer"})

    user = get_current_user(token)

    assert user["phone"] == "9876543210"
    assert user["role"] == "farmer"


def test_get_current_user_rejects_invalid_token():
    from fastapi import HTTPException

    with pytest.raises(HTTPException) as exc:
        get_current_user("invalid-token")

    assert exc.value.status_code == 401


def test_get_current_user_rejects_expired_token():
    from fastapi import HTTPException

    expired_token = jwt.encode(
        {
            "sub": "9876543210",
            "role": "farmer",
            "exp": datetime.now(timezone.utc) - timedelta(minutes=5),
        },
        SECRET_KEY,
        algorithm=ALGORITHM,
    )

    with pytest.raises(HTTPException) as exc:
        get_current_user(expired_token)

    assert exc.value.status_code == 401
