import jwt
from datetime import datetime, timedelta, timezone
from typing import Optional
from ..Settings import get_settings

ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 15
REFRESH_TOKEN_EXPIRE_DAYS = 7

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    # Standard claims: exp (expiration), iat (issued at)
    to_encode.update({"exp": expire, "iat": datetime.now(timezone.utc)})
    config = get_settings()
    return jwt.encode(to_encode, config.ACCESS_TOKEN_SECRET, algorithm=ALGORITHM)

def create_refresh_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS)
    to_encode.update({"exp": expire, "iat": datetime.now(timezone.utc)})
    config = get_settings()
    return jwt.encode(to_encode, config.REFRESH_TOKEN_SECRET, algorithm=ALGORITHM)

def decode_access_token(token: str):
    try:
        config = get_settings()
        # Standard validation happens automatically (signature, exp, iat)
        payload = jwt.decode(token, config.ACCESS_TOKEN_SECRET, algorithms=[ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        return None  # Handle expired token specifically
    except jwt.PyJWTError:
        return None

def decode_refresh_token(token: str):
    try:
        config = get_settings()
        payload = jwt.decode(token, config.REFRESH_TOKEN_SECRET, algorithms=[ALGORITHM])
        return payload
    except jwt.PyJWTError:
        return None