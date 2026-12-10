import pandas as pd
from sklearn.tree import DecisionTreeClassifier
import joblib

# Load dataset (tab-separated)
data = pd.read_csv("crop_recommendation.csv", sep="\t")

# Features
X = data[[
    "Nitrogen",
    "Phosphorus",
    "Potassium",
    "Temperature",
    "Humidity",
    "pH_Value",
    "Rainfall"
]]

# Target
y = data["Crop"]

# Train model
model = DecisionTreeClassifier(random_state=42)
model.fit(X, y)

# Save model
joblib.dump(model, "app/model/crop_model.pkl")

print("✅ Model trained successfully!")