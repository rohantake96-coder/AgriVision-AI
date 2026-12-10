
import API_URL from "./apiConfig";

function getAuthHeaders() {
  const token = localStorage.getItem("access_token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function getFarmer(farmerId) {
  const response = await fetch(`${API_URL}/farmers/${farmerId}`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to fetch farmer");
  }

  return data;
}

export async function registerFarmer(farmer) {
  const response = await fetch(`${API_URL}/farmers/`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(farmer),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to register farmer");
  }

  return data;
}

export async function updateFarmer(farmerId, farmer) {
  const response = await fetch(`${API_URL}/farmers/${farmerId}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(farmer),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to update farmer");
  }

  return data;
}

export async function deleteFarmer(farmerId) {
  const response = await fetch(`${API_URL}/farmers/${farmerId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to delete farmer");
  }

  return data;
}

export async function getAllFarmers() {
  const response = await fetch(`${API_URL}/farmers/`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to fetch farmers");
  }

  return data;
}
