from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file="../../.env", extra="ignore")

    # Shares the root .env with the Next.js apps — see .env.example.
    database_url: str = "postgresql://user:password@localhost:5432/saas"
    allowed_origins: str = "http://localhost:3000,http://localhost:3001,http://localhost:3002"
    # Origin of the Next.js app that runs Better Auth — also its JWT
    # issuer/audience and the base for its /api/auth/jwks endpoint.
    better_auth_url: str = "http://localhost:3000"

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.allowed_origins.split(",") if origin.strip()]


settings = Settings()
