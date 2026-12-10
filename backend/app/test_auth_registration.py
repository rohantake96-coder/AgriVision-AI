from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database.database import Base
from app.models.farmer import Farmer
from app.models.user import User
from app.routers.auth import register
from app.schemas.user import UserCreate


def test_registration_creates_user_and_farmer_profile():
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(bind=engine)
    test_session = sessionmaker(bind=engine)
    db = test_session()

    try:
        result = register(
            UserCreate(name="Test Farmer", phone="9876543210", password="TestPass123"),
            db,
        )

        user = db.query(User).filter(User.phone == "9876543210").one()
        farmer = db.query(Farmer).filter(Farmer.phone == "9876543210").one()

        assert result["user_id"] == user.id
        assert result["farmer_id"] == farmer.id
        assert farmer.name == "Test Farmer"
        assert farmer.village == "Not provided"
    finally:
        db.close()
        Base.metadata.drop_all(bind=engine)
        engine.dispose()
