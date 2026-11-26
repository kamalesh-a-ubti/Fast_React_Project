import logging
from datetime import timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import create_access_token, verify_password
from app.core.settings import settings
from app.crud import user as user_crud
from app.db.session import get_db
from app.schemas.auth import LoginRequest, LoginResponse

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/login", response_model=LoginResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    db_user = user_crud.get_user_by_username(db, payload.username)

    if not db_user or not db_user.is_active:
        logger.warning("Failed login attempt for username=%s", payload.username)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
        )

    if not verify_password(payload.password, db_user.password_hash):
        logger.warning("Failed login attempt for username=%s", payload.username)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
        )

    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    token = create_access_token(
        subject=str(db_user.id),
        expires_delta=access_token_expires,
    )

    logger.info("User logged in successfully user_id=%s", db_user.id)
    return LoginResponse(
        access_token=token,
        expires_in=int(access_token_expires.total_seconds()),
    )
