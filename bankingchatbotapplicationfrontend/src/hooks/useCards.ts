import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { cardService } from '../services/cardService';
import type { Card } from '../types/cardTypes';

export const useCards = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchCards = async () => {
    setIsLoading(true);
    try {
      const data = await cardService.getCards();
      setCards(data);
    } catch (error: any) {
      toast.error('Failed to fetch cards');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  return {
    cards,
    isLoading,
    refreshCards: fetchCards,
  };
};