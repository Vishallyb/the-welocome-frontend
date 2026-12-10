import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import AdminLayout from './admin/AdminLayout.jsx';
import Login from './admin/Login.jsx';
import Dashboard from './admin/Dashboard.jsx';
import AdminProducts from './admin/AdminProducts.jsx';
import AdminClients from './admin/AdminClients.jsx';
import AdminEnquiries from './admin/AdminEnquiries.jsx';
import AdminSiteContent from './admin/AdminSiteContent.jsx';
import AdminAccount from './admin/AdminAccount.jsx';
import RequireAuth from './admin/RequireAuth.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/admin/login" element={<Login />} />
      <Route
        path="/admin"
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="clients" element={<AdminClients />} />
        <Route path="enquiries" element={<AdminEnquiries />} />
        <Route path="site-content" element={<AdminSiteContent />} />
        <Route path="account" element={<AdminAccount />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
