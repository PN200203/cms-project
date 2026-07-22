import axios from "axios";

const api = axios.create({
  baseURL: "https://cms-backend-9q9q.onrender.com/api",
});

// Add JWT token automatically to every request
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;