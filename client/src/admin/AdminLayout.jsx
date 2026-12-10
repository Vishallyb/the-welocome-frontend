import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { tokenStore } from '../api.js';
import useSiteContent from './useSiteContent.js';
import footerLogo from '../assets/logo-footer.png';

const LINKS = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/clients', label: 'Clients' },
  { to: '/admin/site-content', label: 'Website Content' },
  { to: '/admin/enquiries', label: 'Enquiries' },
  { to: '/admin/account', label: 'Account' },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const content = useSiteContent();
  const logout = () => {
    tokenStore.clear();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="admin-body">
      <div className="admin-shell">
        <aside className="admin-sidebar">
          <div className="brand">
            <img src={content.footer.logoUrl || footerLogo} alt="The Welcome Co." />
            <small>Admin Panel</small>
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
