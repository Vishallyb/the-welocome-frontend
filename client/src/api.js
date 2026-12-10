// Small fetch wrapper used by both the public site and the admin panel.
const TOKEN_KEY = 'wc_admin_token';

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export async function api(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth && tokenStore.get()) headers.Authorization = `Bearer ${tokenStore.get()}`;

  const res = await fetch(`/api${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    if (res.status === 401 && auth) {
      tokenStore.clear();
      if (!window.location.pathname.startsWith('/admin/login')) window.location.href = '/admin/login';
    }
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}
