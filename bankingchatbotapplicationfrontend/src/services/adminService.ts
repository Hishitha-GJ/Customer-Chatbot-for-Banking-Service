import api from './authService';

export const adminService = {
  // User Management
  getAllUsers: async () => {
    const response = await api.get('/user/all');
    return response.data;
  },

  getActiveUsers: async () => {
    const response = await api.get('/user/active');
    return response.data;
  },

  getInactiveUsers: async () => {
    const response = await api.get('/user/inactive');
    return response.data;
  },

  activateUser: async (userId: number) => {
    const response = await api.put(`/user/${userId}/activate`);
    return response.data;
  },

  deactivateUser: async (userId: number) => {
    const response = await api.put(`/user/${userId}/deactivate`);
    return response.data;
  },
};