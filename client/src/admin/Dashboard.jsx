import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/admin/stats', { auth: true }).then(setStats).catch((e) => setError(e.message));
  }, []);

  const cards = stats
    ? [
        { label: 'Products', value: stats.products, to: '/admin/products' },
        { label: 'Clients', value: stats.clients, to: '/admin/clients' },
        { label: 'Enquiries', value: stats.enquiries, to: '/admin/enquiries' },
        { label: 'New Enquiries', value: stats.newEnquiries, to: '/admin/enquiries' },
      ]
    : [];

  return (
    <>
      <h1>Dashboard</h1>
      <p className="muted">Overview of your website content and incoming enquiries.</p>
      {error && <p className="form-status error">{error}</p>}
      <div className="stat-grid">
        {cards.map((c) => (
          <Link key={c.label} to={c.to} className="stat-card" style={{ display: 'block' }}>
            <div className="num">{c.value}</div>
            <div className="label">{c.label}</div>
          </Link>
        ))}
      </div>
    </>
  );
}
