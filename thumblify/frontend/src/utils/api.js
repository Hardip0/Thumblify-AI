import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('thumblify_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('thumblify_token');
      localStorage.removeItem('thumblify_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  googleAuth: (data) => api.post('/auth/google', data)
};

// ─── User ─────────────────────────────────────────────────────────────────────
export const userAPI = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data) => api.put('/user/profile', data),
  getStats: () => api.get('/user/stats'),
  uploadAvatar: (formData) => api.post('/user/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
};

// ─── Thumbnails ───────────────────────────────────────────────────────────────
export const thumbnailAPI = {
  generate: (data) => api.post('/thumbnail/generate', data),
  getHistory: (page = 1, limit = 12) => api.get(`/thumbnail/history?page=${page}&limit=${limit}`),
  delete: (id) => api.delete(`/thumbnail/${id}`),
  incrementDownload: (id) => api.post(`/thumbnail/${id}/download`)
};

// ─── Plans ────────────────────────────────────────────────────────────────────
export const plansAPI = {
  getPlans: () => api.get('/plans')
};

export default api;
