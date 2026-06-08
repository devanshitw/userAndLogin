import axios from 'axios';
import { getToken, removeToken } from './auth.js';

const baseURL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api';

const api = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/json',
    },
}); 

api.interceptors.request.use((config) => {
  const token = getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeToken();
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export default api;