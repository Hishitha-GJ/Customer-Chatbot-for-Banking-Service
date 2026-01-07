import api from './authService';
import type { Faq } from '../types/faqTypes';

export const faqService = {
  getFaqs: async (): Promise<Faq[]> => {
    const response = await api.get<Faq[]>('/faq');
    return response.data;
  },

  searchFaqs: async (keyword: string): Promise<Faq[]> => {
    const response = await api.get<Faq[]>(`/faq/search?keyword=${keyword}`);
    return response.data;
  },

  createFaq: async (faq: any) => {
    const response = await api.post('/faq', faq);
    return response.data;
  },

  updateFaq: async (id: number, faq: any) => {
    const response = await api.put(`/faq/${id}`, faq);
    return response.data;
  },

  deleteFaq: async (id: number) => {
    const response = await api.delete(`/faq/${id}`);
    return response.data;
  },
};