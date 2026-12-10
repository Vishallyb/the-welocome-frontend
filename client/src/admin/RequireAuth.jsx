import { Navigate, useLocation } from 'react-router-dom';
import { tokenStore } from '../api.js';

export default function RequireAuth({ children }) {
  const location = useLocation();
  if (!tokenStore.get()) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }
  return children;
}
