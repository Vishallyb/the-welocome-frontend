import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, tokenStore } from '../api.js';
import { LeafMark } from '../components/Logo.jsx';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api('/auth/login', { method: 'POST', body: { email, password } });
      tokenStore.set(data.token);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrap admin-body">
      <div className="login-card">
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <LeafMark size={52} />
        </div>
        <h1>Admin Login</h1>
        <p className="muted">The Welcome Co. content management</p>
        <form onSubmit={submit}>
          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
          </label>
          {error && <p className="form-status error">{error}</p>}
          <button className="btn btn-dark" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'} <span aria-hidden="true">&rarr;</span>
          </button>
        </form>
        <p className="note" style={{ textAlign: 'center', marginTop: 18 }}>
          <a href="/" style={{ color: 'var(--gold)' }}>&larr; Back to website</a>
        </p>
      </div>
    </div>
  );
}
