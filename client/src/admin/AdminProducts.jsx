import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ImageUpload from './ImageUpload.jsx';

const EMPTY = { name: '', category: '', description: '', imageUrl: '', featured: false, sortOrder: 0, isActive: true };

function ProductModal({ initial, categories, onClose, onSaved }) {
  const [form, setForm] = useState({ ...EMPTY, category: categories[0] || '', ...initial });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const path = initial?._id ? `/admin/products/${initial._id}` : '/admin/products';
      const saved = await api(path, { method: initial?._id ? 'PUT' : 'POST', body: form, auth: true });
      onSaved(saved, !!initial?._id);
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
            <h3>{initial?._id ? 'Edit Product' : 'Add Product'}</h3>
            <button type="button" className="btn-small" onClick={onClose}>✕</button>
          </div>
          <div className="form-panel">
            <label className="full">Product name *
              <input value={form.name} onChange={(e) => set('name', e.target.value)} required />
            </label>
            <label>Category *
              <select value={form.category} onChange={(e) => set('category', e.target.value)} required>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <label>Sort order
              <input type="number" value={form.sortOrder} onChange={(e) => set('sortOrder', e.target.value)} />
            </label>
            <label className="full">Description
              <textarea rows={3} value={form.description} onChange={(e) => set('description', e.target.value)} />
            </label>
            <div className="full">
              <label>Image URL
                <input placeholder="https://..." value={form.imageUrl} onChange={(e) => set('imageUrl', e.target.value)} />
                <span className="note">Paste a direct link to a product photo (landscape, around 1200×800 works best).</span>
              </label>
              <ImageUpload label="Or upload a product photo" value={form.imageUrl} onChange={(url) => set('imageUrl', url)} />
            </div>
            <label className="check">
              <input type="checkbox" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} style={{ marginRight: 8 }} />
              Featured
            </label>
            <label className="check">
              <input type="checkbox" checked={form.isActive} onChange={(e) => set('isActive', e.target.checked)} style={{ marginRight: 8 }} />
              Visible on website
            </label>
          </div>
          {error && <p className="form-status error" style={{ margin: '0 22px' }}>{error}</p>}
          <div className="modal-foot">
            <button type="button" className="btn-small" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-small primary" disabled={saving}>{saving ? 'Saving…' : 'Save Product'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminProducts() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filter, setFilter] = useState('');
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const load = () =>
    api('/admin/products', { auth: true }).then(setItems).catch((e) => setError(e.message));

  useEffect(() => {
    load();
    api('/admin/categories', { auth: true }).then(setCategories).catch(() => {});
  }, []);

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.name}"?`)) return;
    try {
      await api(`/admin/products/${p._id}`, { method: 'DELETE', auth: true });
      setItems((list) => list.filter((x) => x._id !== p._id));
    } catch (err) {
      setError(err.message);
    }
  };

  const onSaved = (saved, isEdit) => {
    setItems((list) => (isEdit ? list.map((x) => (x._id === saved._id ? saved : x)) : [...list, saved]));
    setEditing(null);
    load();
  };

  const visible = filter ? items.filter((i) => i.category === filter) : items;

  return (
    <>
      <div className="admin-topbar">
        <div>
          <h1>Products</h1>
          <p className="muted" style={{ marginBottom: 0 }}>Manage the products shown in the "Our Products" and "Amenity Pouch" sections.</p>
        </div>
        <button className="btn btn-dark btn-sm" onClick={() => setEditing({})}>+ Add Product</button>
      </div>

      <div className="filters">
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {error && <p className="form-status error">{error}</p>}

      <div className="card table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Image</th><th>Name</th><th>Category</th><th>Order</th><th>Status</th><th style={{ width: 160 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((p) => (
              <tr key={p._id}>
                <td>{p.imageUrl ? <img src={p.imageUrl} alt="" /> : <span className="note">No image</span>}</td>
                <td><strong>{p.name}</strong>{p.featured && <span className="pill" style={{ marginLeft: 8 }}>Featured</span>}<div className="note">{p.description}</div></td>
                <td>{p.category}</td>
                <td>{p.sortOrder}</td>
                <td><span className={`pill ${p.isActive ? 'on' : 'off'}`}>{p.isActive ? 'Visible' : 'Hidden'}</span></td>
                <td>
                  <div className="actions">
                    <button className="btn-small" onClick={() => setEditing(p)}>Edit</button>
                    <button className="btn-small danger" onClick={() => remove(p)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {visible.length === 0 && <tr><td colSpan={6} className="empty">No products yet. Click "Add Product" to create one.</td></tr>}
          </tbody>
        </table>
      </div>

      {editing && (
        <ProductModal
          initial={editing._id ? editing : null}
          categories={categories}
          onClose={() => setEditing(null)}
          onSaved={onSaved}
        />
      )}
    </>
  );
}
