from pydantic import BaseModel, Field

class FarmerCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(pattern=r"^[0-9]{10}$")
    village: str = Field(max_length=100)
    district: str = Field(max_length=100)
    state: str = Field(max_length=100)
    crop: str = Field(max_length=100)