import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/lib/auth';
import App from '@/App';
const PrivateRoute = () => {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  return isLoggedIn ? <App /> : <Navigate to="/login" replace />;
};
export default PrivateRoute;