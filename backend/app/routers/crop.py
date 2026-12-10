from fastapi import APIRouter, HTTPException
from fastapi import Depends
from app.core.auth_dependency import get_current_user
import joblib
from pathlib import Path

from app.schemas.crop import CropPredictionRequest

router = APIRouter(prefix="/crop", tags=["Crop Recommendation"])

MODEL_PATH = Path(__file__).resolve().parents[1] / "model" / "crop_model.pkl"

try:
    model = joblib.load(MODEL_PATH)
except Exception as exc:
    raise RuntimeError(f"Could not load crop model from {MODEL_PATH}") from exc


@router.post("/predict")
def predict_crop(
    data: CropPredictionRequest,
    current_user: dict = Depends(get_current_user)
):
    features = [[
        data.Nitrogen,
        data.Phosphorus,
        data.Potassium,
        data.Temperature,
        data.Humidity,
        data.pH_Value,
        data.Rainfall
    ]]

    prediction = model.predict(features)[0]

    # Get probabilities for all crops
    probabilities = model.predict_proba(features)[0]
    classes = model.classes_

    # Combine crop names with their probabilities
    crop_probabilities = list(zip(classes, probabilities))

    # Sort from highest to lowest probability
    crop_probabilities.sort(key=lambda x: x[1], reverse=True)

    # Get top 3 crops
    top_3 = crop_probabilities[:3]

    recommendations = [
       {
           "crop": crop,
           "confidence": round(probability * 100, 2)
       }
       for crop, probability in top_3
    ]

    return {
       "recommended_crop": prediction,
       "confidence": round(max(probabilities) * 100, 2),
       "top_3": recommendations
   }