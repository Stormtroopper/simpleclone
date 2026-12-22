import httpx
from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import StreamingResponse
from starlette.background import BackgroundTask

from app.config import ROUTES

router = APIRouter()
# no read timeout, so the event stream can stay open
client = httpx.AsyncClient(timeout=httpx.Timeout(10, read=None))
SKIP = {"host", "connection", "keep-alive", "transfer-encoding", "content-length", "upgrade"}
# the gateway sets these itself
SKIP_RESPONSE = SKIP | {"date", "server"}


@router.api_route("/{resource}", methods=["GET", "POST", "PUT", "PATCH", "DELETE"])
@router.api_route("/{resource}/{path:path}", methods=["GET", "POST", "PUT", "PATCH", "DELETE"])
async def proxy_request(request: Request, resource: str, path: str = ""):
    if resource not in ROUTES:
        raise HTTPException(status_code=404, detail="Not Found")
    # services define collection routes with a trailing slash
    upstream = client.build_request(
        request.method,
        f"{ROUTES[resource]}/{resource}/{path}",
        params=request.url.query.encode(),
        headers=[(k, v) for k, v in request.headers.items() if k not in SKIP],
        content=await request.body(),
    )
    try:
        response = await client.send(upstream, stream=True)
    except httpx.RequestError:
        raise HTTPException(status_code=503, detail=f"{resource} service is unavailable")
    return StreamingResponse(
        response.aiter_raw(),
        status_code=response.status_code,
        headers={k: v for k, v in response.headers.items() if k not in SKIP_RESPONSE},
        background=BackgroundTask(response.aclose),
    )
