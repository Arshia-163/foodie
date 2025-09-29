// Centralized Axios client for API calls
// Reads base URL from VITE_API_URL (fallback to localhost:8080)
import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL?.replace(/\/$/, '') || 'http://localhost:8080';

export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Helper to log (can be expanded later for interceptors)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response) {
      console.error('API error:', err.response.status, err.response.data);
    } else {
      console.error('Network / CORS error:', err.message);
    }
    return Promise.reject(err);
  }
);

export const getApiBase = () => baseURL;
