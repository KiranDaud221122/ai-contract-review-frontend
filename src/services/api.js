import axios from 'axios';

const api = axios.create();

// src/services/api.js
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
    // Optional: keep X-User-Id if your services still read it directly
    config.headers['X-User-Id'] = token;
  }
  return config;
});

export const loginUser = (data) => api.post('/api/auth/login', data);
export const registerUser = (data) => api.post('/api/users', data);

export const uploadContract = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const userId = localStorage.getItem('userId') || 'test-user';
  return api.post(`/api/v1/contracts/upload?userId=user-test-${userId}`, formData);
};

export const getUserContracts = () => api.get('/api/v1/contracts/user');

export const getReview = (contractId) => api.get(`/api/reviews/contract/${contractId}`);

export default api;