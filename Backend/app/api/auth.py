import logging
from datetime import timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import create_access_token, get_password_hash, verify_password
from app.core.settings import settings
from app.crud import user as user_crud
from app.db.session import get_db
from app.schemas.auth import LoginRequest, LoginResponse, RegisterRequest

logger = logging.getLogger(__name__)
router = APIRouter()


def _build_login_response(user_id: int) -> LoginResponse:
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    token = create_access_token(
        subject=str(user_id),
        expires_delta=access_token_expires,
    )
    return LoginResponse(
        access_token=token,
        expires_in=int(access_token_expires.total_seconds()),
    )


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

    logger.info("User logged in successfully user_id=%s", db_user.id)
    return _build_login_response(db_user.id)


@router.post("/register", response_model=LoginResponse, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    existing_user = user_crud.get_user_by_username(db, payload.username)
    if existing_user:
        logger.warning("Registration failed; username already exists username=%s", payload.username)
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Username already exists",
        )

    password_hash = get_password_hash(payload.password)
    db_user = user_crud.create_user(
        db=db,
        username=payload.username,
        password_hash=password_hash,
    )

    logger.info("User registered successfully user_id=%s", db_user.id)
    return _build_login_response(db_user.id)
