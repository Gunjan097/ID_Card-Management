import axios from "axios";

const apiBase = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

const axiosClient = axios.create({
  baseURL: apiBase,
  withCredentials: false,
  headers: { "Content-Type": "application/json" },
});

export const attachTokenInterceptors = (getToken, onUnauthorized) => {
  axiosClient.interceptors.request.use((config) => {
    const token = getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  axiosClient.interceptors.response.use(
    (res) => res,
    (err) => {
      if (err.response?.status === 401) {
        onUnauthorized?.();
      }
      return Promise.reject(err);
    }
  );
};

export default axiosClient;
