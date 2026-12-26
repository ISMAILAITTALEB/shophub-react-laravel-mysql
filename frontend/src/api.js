const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export function getToken() {
  return localStorage.getItem('shophub_token');
}
export function setToken(token) {
  if (token) localStorage.setItem('shophub_token', token);
  else localStorage.removeItem('shophub_token');
}

export async function api(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data.message || Object.values(data.errors || {}).flat()[0] || `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data;
}

export const listFrom = (data) => (Array.isArray(data) ? data : data.data || []);
