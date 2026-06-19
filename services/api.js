import * as SecureStore from 'expo-secure-store';
import { API_URL } from '../constants/theme';

const TOKEN_KEY = 'gl_token';

export async function getToken() {
  return await SecureStore.getItemAsync(TOKEN_KEY);
}

export async function saveToken(token) {
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function removeToken() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

async function request(path, options = {}) {
  const token = await getToken();
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Ошибка сервера');
  return data;
}

export const api = {
  login: (email, password) =>
    request('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (name, email, password, phone) =>
    request('/api/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password, phone, role: 'client' }) }),
  me: () => request('/api/auth/me'),
  subscriptions: () => request('/api/client/subscription'),
  visits: () => request('/api/client/visits'),
  notifications: () => request('/api/client/notifications'),
};
