from motor.motor_asyncio import AsyncIOMotorClient,AsyncIOMotorDatabase
from functools import lru_cache
from .Settings import Settings

@lru_cache() # Read the file only once
def get_settings():
    return Settings()

class Db:
    def __init__(self):
        config = get_settings() 
        
        self._connect_string = (
            f"mongodb://{config.MONGODB_USER}:"
            f"{config.MONGODB_PASSWORD.get_secret_value()}@"
            f"{config.MONGODB_HOST}/{config.MONGODB_DATABASE}?authSource=admin"
        )
        print(self._connect_string)
        self._client= AsyncIOMotorClient(self._connect_string)
        self._database = config.MONGODB_DATABASE
    
    async def get_database(self)->AsyncIOMotorDatabase:
        # Access database
        db = self._client[self._database]
        return db
    
    def close(self):
        self._client.close()

    def client(self):
        return self._client