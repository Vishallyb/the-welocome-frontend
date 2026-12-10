import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { tokenStore } from '../api.js';
import { LeafMark } from '../components/Logo.jsx';

const LINKS = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/clients', label: 'Clients' },
  { to: '/admin/site-content', label: 'Website Content' },
  { to: '/admin/enquiries', label: 'Enquiries' },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const logout = () => {
    tokenStore.clear();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="admin-body">
      <div className="admin-shell">
        <aside className="admin-sidebar">
          <div className="brand">
            <LeafMark size={30} color="#fff" />
            <span>The Welcome Co.<br /><small style={{ fontWeight: 400, color: '#aaa' }}>Admin Panel</small></span>
          </div>
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'active' : '')}>
              {l.label}
            </NavLink>
          ))}
          <div className="spacer" />
          <a href="/" target="_blank" rel="noreferrer">View website ↗</a>
          <button onClick={logout}>Log out</button>
        </aside>
        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
