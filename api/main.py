from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import router

from src.database import engine
from api.models import Base

app = FastAPI(
    title="DataScope API",
    description="Backend API for the DataScope Job Analytics Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://data-scope-five.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(router)