from fastapi import APIRouter,Depends,HTTPException,Body
from pydantic import BaseModel,EmailStr
from ..DbHelper import get_database
from ..auth import get_current_user

router = APIRouter()

class Profile(BaseModel):
    username: EmailStr
    alias: str
    is_active: bool = True

@router.post("/profile", response_model=Profile) 
async def get_profile(user: str = Depends(get_current_user), db= Depends(get_database)):
    collection = db["users"]
    username = user["username"] 
    # Try to find existing
    doc = await collection.find_one({"username": username})
    if doc is None:
        raise HTTPException(status_code=404, detail=f"username not found {username}")
    
    return Profile(**doc)
