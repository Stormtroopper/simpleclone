from datetime import time
from typing import List, Optional

from beanie import Document
from pydantic import BaseModel, Field
from pymongo import ASCENDING, IndexModel


class OpeningHours(BaseModel):
    day: int = Field(..., ge=0, le=6)
    open_time: time
    close_time: time


class Restaurant(Document):
    name: str
    description: Optional[str] = None
    cuisine: Optional[str] = None
    address: str
    city: str
    phone_number: Optional[str] = None
    opening_hours: List[OpeningHours] = []
    is_active: bool = True

    class Settings:
        name = "restaurants"
        # MongoDB has no time-of-day type, so store it as text
        bson_encoders = {time: lambda t: t.isoformat()}
        indexes = [
            IndexModel([("city", ASCENDING)]),
            IndexModel([("name", ASCENDING)]),
            IndexModel([("cuisine", ASCENDING)]),
        ]
