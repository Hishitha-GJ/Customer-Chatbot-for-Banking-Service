import api from './authService';
import type { Card } from '../types/cardTypes';

export const cardService = {
  getCards: async (): Promise<Card[]> => {
    const response = await api.get<Card[]>('/card');
    return response.data;
  },

  getActiveCards: async (): Promise<Card[]> => {
    const response = await api.get<Card[]>('/card/active');
    return response.data;
  },

  getAllCards: async () => {
    const response = await api.get('/card/admin/all');
    return response.data;
  },
};