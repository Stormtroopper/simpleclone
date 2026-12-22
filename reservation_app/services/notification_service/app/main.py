import asyncio
from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.consumers import run_consumer
from app.sse import router as sse_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    task = asyncio.create_task(run_consumer())
    yield
    task.cancel()


app = FastAPI(title="Notification Service", lifespan=lifespan)
app.include_router(sse_router)


@app.get("/health")
async def health_check():
    return {"status": "ok"}
