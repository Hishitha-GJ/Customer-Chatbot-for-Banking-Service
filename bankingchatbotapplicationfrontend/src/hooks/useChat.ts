import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { chatService } from '../services/chatService';
import type { ChatRequest, ChatMessage } from '../types/chatTypes';

export const useChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputMessage, setInputMessage] = useState('');

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      message: inputMessage,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const request: ChatRequest = {
        Message: inputMessage,
        SessionId: `session_${Date.now()}`,
      };

      const response = await chatService.sendMessage(request);
      
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        message: response.Reply,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error: any) {
      toast.error('Failed to send message');
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        message: 'Sorry, I encountered an error. Please try again.',
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  const addMessage = (msg: { message: string; isUser: boolean }) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      message: msg.message,
      isUser: msg.isUser,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  };

  return {
    messages,
    inputMessage,
    isLoading,
    setInputMessage,
    sendMessage,
    clearChat,
    addMessage,
  };
};