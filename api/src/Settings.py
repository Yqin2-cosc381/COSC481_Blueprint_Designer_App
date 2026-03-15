from pydantic import SecretStr,model_validator,field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict
from pathlib import Path
from functools import lru_cache
from typing import List,Union

BASE_DIR = Path(__file__).resolve().parent
class Settings(BaseSettings):

    model_config = SettingsConfigDict(env_file=BASE_DIR / "dev.env", extra="ignore")

    MONGODB_USER: str|None= None
    MONGODB_PASSWORD: SecretStr|None= None
    MONGODB_HOST: str|None= None
    MONGODB_DATABASE: str|None= None
    MONGO_URI: SecretStr|None = None
    ACCESS_TOKEN_SECRET: str|None= None
    REFRESH_TOKEN_SECRET: str|None= None
    ALLOWED_ORIGINS: str|List[str] = ["http://localhost:8000"]

    @field_validator("ALLOWED_ORIGINS", mode="before")
    @classmethod
    def assemble_cors_origins(cls, v: Union[str, List[str]]) -> List[str]:
        if isinstance(v, str):
            if v.startswith("[") and v.endswith("]"):
                import json
                return json.loads(v)
            return [i.strip() for i in v.split(",")]
        elif isinstance(v, (list, str)):
            return v
        raise ValueError(v)

    @model_validator(mode='after')
    def validate_mongo_config(self) -> 'Settings':
        # If MONGO_URI is missing, check for the other four
        if not self.MONGO_URI:
            missing = [
                field for field in ["MONGODB_USER", "MONGODB_PASSWORD", "MONGODB_HOST", "MONGODB_DATABASE"]
                if getattr(self, field) is None
            ]
            if missing:
                raise ValueError(f"MONGO_URI is missing. These fields are now required: {', '.join(missing)}")
        
        # If MONGO_URI exists, the others are simply ignored
        return self

@lru_cache() # Read the file only once
def get_settings():
    return Settings()