def recommend_crop(temperature):
    if temperature >= 30:
        return "Cotton"

    elif temperature >= 25:
        return "Rice"

    elif temperature >= 20:
        return "Maize"

    else:
        return "Wheat"