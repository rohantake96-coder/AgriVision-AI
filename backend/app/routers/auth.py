from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from app.core.jwt_handler import create_access_token
from app.core.security import verify_password
from app.core.auth_dependency import get_current_user
from app.database.database import get_db
from app.models.user import User
from app.models.farmer import Farmer
from app.schemas.user import UserCreate
from app.core.security import hash_password


router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.phone == user.phone).first()

    if existing_user:
        raise HTTPException(status_code=400, detail="Phone number already registered")

    new_user = User(
        name=user.name,
        phone=user.phone,
        password=hash_password(user.password),
        role="farmer"
    )

    # Create or reuse the farmer record so a new account can open its profile.
    farmer = db.query(Farmer).filter(Farmer.phone == user.phone).first()
    if farmer is None:
        farmer = Farmer(
            name=user.name,
            phone=user.phone,
            village="Not provided",
            district="Not provided",
            state="Not provided",
            crop="Not provided",
        )
        db.add(farmer)

    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    db.refresh(farmer)

    return {
        "message": "User registered successfully",
        "user_id": new_user.id,
        "farmer_id": farmer.id,
    }


@router.post("/login")
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.phone == form_data.username).first()

    if not user:
        raise HTTPException(status_code=401, detail="Invalid phone number or password")
    if not verify_password(form_data.password, user.password):
        raise HTTPException(status_code=401, detail="Invalid phone number or password")
    farmer = db.query(Farmer).filter(
        Farmer.phone == user.phone
    ).first()

    farmer_id = farmer.id if farmer else None

    token = create_access_token(
        {
            "sub": user.phone,
            "role": user.role,
            "farmer_id": farmer_id
        }
    )

    return {
        "message": "Login successful",
        "access_token": token,
        "token_type": "bearer",
        "farmer_id": farmer_id
    }


@router.get("/me")
def get_my_profile(current_user: dict = Depends(get_current_user)):
    return {
        "message": "Authentication successful",
        "user": current_user
    }
    