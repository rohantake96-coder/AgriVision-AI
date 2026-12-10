
from fastapi import APIRouter, HTTPException, Depends
from app.core.auth_dependency import get_current_user
import requests
import os
from dotenv import load_dotenv
from app.services.crop_recommendation import recommend_crop

load_dotenv()

router = APIRouter(prefix="/weather", tags=["Weather"])

API_KEY = os.getenv("OPENWEATHER_API_KEY")

@router.get("/{city}")
def get_weather(
    city: str,
    current_user: dict = Depends(get_current_user)
):
    if not API_KEY:
        raise HTTPException(
            status_code=500,
            detail="Weather service is not configured"
        )

    url = "https://api.openweathermap.org/data/2.5/weather"

    try:
        response = requests.get(
            url,
            params={
                "q": city,
                "appid": API_KEY,
                "units": "metric"
            },
            timeout=10
        )

        if response.status_code == 404:
            raise HTTPException(
                status_code=404,
                detail="City not found"
            )

        response.raise_for_status()

    except requests.Timeout:
        raise HTTPException(
            status_code=504,
            detail="Weather service timed out"
        )

    except requests.RequestException:
        raise HTTPException(
            status_code=502,
            detail="Weather service is temporarily unavailable"
        )

    data = response.json()
    rainfall = data.get("rain", {}).get("1h", 0)

    return {
        "city": data["name"],
        "temperature": data["main"]["temp"],
        "humidity": data["main"]["humidity"],
        "weather": data["weather"][0]["description"],
        "wind_speed": data["wind"]["speed"],
        "rainfall": rainfall,
        "recommended_crop": recommend_crop(data["main"]["temp"])
    }
