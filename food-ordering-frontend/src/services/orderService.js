import api from './api';

export const orderService = {
  placeOrder: async (deliveryAddress) => {
    const response = await api.post('/api/orders', { deliveryAddress });
    return response.data;
  },

  getOrders: async () => {
    const response = await api.get('/api/orders');
    return response.data;
  },

  getOrderById: async (id) => {
    const response = await api.get(`/api/orders/${id}`);
    return response.data;
  },

  cancelOrder: async (id) => {
    const response = await api.patch(`/api/orders/${id}/cancel`);
    return response.data;
  },

  // Admin APIs
  getAllOrders: async () => {
    const response = await api.get('/api/admin/orders');
    return response.data;
  },

  updateOrderStatus: async (id, status) => {
    const response = await api.patch(`/api/admin/orders/${id}/status?status=${status}`);
    return response.data;
  }
};
