import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

export const useNavigation = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const goToLogin = () => {
    navigate('/login');
  };

  const goToHome = () => {
    navigate('/');
  };

  const goToDashboard = () => {
    if (user?.Role?.toLowerCase() === 'admin') {
      navigate('/admin-dashboard');
    } else {
      navigate('/customer-dashboard');
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return {
    goToLogin,
    goToHome,
    goToDashboard,
    handleLogout,
  };
};