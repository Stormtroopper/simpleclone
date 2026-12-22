from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import CORS_ORIGINS
from app.proxy import router as proxy_router

app = FastAPI(title="API Gateway")
app.add_middleware(CORSMiddleware, allow_origins=CORS_ORIGINS, allow_credentials=True,
                   allow_methods=["*"], allow_headers=["*"])


@app.get("/health")
async def health_check():
    return {"status": "ok", "message": "API Gateway is healthy"}


# registered last: it matches every other path
app.include_router(proxy_router)
