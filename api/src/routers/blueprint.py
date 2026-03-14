from fastapi import APIRouter,Depends,HTTPException
from typing import Dict, Any
from ..models.Blueprint import Blueprint
from ..OverPass import Overpass
from ..DbHelper import get_database

service = Overpass()
router = APIRouter()

@router.get("/blueprint", response_model=Dict[str, Any]) 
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
