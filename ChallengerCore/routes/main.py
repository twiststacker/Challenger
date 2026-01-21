from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import items
from src.database import engine
from models.item import Base

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI()

# Allow Frontend Communication
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Prefix route with /items
app.include_router(items.router, prefix="/items", tags=["items"])
