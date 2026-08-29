import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

// attach JWT token from localStorage to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("pawmart_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// global 401 handler -> log the user out client-side
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("pawmart_token");
      localStorage.removeItem("pawmart_user");
    }
    return Promise.reject(error);
  }
);

export default api;
