from typing import List

from beanie import PydanticObjectId
from fastapi import APIRouter

from app.api.restaurants import active_restaurant
from app.models.table import Table

router = APIRouter(prefix="/tables", tags=["Tables"])


@router.post("/", response_model=Table)
async def enter_table(table: Table):
    await active_restaurant(table.restaurant_id)
    await table.insert()
    return table


@router.get("/", response_model=List[Table])
async def list_tables(restaurant_id: PydanticObjectId | None = None, skip: int = 0, limit: int = 20):
    query = Table.find_all()
    if restaurant_id:
        query = query.find(Table.restaurant_id == restaurant_id)
    return await query.skip(skip).limit(limit).to_list()
