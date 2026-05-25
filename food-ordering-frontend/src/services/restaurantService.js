import api from './api';

export const restaurantService = {
  getRestaurants: async (query = '') => {
    const response = await api.get(`/api/restaurants?query=${query}`);
    return response.data;
  },

  getRestaurantById: async (id) => {
    const response = await api.get(`/api/restaurants/${id}`);
    return response.data;
  },

  // Admin APIs
  createRestaurant: async (data) => {
    const response = await api.post('/api/admin/restaurants', data);
    return response.data;
  },

  updateRestaurant: async (id, data) => {
    const response = await api.put(`/api/admin/restaurants/${id}`, data);
    return response.data;
  },

  deleteRestaurant: async (id) => {
    const response = await api.delete(`/api/admin/restaurants/${id}`);
    return response.data;
  },

  toggleStatus: async (id, active) => {
    const response = await api.patch(`/api/admin/restaurants/${id}/status?active=${active}`);
    return response.data;
  }
};
