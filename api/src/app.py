from fastapi import FastAPI,HTTPException
from .OverPass import Overpass

app = FastAPI()
service = Overpass()

@app.get("/")
async def welcome():
    return "Welcome to Blueprint Designer Api"

@app.get("/blueprint")
async def get_blueprint(address: str):
    """
    Endpoint to get building footprints by address.
    Example: /blueprint?address=3588 Plymouth Rd, Ann Arbor, MI
    """
    data = service.get_blueprint_with_address(address)
    
    if data is None:
        raise HTTPException(status_code=404, detail="Address not found by geocoder")
    if data == "timeout":
        raise HTTPException(status_code=504, detail="Overpass server busy, try again")
    
    return {"status": "success", "data": data}