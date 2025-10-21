import axios from "axios";

// Configura la URL base de la API
const API_URL = "http://localhost:8000/api";

// Crear una instancia de axios con configuración personalizada
const api = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: "application/json",
  },
});

// Interceptor para añadir token de autenticación si existe
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor para manejar respuestas y errores globales
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Error en la petición API:", error.message);

    // Manejo de token expirado (401)
    if (error.response && error.response.status === 401) {
      const authPaths = [
        "/auth/login",
        "/auth/register",
        "/auth/recover-password",
        "/auth/reset-password",
      ];

      const isAuthRoute = authPaths.some((path) =>
        error.config.url.includes(path)
      );

      if (!isAuthRoute) {
        console.warn("Sesión expirada. Redirigiendo al login...");
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("userRole");
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export default api;
