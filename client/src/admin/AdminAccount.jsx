import { useEffect, useState } from 'react';
import { api } from '../api.js';

const EMPTY_PASSWORDS = { currentPassword: '', newPassword: '', confirmPassword: '' };

export default function AdminAccount() {
  const [form, setForm] = useState({ email: '', ...EMPTY_PASSWORDS });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  useEffect(() => {
    api('/admin/account', { auth: true })
      .then(({ email }) => set('email', email))
      .catch((err) => setStatus({ type: 'error', text: err.message }));
  }, []);

  const save = async (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) {
      setStatus({ type: 'error', text: 'New passwords do not match' });
      return;
    }
    setSaving(true);
    setStatus({ type: '', text: '' });
    try {
      const { email } = await api('/admin/account', { method: 'PUT', body: form, auth: true });
      setForm({ email, ...EMPTY_PASSWORDS });
      setStatus({ type: 'success', text: 'Login details updated. Use them the next time you sign in.' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="admin-topbar">
        <div>
          <h1>Account</h1>
          <p className="muted" style={{ marginBottom: 0 }}>Change the email and password you use to sign in.</p>
        </div>
      </div>

      <form className="card" style={{ maxWidth: 560 }} onSubmit={save}>
        <div className="form-panel">
          <label className="full">Login email (admin ID)
            <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} required autoComplete="username" />
          </label>
          <label className="full">Current password *
            <input type="password" value={form.currentPassword} onChange={(e) => set('currentPassword', e.target.value)} required autoComplete="current-password" />
          </label>
          <label>New password
            <input type="password" value={form.newPassword} onChange={(e) => set('newPassword', e.target.value)} minLength={12} autoComplete="new-password" />
          </label>
          <label>Confirm new password
            <input type="password" value={form.confirmPassword} onChange={(e) => set('confirmPassword', e.target.value)} required={!!form.newPassword} autoComplete="new-password" />
          </label>
          <p className="note full">At least 12 characters. Leave the new password empty to change only the email.</p>
        </div>
        {status.text && <p className={`form-status ${status.type}`} style={{ margin: '0 22px' }}>{status.text}</p>}
        <div className="modal-foot">
          <button type="submit" className="btn-small primary" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
        </div>
      </form>
    </>
  );
}
