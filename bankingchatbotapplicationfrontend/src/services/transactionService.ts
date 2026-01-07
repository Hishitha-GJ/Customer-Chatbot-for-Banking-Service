import api from './authService';
import type { Transaction } from '../types/transactionTypes';

export const transactionService = {
  getRecentTransactions: async (count: number = 5, accountId?: number): Promise<Transaction[]> => {
    const params = new URLSearchParams({ count: count.toString() });
    if (accountId) {
      params.append('accountId', accountId.toString());
    }
    const response = await api.get<Transaction[]>(`/transaction/recent?${params.toString()}`);
    return response.data;
  },

  getAllTransactions: async (count: number = 100) => {
    const response = await api.get(`/transaction/admin/all?count=${count}&_t=${Date.now()}`);
    return response.data;
  },
};