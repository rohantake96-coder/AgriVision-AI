from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.auth_dependency import get_current_user
from app.database.database import get_db
from app.models.farmer import Farmer
from app.schemas.farmer import FarmerCreate

router = APIRouter(prefix="/farmers", tags=["Farmers"])


@router.post("/")
def register_farmer(
    farmer: FarmerCreate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    try:
        new_farmer = Farmer(
            name=farmer.name,
            phone=current_user["phone"],
            village=farmer.village,
            district=farmer.district,
            state=farmer.state,
            crop=farmer.crop,
        )

        db.add(new_farmer)
        db.commit()
        db.refresh(new_farmer)

        return {
            "message": "Farmer registered successfully",
            "farmer_id": new_farmer.id
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(
           status_code=500,
           detail="Unable to register farmer. Please try again."
        )
# 👇 Add it here
@router.get("/{farmer_id}")
def get_farmer(
    farmer_id: int,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    farmer = db.query(Farmer).filter(
        Farmer.id == farmer_id,
        Farmer.phone == current_user["phone"]
    ).first()

    if not farmer:
        raise HTTPException(
            status_code=404,
            detail="Farmer profile not found"
        )

    return farmer
@router.put("/{farmer_id}")
def update_farmer(
    farmer_id: int,
    farmer: FarmerCreate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    db_farmer = db.query(Farmer).filter(
     Farmer.id == farmer_id,
     Farmer.phone == current_user["phone"]
    ).first()

    if not db_farmer:
        raise HTTPException(status_code=404, detail="Farmer not found")

    db_farmer.name = farmer.name
    db_farmer.village = farmer.village
    db_farmer.district = farmer.district
    db_farmer.state = farmer.state
    db_farmer.crop = farmer.crop

    db.commit()
    db.refresh(db_farmer)

    return {"message": "Farmer updated successfully"}
@router.delete("/{farmer_id}")
def delete_farmer(
    farmer_id: int,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    
    farmer = db.query(Farmer).filter(
      Farmer.id == farmer_id,
      Farmer.phone == current_user["phone"]
    ).first()

    if not farmer:
        raise HTTPException(status_code=404, detail="Farmer not found")

    db.delete(farmer)
    db.commit()

    return {"message": "Farmer deleted successfully"}

@router.get("/")
def get_all_farmers(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    farmers = db.query(Farmer).filter(
        Farmer.phone == current_user["phone"]
    ).all()

    return farmers