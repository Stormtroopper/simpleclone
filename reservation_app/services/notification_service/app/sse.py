import asyncio

from fastapi import APIRouter
from fastapi import APIRouter, Depends, HTTPException
from sse_starlette.sse import EventSourceResponse
from shared.auth import Caller, current_user

router = APIRouter()


@router.get("/events/{user_id}")
async def stream(user_id: str, caller: Caller = Depends(current_user)):
    # keep-alive only for now; Kafka events are not forwarded to the browser yet
    
    if not caller.can_access(user_id):
        raise HTTPException(status_code=404, detail="Not Found")
    async def event_generator():
        while True:
            yield {"event": "ping", "data": "keep alive"}
            await asyncio.sleep(15)

    return EventSourceResponse(event_generator())
