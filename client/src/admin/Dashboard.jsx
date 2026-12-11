import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import Icon from './icons.jsx';

const ACTIONS = [
  { to: '/admin/products', icon: 'plus', title: 'Add or edit products', text: 'Names, photos and descriptions' },
  { to: '/admin/site-content', icon: 'content', title: 'Update website content', text: 'Banners, headings and contact details' },
  { to: '/admin/clients', icon: 'clients', title: 'Manage client logos', text: 'Brands shown on the homepage' },
  { to: '/admin/account', icon: 'account', title: 'Account settings', text: 'Change your email and password' },
];

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  return hour < 17 ? 'Good afternoon' : 'Good evening';
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/admin/stats', { auth: true }).then(setStats).catch((e) => setError(e.message));
    api('/admin/enquiries', { auth: true }).then((list) => setRecent(list.slice(0, 5))).catch((e) => setError(e.message));
  }, []);

  const cards = [
    { label: 'Products', value: stats?.products, to: '/admin/products', icon: 'products', link: 'Manage products' },
    { label: 'Clients', value: stats?.clients, to: '/admin/clients', icon: 'clients', link: 'Manage clients' },
    { label: 'Enquiries', value: stats?.enquiries, to: '/admin/enquiries', icon: 'enquiries', link: 'View all' },
    { label: 'New Enquiries', value: stats?.newEnquiries, to: '/admin/enquiries', icon: 'bell', link: 'Follow up', highlight: true },
  ];

  return (
    <>
      <section className="dash-hero">
        <div>
          <p>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
          <h1>{greeting()}</h1>
          <span>Here is what is happening on your website.</span>
        </div>
        <a href="/" target="_blank" rel="noreferrer" className="dash-hero-btn">
          View website <Icon name="external" size={17} />
        </a>
      </section>

      {error && <p className="form-status error">{error}</p>}

      <div className="stat-grid">
        {cards.map((c) => (
          <Link key={c.label} to={c.to} className={`stat-card ${c.highlight ? 'highlight' : ''}`}>
            <div className="stat-head">
              <span className="label">{c.label}</span>
              <span className="stat-icon"><Icon name={c.icon} /></span>
            </div>
            <div className="num">{c.value ?? '–'}</div>
            <span className="stat-link">{c.link} <Icon name="arrow" size={15} /></span>
          </Link>
        ))}
      </div>

      <div className="dash-columns">
        <section className="card dash-panel">
          <header>
            <h2>Recent enquiries</h2>
            <Link to="/admin/enquiries">View all</Link>
          </header>
          {recent?.length ? (
            <ul className="dash-list">
              {recent.map((e) => (
                <li key={e._id}>
                  <span className="dash-avatar">{e.name.trim().charAt(0).toUpperCase()}</span>
                  <div>
                    <strong>{e.name}</strong>
                    <small>{e.business || e.email}</small>
                  </div>
                  <span className={`pill ${e.status}`}>{e.status}</span>
                  <time>{new Date(e.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</time>
                </li>
              ))}
            </ul>
          ) : (
            <div className="dash-empty">
              <span className="stat-icon"><Icon name="enquiries" size={24} /></span>
              <strong>{recent ? 'No enquiries yet' : 'Loading…'}</strong>
              {recent && <small>Messages from your website form will appear here.</small>}
            </div>
          )}
        </section>

        <section className="card dash-panel">
          <header><h2>Quick actions</h2></header>
          <ul className="dash-actions">
            {ACTIONS.map((a) => (
              <li key={a.to}>
                <Link to={a.to}>
                  <span className="stat-icon"><Icon name={a.icon} /></span>
                  <div>
                    <strong>{a.title}</strong>
                    <small>{a.text}</small>
                  </div>
                  <Icon name="arrow" size={17} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
