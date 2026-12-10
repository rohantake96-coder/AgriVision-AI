from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_cors_origins

from app.models.farmer import Farmer
from app.models.user import User

from app.routers import farmer
from app.routers import auth
from app.routers import weather
from app.routers import crop

from app.database.database import engine, Base


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="AgriVision AI",
    version="1.0.0"
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=get_cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(farmer.router)
app.include_router(auth.router)
app.include_router(weather.router)
app.include_router(crop.router)


@app.get("/")
def home():
    return {
        "message": "Welcome to AgriVision AI 🌱"
    }