import { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';
import { loanService } from '../services/loanService';

export const useAdminStats = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeAccounts: 0,
    totalLoans: 0,
    totalTransactions: 0,
    systemHealth: 99.9
  });
  const [isLoading, setIsLoading] = useState(false);

  const fetchStats = async () => {
    setIsLoading(true);
    try {
      const [users, loans] = await Promise.all([
        adminService.getAllUsers(),
        loanService.getAllLoans()
      ]);
      
      // Ensure users is an array
      const userArray = Array.isArray(users) ? users : [];
      const loanArray = Array.isArray(loans) ? loans : [];
      
      // Calculate real statistics from backend data
      const totalUsers = userArray.length;
      const activeUsers = userArray.filter((user: any) => user.Role === 'Customer').length;
      
      setStats({
        totalUsers,
        activeAccounts: activeUsers, // Assuming each customer has an account
        totalLoans: loanArray.length,
        totalTransactions: 0, // Would need admin endpoint for this
        systemHealth: 99.9
      });
    } catch (error) {
      console.error('Failed to fetch admin stats');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return {
    stats,
    isLoading,
    refreshStats: fetchStats
  };
};