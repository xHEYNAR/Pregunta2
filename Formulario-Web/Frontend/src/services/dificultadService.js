import api from "./apiConfig";

// Obtener todas las dificultades
export const obtenerDificultades = async () => {
  try {
    const response = await api.get("/dificultades");
    return response.data;
  } catch (error) {
    console.error("❌ Error al obtener las dificultades:", error);
    throw error;
  }
};

// Obtener una dificultad por ID
export const obtenerDificultadPorId = async (id) => {
  try {
    const response = await api.get(`/dificultades/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al obtener la dificultad con ID ${id}:`, error);
    throw error;
  }
};

// Crear una nueva dificultad
export const crearDificultad = async (payload) => {
  try {
    const response = await api.post("/dificultades", payload);
    return response.data;
  } catch (error) {
    console.error("❌ Error al crear dificultad:", error);
    throw error;
  }
};

// Actualizar una dificultad
export const actualizarDificultad = async (id, payload) => {
  try {
    const response = await api.put(`/dificultades/${id}`, payload);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al actualizar dificultad con ID ${id}:`, error);
    throw error;
  }
};

// Eliminar una dificultad
export const eliminarDificultad = async (id) => {
  try {
    const response = await api.delete(`/dificultades/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al eliminar dificultad con ID ${id}:`, error);
    throw error;
  }
};
