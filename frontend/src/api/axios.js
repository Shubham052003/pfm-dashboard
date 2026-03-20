import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
});

// Attach token automatically (optional but good)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;

// Response interceptor — handle 401 globally (token expired)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('pfm_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

