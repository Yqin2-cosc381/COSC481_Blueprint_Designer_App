from pydantic import SecretStr,model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict
from pathlib import Path
from typing import Optional

BASE_DIR = Path(__file__).resolve().parent
class Settings(BaseSettings):

    model_config = SettingsConfigDict(env_file=BASE_DIR / "mongo.env", extra="ignore")

    MONGODB_USER: str|None= None
    MONGODB_PASSWORD: SecretStr|None= None
    MONGODB_HOST: str|None= None
    MONGODB_DATABASE: str|None= None
    MONGO_URI: SecretStr|None = None
    
    @model_validator(mode='after')
    def validate_mongo_config(self) -> 'Settings':
        # If MONGO_URI is missing, check for the other four
        if not self.MONGO_URI:
            missing = [
                field for field in ["MONGODB_USER", "MONGODB_PASSWORD", "MONGODB_HOST", "DATABASE"]
                if getattr(self, field) is None
            ]
            if missing:
                raise ValueError(f"MONGO_URI is missing. These fields are now required: {', '.join(missing)}")
        
        # If MONGO_URI exists, the others are simply ignored
        return self
    
settings = Settings()