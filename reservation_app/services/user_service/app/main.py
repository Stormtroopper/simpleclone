from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.api import user
from app.core.database import init_db


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    yield


app = FastAPI(title="User Service", lifespan=lifespan)
app.include_router(user.router)


@app.get("/health")
async def health_check():
    return {"status": "ok"}
