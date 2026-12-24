from datetime import datetime, timezone

import httpx
from fastapi import HTTPException

from app.core.config import settings
from app.models.reservations import Reservation


async def _fetch(client: httpx.AsyncClient, url: str, missing: str, headers: dict | None = None, **params):
    try:
        response = await client.get(url, params=params, headers=headers)
    except httpx.RequestError:
        raise HTTPException(status_code=503, detail="A required service is unavailable")
    if response.status_code == 404:
        raise HTTPException(status_code=404, detail=missing)
    if response.is_error:
        raise HTTPException(status_code=502, detail="A required service returned an error")
    return response.json()


async def check_bookable(reservation: Reservation, token: str):
    when = reservation.reservation_time
    if when.tzinfo:
        when = when.astimezone(timezone.utc).replace(tzinfo=None)
        reservation.reservation_time = when
    if when < datetime.utcnow():
        raise HTTPException(status_code=400, detail="Reservation time cannot be in the past")

    restaurants = settings.restaurant_service_url
    async with httpx.AsyncClient(timeout=5) as client:
        await _fetch(client, f"{restaurants}/restaurants/{reservation.restaurant_id}", "Restaurant not available")
        await _fetch(client, f"{settings.user_service_url}/users/{reservation.user_id}", "User not found",  headers={"Authorization": f"Bearer {token}"})
        if reservation.table_ids:
            tables = await _fetch(client, f"{restaurants}/tables/", "Table not found",
                                  restaurant_id=str(reservation.restaurant_id), limit=1000)
            known = {t["_id"] for t in tables}
            if any(str(t) not in known for t in reservation.table_ids):
                raise HTTPException(status_code=400, detail="Table does not belong to this restaurant")
