import axios from 'axios';

export const TOKEN_STORAGE_KEY = 'te_token';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the JWT token in headers
api.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem(TOKEN_STORAGE_KEY) ||
      localStorage.getItem('token');

    if (token && !localStorage.getItem(TOKEN_STORAGE_KEY)) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
      localStorage.removeItem('token');
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle errors globally
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      // Handle unauthorized error (e.g., redirect to login or clear token)
      // localStorage.removeItem('token');
    }
    return Promise.reject(error);
  }
);

export default api;
