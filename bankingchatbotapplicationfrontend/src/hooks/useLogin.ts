import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import type { LoginRequest } from '../types/authTypes';

export const useLogin = () => {
  const [formData, setFormData] = useState<LoginRequest>({
    Email: '',
    Password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (field: keyof LoginRequest, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.Email || !formData.Password || isLoading) {
      if (!formData.Email || !formData.Password) {
        toast.error('Please fill in all fields');
      }
      return;
    }

    setIsLoading(true);

    try {
      const response = await login(formData);
      toast.success('Login successful! Welcome back.');
      
      // Redirect based on user role
      if (response.Role?.toLowerCase() === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/customer-dashboard');
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.response?.data || 'Login failed. Please check your credentials.';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ Email: '', Password: '' });
  };

  return {
    formData,
    isLoading,
    handleInputChange,
    handleSubmit,
    resetForm,
  };
};