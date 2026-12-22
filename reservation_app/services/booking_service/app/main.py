from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.api import reservations
from app.core.database import init_db


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    yield


app = FastAPI(title="Booking Service", lifespan=lifespan)
app.include_router(reservations.router)


@app.get("/health")
async def health_check():
    return {"status": "ok"}
