import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jwt import PyJWKClient

from app.core.config import settings

bearer_scheme = HTTPBearer(auto_error=False)

# Built once per process. Better Auth's own docs: JWKS keys "are not subject
# to frequent changes" — safe to hold for the life of the process. PyJWKClient
# refetches automatically if a token's `kid` isn't in the cached set.
_jwks_client = PyJWKClient(f"{settings.better_auth_url}/api/auth/jwks")


def get_jwks_client() -> PyJWKClient:
    return _jwks_client


def decode_token(token: str, jwks_client: PyJWKClient) -> dict:
    """Verify a Better Auth JWT entirely offline: signature, issuer, audience.

    No call back to the Next.js app, no database lookup — the JWKS fetch
    (via jwks_client) is the only network dependency, and it's cached.
    """
    try:
        signing_key = jwks_client.get_signing_key_from_jwt(token)
        # Better Auth's JWT plugin signs with Ed25519 (EdDSA) by default.
        return jwt.decode(
            token,
            signing_key.key,
            algorithms=["EdDSA"],
            issuer=settings.better_auth_url,
            audience=settings.better_auth_url,
        )
    except jwt.PyJWTError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        ) from exc


async def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
    jwks_client: PyJWKClient = Depends(get_jwks_client),
) -> dict:
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing bearer token",
        )
    return decode_token(credentials.credentials, jwks_client)
