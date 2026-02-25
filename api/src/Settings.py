from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
class Settings(BaseSettings):

    MONGODB_USER: str
    MONGODB_PASSWORD: SecretStr
    MONGODB_HOST: str
    MONGODB_DATABASE: str
    
    model_config = SettingsConfigDict(env_file=BASE_DIR / "mongo.env", extra="ignore")

settings = Settings()