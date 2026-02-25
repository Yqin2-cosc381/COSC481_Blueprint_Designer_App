from fastapi import FastAPI,Depends,Request,HTTPException
from contextlib import asynccontextmanager
from fastapi import FastAPI
from .OverPass import Overpass
from typing import Dict, Any
from .Db import Db
from .models.Blueprint import Blueprint

service = Overpass()

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.db = Db() 
    try:
        # Verify connection
        await app.state.db.client().admin.command('ping')
        print("✅ Connected to MongoDB")
    except Exception as e:
        print(f"❌ Could not connect to MongoDB: {e}")
        raise e
    yield
    app.state.db.close()
    print("MongoDB connection closed")

async def get_database(request: Request):
    # This pulls the database instance directly from the app state
    db_instance: Db = request.app.state.db
    # Return the database object (AsyncIOMotorDatabase)
    return await db_instance.get_database()

app = FastAPI(lifespan=lifespan)

@app.get("/")
async def welcome():
    return "Welcome to Blueprint Designer Api"

@app.get("/blueprint", response_model=Dict[str, Any]) 
async def get_blueprint(address: str, db= Depends(get_database)):
    """
    Endpoint to get building footprints by address.
    Example: /blueprint?address=900 Oakwood St, Ypsilanti, MI
    """
    collection = db["blueprints"]
    
    # Try to find existing
    doc = await collection.find_one({"address": address})
    
    if doc:
        return {"status": "success", "data": Blueprint(**doc)}

    data = await service.get_blueprint_with_address_async(address)
    if data is None:
        raise HTTPException(status_code=404, detail="Address not found")
    if data == "timeout":
        raise HTTPException(status_code=504, detail="Server busy.")
    
    new_bp = Blueprint(address=address, data=data)
    await collection.insert_one(new_bp.model_dump(by_alias=True, exclude_none=True))
    
    return {"status": "success", "data": new_bp}
