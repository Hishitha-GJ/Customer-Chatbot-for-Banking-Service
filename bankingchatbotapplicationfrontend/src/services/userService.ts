import api from './authService';

export const userService = {
  getProfile: async () => {
    const response = await api.get('/user/profile');
    return response.data;
  },

  getUserWithAccounts: async () => {
    const response = await api.get('/user/with-accounts');
    return response.data;
  },

  getUserWithLoans: async () => {
    const response = await api.get('/user/with-loans');
    return response.data;
  },

  updateProfile: async (profileData: any) => {
    const response = await api.put('/user/profile', profileData);
    return response.data;
  },

  uploadProfileImage: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/user/profile/upload-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  deleteProfileImage: async () => {
    const response = await api.delete('/user/profile/image');
    return response.data;
  },
};