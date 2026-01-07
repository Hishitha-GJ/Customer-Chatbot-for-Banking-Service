import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { loanService } from '../services/loanService';
import type { Loan } from '../types/loanTypes';

export const useLoans = () => {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchLoans = async () => {
    setIsLoading(true);
    try {
      const data = await loanService.getLoans();
      setLoans(data);
    } catch (error: any) {
      toast.error('Failed to fetch loans');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  return {
    loans,
    isLoading,
    refreshLoans: fetchLoans,
  };
};