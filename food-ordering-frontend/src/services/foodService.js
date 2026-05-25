import api from './api';

export const foodService = {
  getFoods: async (restaurantId = '', query = '') => {
    let url = '/api/foods';
    const params = [];
    if (restaurantId) params.push(`restaurantId=${restaurantId}`);
    if (query) params.push(`query=${query}`);
    if (params.length > 0) url += `?${params.join('&')}`;
    
    const response = await api.get(url);
    return response.data;
  },

  getFoodById: async (id) => {
    const response = await api.get(`/api/foods/${id}`);
    return response.data;
  },

  getCategories: async () => {
    const response = await api.get('/api/foods/categories');
    return response.data;
  },

  // Admin APIs
  createFoodItem: async (data) => {
    const response = await api.post('/api/admin/foods', data);
    return response.data;
  },

  updateFoodItem: async (id, data) => {
    const response = await api.put(`/api/admin/foods/${id}`, data);
    return response.data;
  },

  deleteFoodItem: async (id) => {
    const response = await api.delete(`/api/admin/foods/${id}`);
    return response.data;
  }
};
