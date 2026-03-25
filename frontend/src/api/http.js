import axios from "axios";

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

// Add a request interceptor
http.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    // Don't override Content-Type for FormData - let browser set it
    if (!(config.data instanceof FormData)) {
      config.headers["Content-Type"] = "application/json";
    } else {
      // Remove Content-Type for FormData so browser sets it with boundary
      delete config.headers["Content-Type"];
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Add a response interceptor to handle auth errors
http.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    // For now, don't force a global logout on 401/403/302.
    // Individual screens can handle these errors and show messages instead,
    // which avoids unexpected redirects right after OAuth login.
    if (status === 302 || status === 401 || status === 403) {
      // Just return the error so callers can decide what to do.
      return Promise.reject(error);
    }
    return Promise.reject(error);
  },
);
