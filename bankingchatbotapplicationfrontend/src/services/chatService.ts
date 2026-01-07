import api from './authService';
import type { ChatRequest, ChatResponse } from '../types/chatTypes';

export const chatService = {
  sendMessage: async (request: ChatRequest): Promise<ChatResponse> => {
    const response = await api.post<ChatResponse>('/chat', request);
    return response.data;
  },

  getSuggestions: async (query: string = ''): Promise<string[]> => {
    const response = await api.get<string[]>(`/chat/suggestions?query=${query}`);
    return response.data;
  },

  addChatLog: async (chatLog: any): Promise<any> => {
    const response = await api.post('/chat/log', chatLog);
    return response.data;
  },

  getChatHistory: async (count: number = 10): Promise<any[]> => {
    const response = await api.get(`/chat/history?count=${count}`);
    return response.data;
  },

  getAllChats: async (count: number = 50) => {
    const response = await api.get(`/chat/admin/all-chats?count=${count}`);
    return response.data;
  },

  getResolvedChats: async (count: number = 50) => {
    const response = await api.get(`/chat/admin/resolved-chats?count=${count}`);
    return response.data;
  },

  getUnresolvedChats: async (count: number = 50) => {
    const response = await api.get(`/chat/admin/unresolved-chats?count=${count}`);
    return response.data;
  },

  markChatAsResolved: async (id: number) => {
    const response = await api.put(`/chat/admin/mark-resolved/${id}`);
    return response.data;
  },

  deleteChat: async (id: number) => {
    const response = await api.delete(`/chat/admin/chat/${id}`);
    return response.data;
  },

  updateChatReply: async (id: number, reply: string) => {
    const response = await api.put(`/chat/admin/chat/${id}/reply`, { Reply: reply });
    return response.data;
  },

  getUserChatHistory: async (userId: number, count: number = 20) => {
    const response = await api.get(`/chat/admin/user/${userId}/history?count=${count}`);
    return response.data;
  },
};