import { useEffect, useState } from 'react';
import { api } from '../api.js';

const STATUSES = ['new', 'contacted', 'closed'];

export default function AdminEnquiries() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const load = () => {
    const q = status ? `?status=${status}` : '';
    api(`/admin/enquiries${q}`, { auth: true }).then(setItems).catch((e) => setError(e.message));
  };
  useEffect(load, [status]);

  const update = async (id, next) => {
    try {
      const doc = await api(`/admin/enquiries/${id}`, { method: 'PATCH', body: { status: next }, auth: true });
      setItems((list) => list.map((x) => (x._id === id ? doc : x)));
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this enquiry?')) return;
    await api(`/admin/enquiries/${id}`, { method: 'DELETE', auth: true });
    setItems((list) => list.filter((x) => x._id !== id));
  };

  return (
    <>
      <div className="admin-topbar">
        <div>
          <h1>Enquiries</h1>
          <p className="muted" style={{ marginBottom: 0 }}>Messages submitted through the "Send Us an Enquiry" form.</p>
        </div>
      </div>

      <div className="filters">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
        </select>
      </div>

      {error && <p className="form-status error">{error}</p>}

      <div className="card table-wrap">
        <table className="table">
          <thead>
            <tr><th>Date</th><th>Contact</th><th>Property</th><th>Message</th><th>Status</th><th style={{ width: 150 }}>Actions</th></tr>
          </thead>
          <tbody>
            {items.map((e) => (
              <tr key={e._id}>
                <td>{new Date(e.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</td>
                <td>
                  <strong>{e.name}</strong>
                  <div className="note"><a href={`mailto:${e.email}`}>{e.email}</a></div>
                  <div className="note">{e.phone}</div>
                </td>
                <td>{e.business || <span className="note">—</span>}</td>
                <td className="msg-cell">{e.message}</td>
                <td>
                  <span className={`pill ${e.status}`}>{e.status}</span>
                  <div style={{ marginTop: 8 }}>
                    <select value={e.status} onChange={(ev) => update(e._id, ev.target.value)} style={{ font: 'inherit', fontSize: 13, padding: 4 }}>
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </td>
                <td>
                  <div className="actions">
                    <a className="btn-small" href={`https://wa.me/${e.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">WhatsApp</a>
                    <button className="btn-small danger" onClick={() => remove(e._id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={6} className="empty">No enquiries yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
