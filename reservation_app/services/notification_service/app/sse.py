import asyncio

from fastapi import APIRouter
from sse_starlette.sse import EventSourceResponse

router = APIRouter()


@router.get("/events/{user_id}")
async def stream(user_id: str):
    # keep-alive only for now; Kafka events are not forwarded to the browser yet
    async def event_generator():
        while True:
            yield {"event": "ping", "data": "keep alive"}
            await asyncio.sleep(15)

    return EventSourceResponse(event_generator())
