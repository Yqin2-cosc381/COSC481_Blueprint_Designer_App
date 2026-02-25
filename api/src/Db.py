from motor.motor_asyncio import AsyncIOMotorClient,AsyncIOMotorDatabase
from functools import lru_cache
from .Settings import Settings

@lru_cache() # Read the file only once
def get_settings():
    return Settings()

class Db:
    def __init__(self):
        config = get_settings() 
        if config.MONGO_URI: # api and magodb run in the same container to start docker compose in dev env
            self._connect_string = config.MONGO_URI
        else:  #api was running with python command locally to read database env from mango.env
               # (or running cloud to load .env seceret file in same the cloud) while database is running in container of the clound standlone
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