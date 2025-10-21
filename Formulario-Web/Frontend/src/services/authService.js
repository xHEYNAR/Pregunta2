// src/services/authService.js
import api from "./apiConfig";

export const loginUser = async (credentials) => {
  try {
    const response = await api.post("/login", credentials);

    console.log("Respuesta del backend:", response.data);

    // Adaptado a tu backend Laravel con campos "usuario" y "token"
    if (response.data.token && response.data.usuario) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.usuario));
      localStorage.setItem("userRole", response.data.usuario.rol);

      return {
        success: true,
        user: response.data.usuario,
        token: response.data.token,
      };
    } else {
      throw new Error("Credenciales incorrectas o respuesta inesperada");
    }
  } catch (error) {
    console.error("Error en loginUser:", error);

    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || "Error al iniciar sesión");
    }
    throw error;
  }
};

export const logoutUser = async () => {
  try {
    const response = await api.post("/logout");

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("userRole");

    return {
      success: true,
      message: response.data.message || "Sesión cerrada correctamente",
    };
  } catch (error) {
    console.error("Error en logoutUser:", error);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("userRole");
    throw error;
  }
};

export const fetchCurrentUser = async () => {
  try {
    const response = await api.get("/me");

    localStorage.setItem("user", JSON.stringify(response.data));
    localStorage.setItem("userRole", response.data.rol);

    return {
      success: true,
      user: response.data,
    };
  } catch (error) {
    console.error("Error al obtener usuario actual:", error);

    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("userRole");
    }

    throw error;
  }
};

export const getCurrentUser = () => {
  const userJSON = localStorage.getItem("user");
  if (userJSON) {
    try {
      return JSON.parse(userJSON);
    } catch (error) {
      console.error("Error al parsear usuario del localStorage:", error);
      return null;
    }
  }
  return null;
};

export const isAuthenticated = () => {
  return localStorage.getItem("token") !== null;
};

export const hasRole = (role) => {
  const userRole = localStorage.getItem("userRole");
  return userRole === role;
};

export const isAdmin = () => {
  return hasRole("admin");
};
