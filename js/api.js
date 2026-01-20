import { API_KEY } from './config.js';

export async function fetchWithAuth(url, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY,
    ...(options.headers || {})
  };
  return fetch(url, { ...options, headers });
}

export async function fetchAllCars(API_URL) {
  const response = await fetchWithAuth(API_URL);
  if (!response.ok) throw new Error('HTTP ' + response.status);

  const result = await response.json();
  return Array.isArray(result) ? result : (result.cars || result.data || []);
}

export async function createCar(API_URL, carData) {
  try {
    const response = await fetchWithAuth(API_URL, {
      method: 'POST',
      body: JSON.stringify(carData)
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return await response.json();
  } catch (e) {
    console.error('Create car failed:', e);
    return null;
  }
}

export async function deleteCar(API_URL, carId) {
  try {
    const response = await fetchWithAuth(`${API_URL}/${carId}`, { method: 'DELETE' });

    if (response.status === 204) return true;
    if (!response.ok) {
      if (response.status === 404) return true;
      throw new Error('HTTP ' + response.status);
    }
    return true;
  } catch (e) {
    console.error('Delete car failed:', e);
    return false;
  }
}

export async function fetchCarById(API_BASE_URL, carId) {
  const url = `${API_BASE_URL}/api/cars/${carId}`;
  const response = await fetchWithAuth(url);

  if (!response.ok) throw new Error(`Voiture introuvable (HTTP ${response.status})`);

  const result = await response.json();
  return result.data ?? result;
}
