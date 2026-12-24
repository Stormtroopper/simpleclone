from datetime import datetime
from typing import List, Optional

from beanie import PydanticObjectId
from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, status
from pydantic import BaseModel, ConfigDict, EmailStr, Field
from pymongo.errors import DuplicateKeyError

from app.models.user import User
from shared.auth import Caller, create_token, current_user, require_admin
from shared.events import EventType
from shared.passwords import hash_password, verify_password
from shared.publisher import publish

router = APIRouter(prefix="/users", tags=["Users"])
auth_router = APIRouter(prefix="/auth", tags=["Auth"])

# checked when the email is unknown, so both failures take about as long
DUMMY_HASH = hash_password("not-a-real-password")


class UserCreate(BaseModel):
    """The only fields a client may set."""
    email: EmailStr
    firstName: str
    lastName: str
    phone: Optional[str] = None
    password: str = Field(min_length=6, max_length=128)


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: PydanticObjectId = Field(serialization_alias="_id")
    email: EmailStr
    firstName: str
    lastName: str
    phone: Optional[str] = None
    is_active: bool
    created_at: datetime


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(max_length=128)


@router.post("/", response_model=UserOut, status_code=status.HTTP_201_CREATED)
async def create_user(data: UserCreate, background: BackgroundTasks):
    if await User.find_one(User.email == data.email):
        raise HTTPException(status_code=400, detail="Email Already exists")
    user = User(**data.model_dump(exclude={"password"}), password_hash=hash_password(data.password))
    try:
        await user.insert()
    except DuplicateKeyError:
        raise HTTPException(status_code=400, detail="Email Already exists")
    background.add_task(publish, EventType.USER_REGISTERED, str(user.id), {"email": user.email})
    return user


@router.get("/", response_model=List[UserOut], dependencies=[Depends(require_admin)])
async def get_users(skip: int = 0, limit: int = 10):
    return await User.find(User.is_active == True).skip(skip).limit(limit).to_list()


@router.get("/{user_id}", response_model=UserOut)
async def get_user(user_id: PydanticObjectId, caller: Caller = Depends(current_user)):
    # 404 rather than 403, so ids cannot be probed
    user = await User.get(user_id) if caller.can_access(user_id) else None
    if not user or not user.is_active:
        raise HTTPException(status_code=404, detail="User not found")
    return user


@auth_router.post("/login")
async def login(data: LoginRequest):
    user = await User.find_one(User.email == data.email)
    stored = user.password_hash if user and user.password_hash else DUMMY_HASH
    matches = verify_password(data.password, stored)
    if not user or not user.password_hash or not user.is_active or not matches:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    return {
        "user": {"id": str(user.id), "name": f"{user.firstName} {user.lastName}", "email": user.email},
        "token": create_token(str(user.id), user.role),
    }