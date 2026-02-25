from pydantic import BaseModel, Field, ConfigDict
from typing import Dict, Any, Optional
from .MongoId import MongoId

class Blueprint(BaseModel):
    # Map MongoDB's _id to 'id' 
    id: Optional[MongoId] = Field(alias="_id", default=None)
    address: str
    data: Dict[str, Any]
    
    model_config = ConfigDict(
        populate_by_name=True, # Allows using both '_id' and 'id'
        arbitrary_types_allowed=True,
        json_schema_extra={
            "example": {
                "address": "900 Oakwood St, Ypsilanti, MI",
                "data": {}
            }
        }
    )