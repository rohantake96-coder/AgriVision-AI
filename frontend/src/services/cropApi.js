
import API_URL from "./apiConfig";

export async function predictCrop(data, token) {
  const response = await fetch(`${API_URL}/crop/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || "Crop prediction failed");
  }

  return result;
}
