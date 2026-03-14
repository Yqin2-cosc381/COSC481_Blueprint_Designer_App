from fastapi import FastAPI,Depends
from .DbHelper import lifespan
from .routers import blueprint,user
from .auth import get_current_user

app = FastAPI(lifespan=lifespan)
app.include_router(blueprint.router,
    prefix="/project", 
    tags=["projects"],
    dependencies=[Depends(get_current_user)]
)
app.include_router(user.router,
    prefix="/users", 
    tags=["users"],
    dependencies=[Depends(get_current_user)]
)
app.include_router(user.router,tags=["token"],)

@app.get("/")
async def welcome():
    return "Welcome to Blueprint Designer Api"