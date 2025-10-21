import api from "./apiConfig";

// Obtener todos los contenidos de pregunta
export const obtenerContenidos = async () => {
  try {
    const response = await api.get("/contenido-pregunta");
    return response.data;
  } catch (error) {
    console.error("❌ Error al obtener contenidos de pregunta:", error);
    throw error;
  }
};

// Obtener contenido por ID de contenido
export const obtenerContenidoPorId = async (id) => {
  try {
    const response = await api.get(`/contenido-pregunta/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al obtener contenido con ID ${id}:`, error);
    throw error;
  }
};

// Obtener contenido por ID de pregunta
export const obtenerContenidoPorPregunta = async (preguntaId) => {
  try {
    const response = await api.get(`/contenido-pregunta/pregunta/${preguntaId}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al obtener contenido para la pregunta ID ${preguntaId}:`, error);
    throw error;
  }
};

// Crear un nuevo contenido de pregunta
export const crearContenido = async (payload) => {
  try {
    const response = await api.post("/contenido-pregunta", payload);
    return response.data;
  } catch (error) {
    console.error("❌ Error al crear contenido de pregunta:", error);
    throw error;
  }
};

// Actualizar contenido existente
export const actualizarContenido = async (id, payload) => {
  try {
    const response = await api.put(`/contenido-pregunta/${id}`, payload);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al actualizar contenido con ID ${id}:`, error);
    throw error;
  }
};

// Eliminar contenido de pregunta
export const eliminarContenido = async (id) => {
  try {
    const response = await api.delete(`/contenido-pregunta/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al eliminar contenido con ID ${id}:`, error);
    throw error;
  }
};
