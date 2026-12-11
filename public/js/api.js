// api.js - everything that talks to the server

// Token lives in a JS variable only (lost on refresh, never hard-coded)
let token = null;
export const isLoggedIn = () => token !== null;

// Turns a Response into data, and throws our own error for non-2xx codes.
// fetch() only rejects on network failure, so a 404/401 must be checked via response.ok.
async function request(url, options = {}) {
  const response = await fetch(url, options);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(body.message || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return body;
}

export async function fetchBooks() {
  const body = await request('/api/books');
  return body.data;
}

export async function login(email, password) {
  const body = await request('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  token = body.data.token;
  return body.data.user;
}

export async function addBook(book) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const body = await request('/api/books', {
    method: 'POST',
    headers,
    body: JSON.stringify(book),
  });
  return body.data;
}
