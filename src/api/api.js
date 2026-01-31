// API Configuration for Spring Boot Backend
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';
const API_TIMEOUT = import.meta.env.VITE_API_TIMEOUT || 10000;

// Create axios instance with default config
let axiosInstance;

// Initialize axios when available
const initializeAxios = async () => {
  try {
    const axios = (await import('axios')).default;
    axiosInstance = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: API_TIMEOUT, // configurable timeout
    });

    // Add request interceptor to include JWT token
    axiosInstance.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor to handle errors
    axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Token expired or invalid
          // Don't redirect if it's a login failure (unless we want to clear state)
          const isLoginRequest = error.config?.url?.includes('/auth/login');

          if (!isLoginRequest) {
            localStorage.removeItem('authToken');
            localStorage.removeItem('userRole');
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );

    return axiosInstance;
  } catch (error) {
    console.error('Axios not available, using fetch fallback');
    return null;
  }
};

// Fallback fetch function
const fetchWithAuth = async (url, options = {}) => {
  const token = localStorage.getItem('authToken');
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    window.location.href = '/login';
    throw new Error('Unauthorized');
  }

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// API service object
const api = {
  // Initialize the service
  init: async () => {
    axiosInstance = await initializeAxios();
  },

  // Generic request method
  request: async (method, url, data = null) => {
    if (axiosInstance) {
      const response = await axiosInstance({
        method,
        url,
        data,
      });
      return response.data;
    } else {
      // Fallback to fetch
      const options = {
        method,
      };
      if (data) {
        options.body = JSON.stringify(data);
      }
      return await fetchWithAuth(url, options);
    }
  },

  // Convenience methods
  get: (url) => api.request('GET', url),
  post: (url, data) => api.request('POST', url, data),
  put: (url, data) => api.request('PUT', url, data),
  delete: (url) => api.request('DELETE', url),
};

export default api;