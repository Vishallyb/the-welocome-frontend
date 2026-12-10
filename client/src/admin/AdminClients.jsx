import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ImageUpload from './ImageUpload.jsx';

function ClientModal({ initial, onClose, onSaved }) {
  const [form, setForm] = useState({ name: '', tagline: '', logoUrl: '', sortOrder: 0, isActive: true, ...initial });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const isEdit = !!initial?._id;

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const saved = await api(isEdit ? `/admin/clients/${initial._id}` : '/admin/clients', {
        method: isEdit ? 'PUT' : 'POST',
        body: form,
        auth: true,
      });
      onSaved(saved, isEdit);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={save}>
          <div className="modal-head">
            <h3>{isEdit ? 'Edit Client' : 'Add Client'}</h3>
            <button type="button" className="btn-small" onClick={onClose}>✕</button>
          </div>
          <div className="form-panel">
            <label className="full">Client / brand name *
              <input value={form.name} onChange={(e) => set('name', e.target.value)} required />
            </label>
            <label className="full">Tagline (optional)
              <input value={form.tagline} onChange={(e) => set('tagline', e.target.value)} />
            </label>
            <div className="full">
              <label>Logo URL
                <input placeholder="https://..." value={form.logoUrl} onChange={(e) => set('logoUrl', e.target.value)} />
                <span className="note">Transparent PNG/SVG works best. Leave empty to show the name instead.</span>
              </label>
              <ImageUpload label="Or upload a logo image" size="300 × 150 px (logo on white or transparent background)" value={form.logoUrl} onChange={(url) => set('logoUrl', url)} />
            </div>
            <label>Sort order
              <input type="number" value={form.sortOrder} onChange={(e) => set('sortOrder', e.target.value)} />
            </label>
            <label className="check">
              <input type="checkbox" checked={form.isActive} onChange={(e) => set('isActive', e.target.checked)} style={{ marginRight: 8 }} />
              Visible on website
            </label>
          </div>
          {error && <p className="form-status error" style={{ margin: '0 22px' }}>{error}</p>}
          <div className="modal-foot">
            <button type="button" className="btn-small" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-small primary" disabled={saving}>{saving ? 'Saving…' : 'Save Client'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminClients() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const load = () => api('/admin/clients', { auth: true }).then(setItems).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const remove = async (c) => {
    if (!window.confirm(`Remove "${c.name}" from the clients list?`)) return;
    try {
      await api(`/admin/clients/${c._id}`, { method: 'DELETE', auth: true });
      setItems((list) => list.filter((x) => x._id !== c._id));
    } catch (err) {
      setError(err.message);
    }
  };

  const onSaved = (saved, isEdit) => {
    setItems((list) => (isEdit ? list.map((x) => (x._id === saved._id ? saved : x)) : [...list, saved]));
    setEditing(null);
    load();
  };

  return (
    <>
      <div className="admin-topbar">
        <div>
          <h1>Our Clients</h1>
          <p className="muted" style={{ marginBottom: 0 }}>Brands shown in the "Trusted by Leading Hospitality Brands" section.</p>
        </div>
        <button className="btn btn-dark btn-sm" onClick={() => setEditing({})}>+ Add Client</button>
      </div>

      {error && <p className="form-status error">{error}</p>}

      <div className="card table-wrap">
        <table className="table">
          <thead>
            <tr><th>Logo</th><th>Name</th><th>Order</th><th>Status</th><th style={{ width: 160 }}>Actions</th></tr>
          </thead>
          <tbody>
            {items.map((c) => (
              <tr key={c._id}>
                <td>{c.logoUrl ? <img src={c.logoUrl} alt="" style={{ objectFit: 'contain', background: '#fff' }} /> : <span className="note">Text only</span>}</td>
                <td><strong>{c.name}</strong>{c.tagline && <div className="note">{c.tagline}</div>}</td>
                <td>{c.sortOrder}</td>
                <td><span className={`pill ${c.isActive ? 'on' : 'off'}`}>{c.isActive ? 'Visible' : 'Hidden'}</span></td>
                <td>
                  <div className="actions">
                    <button className="btn-small" onClick={() => setEditing(c)}>Edit</button>
                    <button className="btn-small danger" onClick={() => remove(c)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={5} className="empty">No clients yet.</td></tr>}
          </tbody>
        </table>
      </div>

      {editing && (
        <ClientModal initial={editing._id ? editing : null} onClose={() => setEditing(null)} onSaved={onSaved} />
      )}
    </>
  );
}
