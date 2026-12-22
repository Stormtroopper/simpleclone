from typing import List

from beanie import PydanticObjectId
from fastapi import APIRouter, BackgroundTasks, HTTPException, status

from app.models.reservations import Reservation, ReservationStatus
from app.services.availability import check_bookable
from shared.events import EventType
from shared.publisher import publish

router = APIRouter(prefix="/reservations", tags=["Reservations"])


async def find_reservation(reservation_id: PydanticObjectId) -> Reservation:
    reservation = await Reservation.get(reservation_id)
    if not reservation:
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
async def create_reservation(reservation: Reservation, background: BackgroundTasks):
    await check_bookable(reservation)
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
):
    query = Reservation.find_all()
    if user_id:
        query = query.find(Reservation.user_id == user_id)
    if restaurant_id:
        query = query.find(Reservation.restaurant_id == restaurant_id)
    if status:
        query = query.find(Reservation.status == status)
    return await query.skip(skip).limit(limit).to_list()


@router.get("/{reservation_id}", response_model=Reservation)
async def get_reservation(reservation_id: PydanticObjectId):
    return await find_reservation(reservation_id)


@router.patch("/{reservation_id}", response_model=Reservation)
async def update_reservation_status(reservation_id: PydanticObjectId, new_status: ReservationStatus,
                                    background: BackgroundTasks):
    reservation = await find_reservation(reservation_id)
    await set_status(reservation, new_status, background)
    return reservation


@router.delete("/delete/{reservation_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_reservation(reservation_id: PydanticObjectId, background: BackgroundTasks):
    reservation = await find_reservation(reservation_id)
    await set_status(reservation, ReservationStatus.CANCELLED, background)
