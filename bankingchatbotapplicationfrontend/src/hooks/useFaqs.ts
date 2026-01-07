import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { faqService } from '../services/faqService';
import type { Faq } from '../types/faqTypes';

export const useFaqs = () => {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const fetchFaqs = async () => {
    setIsLoading(true);
    try {
      const data = await faqService.getFaqs();
      setFaqs(data);
    } catch (error: any) {
      toast.error('Failed to fetch FAQs');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchFaqsByKeyword = async (keyword: string) => {
    setIsLoading(true);
    try {
      const data = await faqService.searchFaqs(keyword);
      setFaqs(data);
      setSelectedCategory(keyword);
    } catch (error: any) {
      toast.error('Failed to search FAQs');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  return {
    faqs,
    isLoading,
    selectedCategory,
    fetchFaqsByKeyword,
    refreshFaqs: fetchFaqs,
  };
};