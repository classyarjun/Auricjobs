import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const getToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

apiClient.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const requestUrl = error.config?.url || '';
      const publicRoutes = [
        '/jobs',
        '/applications',
        '/payments',
        '/candidates',
        '/auth/login',
        '/auth/logout',
      ];
      const isPublicRoute = publicRoutes.some((route) => requestUrl.startsWith(route));
      if (!isPublicRoute && typeof window !== 'undefined') {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        window.location.href = requestUrl.startsWith('/admin') ? '/admin/login' : '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;