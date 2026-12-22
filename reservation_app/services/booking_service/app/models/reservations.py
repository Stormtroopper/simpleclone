from datetime import datetime
from enum import Enum
from typing import List

from beanie import Document, PydanticObjectId
from pymongo import ASCENDING, IndexModel


class ReservationStatus(str, Enum):
    PENDING = "pending"
    CONFIRMED = "confirmed"
    CANCELLED = "cancelled"
    SUCCESS = "success"
    NO_SHOW = "no_show"


class ReservationType(str, Enum):
    online = "ONLINE"
    walk_in = "WALK_IN"


class Reservation(Document):
    # plain ids: users and restaurants live in other services' databases
    user_id: PydanticObjectId
    restaurant_id: PydanticObjectId
    table_ids: List[PydanticObjectId] = []
    reservation_time: datetime
    status: ReservationStatus = ReservationStatus.PENDING
    reservation_type: ReservationType = ReservationType.online
    # for optimistic locking when several users update the same reservation
    version: int = 1

    class Settings:
        name = "reservations"
        indexes = [
            IndexModel([("restaurant_id", ASCENDING), ("reservation_time", ASCENDING)]),
            IndexModel([("user_id", ASCENDING)]),
            IndexModel([("status", ASCENDING)]),
        ]
