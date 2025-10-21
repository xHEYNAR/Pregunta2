import api from "./apiConfig";

// Obtener todos los rangos de edad
export const obtenerRangosEdad = async () => {
  try {
    const response = await api.get("/rangos-edad");
    return response.data;
  } catch (error) {
    console.error("❌ Error al obtener los rangos de edad:", error);
    throw error;
  }
};

// Obtener un rango de edad por ID
export const obtenerRangoEdadPorId = async (id) => {
  try {
    const response = await api.get(`/rangos-edad/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al obtener el rango de edad con ID ${id}:`, error);
    throw error;
  }
};

// Crear un nuevo rango de edad
export const crearRangoEdad = async (payload) => {
  try {
    const response = await api.post("/rangos-edad", payload);
    return response.data;
  } catch (error) {
    console.error("❌ Error al crear el rango de edad:", error);
    throw error;
  }
};

// Actualizar un rango de edad
export const actualizarRangoEdad = async (id, payload) => {
  try {
    const response = await api.put(`/rangos-edad/${id}`, payload);
    return response.data;
  } catch (error) {
    console.error(
      `❌ Error al actualizar el rango de edad con ID ${id}:`,
      error
    );
    throw error;
  }
};

// Eliminar un rango de edad
export const eliminarRangoEdad = async (id) => {
  try {
    const response = await api.delete(`/rangos-edad/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al eliminar el rango de edad con ID ${id}:`, error);
    throw error;
  }
};
