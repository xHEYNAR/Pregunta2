import api from "./apiConfig";

// Obtener todas las explicaciones
export const obtenerExplicaciones = async () => {
  try {
    const response = await api.get("/explicacion-respuesta");
    return response.data;
  } catch (error) {
    console.error("❌ Error al obtener explicaciones:", error);
    throw error;
  }
};

// Obtener una explicación por ID
export const obtenerExplicacionPorId = async (id) => {
  try {
    const response = await api.get(`/explicacion-respuesta/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al obtener explicación con ID ${id}:`, error);
    throw error;
  }
};

// Crear una nueva explicación
export const crearExplicacion = async (payload) => {
  try {
    const response = await api.post("/explicacion-respuesta", payload);
    return response.data;
  } catch (error) {
    console.error("❌ Error al crear explicación:", error);
    throw error;
  }
};

// Actualizar una explicación existente
export const actualizarExplicacion = async (id, payload) => {
  try {
    const response = await api.put(`/explicacion-respuesta/${id}`, payload);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al actualizar explicación con ID ${id}:`, error);
    throw error;
  }
};

// Eliminar una explicación
export const eliminarExplicacion = async (id) => {
  try {
    const response = await api.delete(`/explicacion-respuesta/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al eliminar explicación con ID ${id}:`, error);
    throw error;
  }
};
