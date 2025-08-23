import axios from "axios";

// Create axios instance with base configuration
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("admin_token") || localStorage.getItem("student_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear tokens on unauthorized
      localStorage.removeItem("admin_token");
      localStorage.removeItem("student_token");
      localStorage.removeItem("student_id");
      
      // Redirect to home page
      if (window.location.pathname !== "/") {
        window.location.href = "/";
      }
    }
    return Promise.reject(error);
  }
);

// Helper function to set auth token
export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
}

// Helper function to clear auth data
export function clearAuth() {
  localStorage.removeItem("admin_token");
  localStorage.removeItem("student_token");
  localStorage.removeItem("student_id");
  setAuthToken(null);
}

// Helper function to check if user is authenticated
export function isAuthenticated() {
  return !!(localStorage.getItem("admin_token") || localStorage.getItem("student_token"));
}

// Helper function to get user type
export function getUserType() {
  if (localStorage.getItem("admin_token")) return "admin";
  if (localStorage.getItem("student_token")) return "student";
  return null;
}
