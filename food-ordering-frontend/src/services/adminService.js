import api from './api';

export const adminService = {
  getAnalytics: async () => {
    const response = await api.get('/api/admin/analytics');
    return response.data;
  },

  getUsers: async () => {
    const response = await api.get('/api/admin/users');
    return response.data;
  },

  toggleUserBlock: async (id) => {
    const response = await api.patch(`/api/admin/users/${id}/block`);
    return response.data;
  }
};
