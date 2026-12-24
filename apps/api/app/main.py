from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.security import get_current_user

app = FastAPI(title="LawBotics API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/me")
def me(claims: dict = Depends(get_current_user)) -> dict:
    """Proves the Better Auth JWT round-trip: valid bearer token in, decoded
    claims out, no DB/network call back to the Next.js app."""
    return {"user_id": claims["sub"]}
