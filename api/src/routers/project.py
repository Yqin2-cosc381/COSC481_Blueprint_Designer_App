from fastapi import APIRouter,Depends,HTTPException,Body
from pydantic import BaseModel,EmailStr
from ..DbHelper import get_database
from ..auth import get_current_user

router = APIRouter()

class Project(BaseModel):
    username: EmailStr
    name: str

class ProjectCreate(BaseModel):
    name: str

@router.post("/create", response_model=Project) 
async def get_profile(name_in:ProjectCreate, user: str = Depends(get_current_user), db= Depends(get_database)):
    username = user["username"] 
    collection = db["project"]
    name = name_in.name
    # Try to find existing
    doc = await collection.find_one({"username": username, "name":name})
    if doc is not None:
        raise HTTPException(status_code=400, detail=f"project name already existing {name}")
    
    data = await collection.insert_one({"username": username, "name":name})

    created_project = await collection.find_one({"_id": data.inserted_id})
    
    return Project(**created_project)

@router.get("/list", response_model=list[Project]) 
async def get_profile(user: str = Depends(get_current_user), db= Depends(get_database)):
    username = user["username"] 
    collection = db["project"]
    doc = await collection.find({"username": username}).to_list() 
    return doc