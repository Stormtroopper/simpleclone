from typing import List

from beanie import PydanticObjectId
from fastapi import APIRouter, HTTPException, status,Depends

from app.models.restaurant import Restaurant
from shared.auth import require_admin

router = APIRouter(prefix="/restaurants", tags=["Restaurants"])


async def active_restaurant(restaurant_id: PydanticObjectId) -> Restaurant:
    restaurant = await Restaurant.get(restaurant_id)
    if not restaurant or not restaurant.is_active:
        raise HTTPException(status_code=404, detail="Restaurant not found")
    return restaurant


@router.post("/", response_model=Restaurant, dependencies=[Depends(require_admin)])
async def create_restaurant(restaurant: Restaurant):
    await restaurant.insert()
    return restaurant

@router.get("/", response_model=List[Restaurant])
async def list_restaurants(city: str | None = None, limit: int = 20, skip: int = 0):
    query = Restaurant.find(Restaurant.is_active == True)
    if city:
        query = query.find(Restaurant.city == city)
    return await query.skip(skip).limit(limit).to_list()


@router.get("/{restaurant_id}", response_model=Restaurant)
async def get_restaurant(restaurant_id: PydanticObjectId):
    return await active_restaurant(restaurant_id)


@router.delete("/delete/{restaurant_id}", status_code=status.HTTP_204_NO_CONTENT,dependencies=[Depends(require_admin)])
async def cancel_restaurant(restaurant_id: PydanticObjectId):
    restaurant = await active_restaurant(restaurant_id)
    restaurant.is_active = False
    await restaurant.save()
