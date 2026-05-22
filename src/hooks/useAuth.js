import { useAuth } from '../context/AuthContext';

export const useAuthHook = () => {
  const { user, userRole, login, register, logout, loading } = useAuth();
  
  const isAuthenticated = !!user;
  const isFarmer = userRole === 'farmer';
  const isCustomer = userRole === 'customer';
  
  return {
    user,
    userRole,
    isAuthenticated,
    isFarmer,
    isCustomer,
    login,
    register,
    logout,
    loading
  };
};