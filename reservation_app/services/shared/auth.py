import os
from datetime import datetime,timedelta,timezone
import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel

SECRET=os.getenv("JWT_SECRET","")
if len(SECRET)<32:
    raise RuntimeError("JWT_SECRET must be set to a string of at least 32 characters")
ALGORITHM="HS256"
token_lifetime=timedelta(hours=1)
bearer=HTTPBearer(auto_error=False)
class Caller(BaseModel):
    id:str
    role:str
    token:str
    def is_admin(self)->bool:
        return self.role=="admin"
    def can_access(self, required_role: str,user_id)->bool:
        return self.role == required_role or self.id==user_id  
def create_token(user_id:str,role:str)->str:  
    expires = datetime.now(timezone.utc) + token_lifetime
    return jwt.encode({"sub": user_id, "role": role, "exp": expires}, SECRET, algorithm=ALGORITHM)
def _unauthorized() -> HTTPException:
    return HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated",
                         headers={"WWW-Authenticate": "Bearer"})
def current_user(credentials: HTTPAuthorizationCredentials | None = Depends(bearer)) -> Caller:
    if not credentials:
        raise _unauthorized()
    try:
        claims = jwt.decode(credentials.credentials, SECRET, algorithms=[ALGORITHM],
                            options={"require": ["sub", "role", "exp"]})
    except jwt.InvalidTokenError:
        raise _unauthorized()
    return Caller(id=claims["sub"], role=claims["role"], token=credentials.credentials)


def require_admin(caller: Caller = Depends(current_user)) -> Caller:
    if not caller.is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    return caller
