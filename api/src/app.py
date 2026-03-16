from fastapi import FastAPI,Depends
from fastapi.middleware.cors import CORSMiddleware
from .DbHelper import lifespan
from .routers import blueprint,user,profile,project
from .auth import get_current_user
from .Settings import  get_settings

config = get_settings() 
app = FastAPI(lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=config.ALLOWED_ORIGINS,            # Only allow specific domains
    allow_credentials=True,                          # Required if sending cookies or auth headers
    allow_methods=["*"],                             # Allow all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],                             # Allow all custom headers
)
app.include_router(blueprint.router,
    tags=["project"],
    dependencies=[Depends(get_current_user)]
)
app.include_router(profile.router,
    tags=["profile"],
    dependencies=[Depends(get_current_user)]
)
app.include_router(project.router,
    prefix="/project",
    tags=["project"],
    dependencies=[Depends(get_current_user)]
)
app.include_router(user.router,tags=["token"])

@app.get("/")
async def welcome():
    return "Welcome to Blueprint Designer Api"