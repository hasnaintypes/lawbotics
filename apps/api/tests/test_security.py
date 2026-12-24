from datetime import datetime, timedelta, timezone

import jwt
import pytest
from cryptography.hazmat.primitives.asymmetric.ed25519 import (
    Ed25519PrivateKey,
)
from fastapi import HTTPException

from app.core.security import decode_token
from app.core.config import settings


class _FakeSigningKey:
    def __init__(self, key: object) -> None:
        self.key = key


class _FakeJWKSClient:
    """Stands in for PyJWKClient so tests never touch the network."""

    def __init__(self, public_key: object) -> None:
        self._public_key = public_key

    def get_signing_key_from_jwt(self, _token: str) -> _FakeSigningKey:
        return _FakeSigningKey(self._public_key)


def _make_token(private_key: Ed25519PrivateKey, **overrides: object) -> str:
    now = datetime.now(timezone.utc)
    payload = {
        "sub": "user_123",
        "iss": settings.better_auth_url,
        "aud": settings.better_auth_url,
        "iat": now,
        "exp": now + timedelta(minutes=5),
        **overrides,
    }
    return jwt.encode(payload, private_key, algorithm="EdDSA")


def test_decode_token_accepts_a_valid_token() -> None:
    private_key = Ed25519PrivateKey.generate()
    token = _make_token(private_key)
    fake_client = _FakeJWKSClient(private_key.public_key())

    claims = decode_token(token, fake_client)

    assert claims["sub"] == "user_123"


def test_decode_token_rejects_an_expired_token() -> None:
    private_key = Ed25519PrivateKey.generate()
    expired = datetime.now(timezone.utc) - timedelta(minutes=1)
    token = _make_token(private_key, exp=expired)
    fake_client = _FakeJWKSClient(private_key.public_key())

    with pytest.raises(HTTPException) as exc_info:
        decode_token(token, fake_client)

    assert exc_info.value.status_code == 401


def test_decode_token_rejects_wrong_signing_key() -> None:
    signing_key = Ed25519PrivateKey.generate()
    other_key = Ed25519PrivateKey.generate()
    token = _make_token(signing_key)
    # JWKS returns a key that doesn't match the one that signed the token.
    fake_client = _FakeJWKSClient(other_key.public_key())

    with pytest.raises(HTTPException) as exc_info:
        decode_token(token, fake_client)

    assert exc_info.value.status_code == 401


def test_decode_token_rejects_garbage_input() -> None:
    fake_client = _FakeJWKSClient(Ed25519PrivateKey.generate().public_key())

    with pytest.raises(HTTPException) as exc_info:
        decode_token("not-a-jwt", fake_client)

    assert exc_info.value.status_code == 401
