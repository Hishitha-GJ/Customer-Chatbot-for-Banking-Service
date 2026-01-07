import api from './authService';
import type { Account } from '../types/accountTypes';

export const accountService = {
  getAccounts: async (): Promise<Account[]> => {
    const response = await api.get<Account[]>('/account');
    return response.data;
  },

  getBalance: async (accountId: number): Promise<{ Balance: number }> => {
    const response = await api.get<{ Balance: number }>(`/account/${accountId}/balance`);
    return response.data;
  },

  getAllAccounts: async () => {
    const response = await api.get('/account/admin/all');
    return response.data;
  },
};