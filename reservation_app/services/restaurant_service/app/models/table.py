from beanie import Document, PydanticObjectId
from pydantic import Field
from pymongo import ASCENDING, IndexModel


class Table(Document):
    restaurant_id: PydanticObjectId
    table_number: int = Field(..., ge=1)
    capacity: int = Field(..., ge=1)
    is_available: bool = True

    class Settings:
        name = "tables"
        indexes = [
            IndexModel([("restaurant_id", ASCENDING)]),
            IndexModel([("table_number", ASCENDING)]),
        ]
