from datetime import datetime
from typing import List

from beanie import PydanticObjectId
from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, status
from pydantic import BaseModel

from app.models.reservations import Reservation, ReservationStatus, ReservationType
from app.services.availability import check_bookable
from services.shared.auth import Caller, current_user
from shared.events import EventType
from shared.publisher import publish

router = APIRouter(prefix="/reservations", tags=["Reservations"])


class ReservationCreate(BaseModel):
    """No owner, id or status here: the server sets those."""
    restaurant_id: PydanticObjectId
    table_ids: List[PydanticObjectId] = []
    reservation_time: datetime
    reservation_type: ReservationType = ReservationType.online


async def find_reservation(reservation_id: PydanticObjectId, caller: Caller) -> Reservation:
    filters = [Reservation.id == reservation_id]
    if not caller.is_admin:
        filters.append(Reservation.user_id == PydanticObjectId(caller.id))
    reservation = await Reservation.find_one(*filters)
    if not reservation:
        # same answer for "missing" and "not yours"
        raise HTTPException(status_code=404, detail="Reservation not found")
    return reservation


async def set_status(reservation: Reservation, new_status: ReservationStatus, background: BackgroundTasks):
    newly_cancelled = new_status == ReservationStatus.CANCELLED != reservation.status
    reservation.status = new_status
    reservation.version += 1
    await reservation.save()
    if newly_cancelled:
        background.add_task(publish, EventType.RESERVATION_CANCELLED, str(reservation.user_id),
                            {"reservation_id": str(reservation.id)})


@router.post("/", response_model=Reservation, status_code=status.HTTP_201_CREATED)
async def create_reservation(data: ReservationCreate, background: BackgroundTasks,
                             caller: Caller = Depends(current_user)):
    reservation = Reservation(user_id=PydanticObjectId(caller.id), **data.model_dump())
    await check_bookable(reservation, caller.token)
    await reservation.insert()
    background.add_task(publish, EventType.RESERVATION_MADE, str(reservation.user_id),
                        {"reservation_id": str(reservation.id)})
    return reservation


@router.get("/", response_model=List[Reservation])
async def list_reservations(
    user_id: PydanticObjectId | None = None,
    restaurant_id: PydanticObjectId | None = None,
    status: ReservationStatus | None = None,
    skip: int = 0,
    limit: int = 20,
    caller: Caller = Depends(current_user),
):
    if not caller.is_admin:
        # whatever user_id was asked for, only the caller's own rows are searched
        user_id = PydanticObjectId(caller.id)
    query = Reservation.find_all()
    if user_id:
        query = query.find(Reservation.user_id == user_id)
    if restaurant_id:
        query = query.find(Reservation.restaurant_id == restaurant_id)
    if status:
        query = query.find(Reservation.status == status)
    return await query.skip(skip).limit(limit).to_list()


@router.get("/{reservation_id}", response_model=Reservation)
async def get_reservation(reservation_id: PydanticObjectId, caller: Caller = Depends(current_user)):
    return await find_reservation(reservation_id, caller)

# cancel a reservatyion or mark it as no-show or success. Only admins can do the latter two.
@router.patch("/{reservation_id}", response_model=Reservation)
async def update_reservation_status(reservation_id: PydanticObjectId, new_status: ReservationStatus,
                                    background: BackgroundTasks, caller: Caller = Depends(current_user)):
    reservation = await find_reservation(reservation_id, caller)
    if not caller.is_admin and new_status != ReservationStatus.CANCELLED:
        raise HTTPException(status_code=403, detail="You can only cancel a reservation")
    await set_status(reservation, new_status, background)
    return reservation


class ReservationUpdate(BaseModel):
    """The only fields an edit may change."""
    reservation_time: datetime | None = None
    table_ids: List[PydanticObjectId] | None = None
    reservation_type: ReservationType | None = None


@router.patch("/{reservation_id}/details", response_model=Reservation)
async def update_reservation_details(reservation_id: PydanticObjectId, data: ReservationUpdate,
                                     caller: Caller = Depends(current_user)):
    reservation = await find_reservation(reservation_id, caller)
    if reservation.status not in (ReservationStatus.PENDING, ReservationStatus.CONFIRMED):
        raise HTTPException(status_code=409, detail="This reservation can no longer be changed")

    changes = data.model_dump(exclude_unset=True, exclude_none=True)
    if not changes:
        raise HTTPException(status_code=400, detail="Nothing to update")
    for field, value in changes.items():
        setattr(reservation, field, value)
    await check_bookable(reservation, caller.token)

    # a changed booking has to be confirmed again
    if not caller.is_admin:
        reservation.status = ReservationStatus.PENDING
    reservation.version += 1
    await reservation.save()
    return reservation


@router.delete("/delete/{reservation_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_reservation(reservation_id: PydanticObjectId, background: BackgroundTasks,
                             caller: Caller = Depends(current_user)):
    reservation = await find_reservation(reservation_id, caller)
    await set_status(reservation, ReservationStatus.CANCELLED, background)