import api from './authService';
import type { Loan } from '../types/loanTypes';

export const loanService = {
  getLoans: async (): Promise<Loan[]> => {
    const response = await api.get<Loan[]>('/loan');
    return response.data;
  },

  getActiveLoans: async (): Promise<Loan[]> => {
    const response = await api.get<Loan[]>('/loan/active');
    return response.data;
  },

  getTotalLoanAmount: async (): Promise<{ TotalLoanAmount: number }> => {
    const response = await api.get<{ TotalLoanAmount: number }>('/loan/total-amount');
    return response.data;
  },

  getAllLoans: async () => {
    const response = await api.get('/loan/admin/all');
    return response.data;
  },
};