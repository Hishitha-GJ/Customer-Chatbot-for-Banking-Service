import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { transactionService } from '../services/transactionService';
import type { Transaction } from '../types/transactionTypes';

export const useTransactions = (accountId?: number) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchTransactions = async (count: number = 5, specificAccountId?: number) => {
    if (!accountId && !specificAccountId) {
      setTransactions([]);
      return;
    }
    
    setIsLoading(true);
    try {
      const data = await transactionService.getRecentTransactions(count, specificAccountId || accountId);
      setTransactions(data);
    } catch (error: any) {
      toast.error('Failed to fetch transactions');
      setTransactions([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (accountId) {
      fetchTransactions();
    } else {
      setTransactions([]);
    }
  }, [accountId]);

  return {
    transactions,
    isLoading,
    fetchTransactions,
  };
};

// Legacy hook for backward compatibility
export const useRecentTransactions = () => {
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchRecentTransactions = async (count: number = 5) => {
    setIsLoading(true);
    try {
      const data = await transactionService.getRecentTransactions(count);
      setRecentTransactions(data);
    } catch (error: any) {
      toast.error('Failed to fetch recent transactions');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRecentTransactions();
  }, []);

  return {
    recentTransactions,
    isLoading,
    fetchRecentTransactions,
  };
};