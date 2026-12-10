
import API_URL from "./apiConfig";

export async function getWeather(city, token) {
  const response = await fetch(
    `${API_URL}/weather/${encodeURIComponent(city)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to fetch weather");
  }

  return data;
}
