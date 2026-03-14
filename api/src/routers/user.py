from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from pydantic import BaseModel,EmailStr, Field,BeforeValidator
from passlib.context import CryptContext
from typing_extensions import Annotated
from .JwtHelper import create_access_token,create_refresh_token,decode_refresh_token
from ..DbHelper import get_database

router = APIRouter()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str

class RefreshTokenRequest(BaseModel):
    refresh_token: str

@router.post("/token", response_model=Token)
async def login_for_access_token(
    form_data: OAuth2PasswordRequestForm = Depends(),db= Depends(get_database)
):
    # 1. Validate user credentials (enterprise logic here)
    user = await authenticate_user(db,form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password"
        )
    
    # 2. Generate token pair
    access_token = create_access_token(data={"sub":  user["username"], "scopes": form_data.scopes})
    refresh_token = create_refresh_token(data={"sub":  user["username"]})
    
    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer"
    }

@router.post("/refresh", response_model=Token)
async def refresh_access_token(request: RefreshTokenRequest):
    try:
        # 1. Decode and validate the refresh token
        payload = decode_refresh_token(request.refresh_token)
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=401, detail="Invalid refresh token")
            
        # 2. (Optional) Check if token is revoked in database/Redis
        
        # 3. Issue new token pair (Refresh Token Rotation)
        new_access_token = create_access_token(data={"sub": username})
        new_refresh_token = create_refresh_token(data={"sub": username})
        
        return {
            "access_token": new_access_token,
            "refresh_token": new_refresh_token,
            "token_type": "bearer"
        }
    except Exception:
        raise HTTPException(status_code=401, detail="Refresh token expired or invalid")

class UserCreate(BaseModel):
    email: EmailStr
    username: str = Field(..., min_length=3, max_length=50)
    password: str = Field(..., min_length=8)

PyObjectId = Annotated[str, BeforeValidator(str)]
class UserResponse(BaseModel):
    id: PyObjectId = Field(alias="_id")
    email: EmailStr
    username: str
    is_active: bool = True

@router.post("/signup", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def signup(user_in: UserCreate, db= Depends(get_database)):

    existing_user = await db.users.find_one({"email": user_in.email})

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    # 2. Hash the password
    hashed_password = pwd_context.hash(user_in.password)

    new_user_data = user_in.model_dump() 

    new_user_data["hashed_password"] = hashed_password
    new_user_data["is_active"] = True

    result = await db.users.insert_one(new_user_data)
    new_user_data["id"] = str(result.inserted_id)

    return new_user_data

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

async def authenticate_user(
    db,
    username: str, 
    password: str
):
    user_dict = await db.users.find_one({"username": username})
    
    if not user_dict:
        return False
        
    if not user_dict.get("is_active"):
        return False

    if not verify_password(password, user_dict["hashed_password"]):
        return False
        
    return user_dict
