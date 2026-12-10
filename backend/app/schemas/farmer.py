from pydantic import BaseModel

class FarmerCreate(BaseModel):
    name: str
    phone: str
    village: str
    district: str
    state: str
    crop: str