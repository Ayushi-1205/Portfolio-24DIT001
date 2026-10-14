const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const getToken = () => localStorage.getItem('authToken');
export const setToken = (token) => localStorage.setItem('authToken', token);
export const clearToken = () => localStorage.removeItem('authToken');

const getHeaders = () => {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
};

const handleResponse = async (res) => {
  if (res.status === 401) {
    clearToken();
    window.dispatchEvent(new Event('auth-failed'));
    throw new Error('Unauthorized');
  }
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || 'Request failed');
  }
  return res.json();
};

export const register = (email, password) =>
  fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  }).then(handleResponse);

export const login = (email, password) =>
  fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  }).then(handleResponse);

export const getMe = () =>
  fetch(`${BASE_URL}/auth/me`, { headers: getHeaders() }).then(handleResponse);

export const getTasks = () => 
  fetch(`${BASE_URL}/tasks`, { headers: getHeaders() }).then(handleResponse);

export const createTask = (task) => 
  fetch(`${BASE_URL}/tasks`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(task)
  }).then(handleResponse);

export const updateTask = (id, task) => 
  fetch(`${BASE_URL}/tasks/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(task)
  }).then(handleResponse);

export const deleteTask = (id) => 
  fetch(`${BASE_URL}/tasks/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  }).then(handleResponse);

export const generateTaskDescription = (title) =>
  fetch(`${BASE_URL}/api/ai/generate-description`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ title }),
  }).then(handleResponse);

