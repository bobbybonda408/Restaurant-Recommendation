import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Search Restaurants
export const searchRestaurants = async (params) => {
  const response = await api.get('/restaurants/search', { params });
  return response.data;
};

// Get Restaurant by ID
export const getRestaurantById = async (id) => {
  const response = await api.get(`/restaurants/${id}`);
  return response.data;
};

// Get All Restaurants
export const getAllRestaurants = async () => {
  const response = await api.get('/restaurants');
  return response.data;
};

// Get All Cuisines
export const getCuisines = async () => {
  const response = await api.get('/restaurants/cuisines');
  return response.data;
};

// Add Restaurant
export const addRestaurant = async (restaurantData) => {
  const response = await api.post('/restaurants', restaurantData);
  return response.data;
};

// Update Restaurant
export const updateRestaurant = async (id, restaurantData) => {
  const response = await api.put(
    `/restaurants/${id}`,
    restaurantData
  );
  return response.data;
};

// Delete Restaurant
export const deleteRestaurant = async (id) => {
  const response = await api.delete(`/restaurants/${id}`);
  return response.data;
};

export default api;
