import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, tokenStore } from '../api.js';
import useSiteContent from './useSiteContent.js';
import footerLogo from '../assets/logo-footer.png';
import heroImage from '../assets/hero.png';

export default function Login() {
  const navigate = useNavigate();
  const content = useSiteContent();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
    <div className="login-page">
      <div className="login-shell">
        <aside className="login-visual" style={{ backgroundImage: `url("${content.hero.imageUrl || heroImage}")` }}>
          <div className="login-visual-text">
            <p>ADMIN PANEL</p>
            <h2>Manage your website with ease</h2>
            <span>Update text, banners, products, client logos and enquiries from one place.</span>
          </div>
        </aside>

        <main className="login-panel">
          <img className="login-logo" src={content.footer.logoUrl || footerLogo} alt="The Welcome Co." />
          <h1>Welcome back</h1>
          <p className="login-sub">Sign in to continue to your dashboard</p>

          <form onSubmit={submit}>
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
              autoComplete="username"
            />

            <label htmlFor="login-password">Password</label>
            <div className="login-password">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} aria-pressed={showPassword}>
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            {error && <p className="form-status error" role="alert">{error}</p>}
            <button className="btn btn-dark login-submit" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign In'} <span aria-hidden="true">&rarr;</span>
            </button>
          </form>

          <a href="/" className="login-back">&larr; Back to website</a>
        </main>
      </div>
    </div>
  );
}
