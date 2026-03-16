import axios from 'axios'
import { useAppStore } from '../store'; 

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Flag to prevent multiple refresh calls at once
let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, tk: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) prom.reject(error);
    else prom.resolve(tk);
  });
  failedQueue = [];
};

api.interceptors.request.use(
  (config) => {
    const tk = useAppStore.getState().token?.access_token
    if (tk) {
      config.headers.Authorization = `Bearer ${tk}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If 401 and we haven't tried to retry this specific request yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      
      if (isRefreshing) {
        // If a refresh is already in progress, wait in the queue
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(tk => {
          originalRequest.headers['Authorization'] = 'Bearer ' + tk;
          return api(originalRequest);
        }).catch(err => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const res = await axios.post(`${API_URL}/token`);
        const { access_token, refresh_token } = res.data;

        useAppStore.getState().setToken({
            access_token: access_token,
            refresh_token: refresh_token
        });
        
        // Update the current failed request and process the queue
        api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;
        processQueue(null, access_token);
        
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        useAppStore.getState().setToken(null)
        useAppStore.getState().setUser(null)
        useAppStore.getState().openLogin()
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  }
);

export default api;
