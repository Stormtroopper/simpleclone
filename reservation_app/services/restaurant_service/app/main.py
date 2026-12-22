from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.api import restaurants, tables
from app.core.database import init_db


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    yield


app = FastAPI(title="Restaurant Service", lifespan=lifespan)
app.include_router(restaurants.router)
app.include_router(tables.router)


@app.get("/health")
async def health_check():
    return {"status": "ok"}
