import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { tokenStore } from '../api.js';
import useSiteContent from './useSiteContent.js';
import Icon from './icons.jsx';
import footerLogo from '../assets/logo-footer.png';

const LINKS = [
  { to: '/admin', label: 'Dashboard', icon: 'dashboard', end: true },
  { to: '/admin/products', label: 'Products', icon: 'products' },
  { to: '/admin/clients', label: 'Clients', icon: 'clients' },
  { to: '/admin/site-content', label: 'Website Content', icon: 'content' },
  { to: '/admin/enquiries', label: 'Enquiries', icon: 'enquiries' },
  { to: '/admin/account', label: 'Account', icon: 'account' },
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
              <Icon name={l.icon} />
              {l.label}
            </NavLink>
          ))}
          <div className="spacer" />
          <a href="/" target="_blank" rel="noreferrer"><Icon name="external" /> View website</a>
          <button onClick={logout}><Icon name="logout" size={18} /> Log out</button>
        </aside>
        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
