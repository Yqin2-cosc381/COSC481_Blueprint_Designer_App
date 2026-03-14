from contextlib import asynccontextmanager
from fastapi import FastAPI,Request
from .Db import Db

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