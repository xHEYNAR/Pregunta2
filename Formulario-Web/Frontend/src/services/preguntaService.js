import api from "./apiConfig";

// Obtener todas las preguntas
export const obtenerPreguntas = async () => {
  try {
    const response = await api.get("/preguntas");
    return response.data;
  } catch (error) {
    console.error("❌ Error al obtener preguntas:", error);
    throw error;
  }
};

// Obtener una pregunta por ID
export const obtenerPreguntaPorId = async (id) => {
  try {
    const response = await api.get(`/preguntas/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al obtener la pregunta con ID ${id}:`, error);
    throw error;
  }
};

// Crear una nueva pregunta
export const crearPregunta = async (payload) => {
  try {
    const response = await api.post("/preguntas", payload);
    return response.data;
  } catch (error) {
    console.error("❌ Error al crear pregunta:", error);
    throw error;
  }
};

// Actualizar una pregunta existente
export const actualizarPregunta = async (id, payload) => {
  try {
    const response = await api.put(`/preguntas/${id}`, payload);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al actualizar pregunta con ID ${id}:`, error);
    throw error;
  }
};

// Eliminar una pregunta
export const eliminarPregunta = async (id) => {
  try {
    const response = await api.delete(`/preguntas/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error al eliminar pregunta con ID ${id}:`, error);
    throw error;
  }
};

export const obtenerPreguntaCompleta = async (id) => {
  try {
    const response = await api.get(`/preguntas-completas/${id}`);
    return response.data;
  } catch (error) {
    console.error(
      `❌ Error al obtener la pregunta completa con ID ${id}:`,
      error
    );
    throw error;
  }
};

export const eliminarPreguntaCompleta = async (id) => {
  try {
    const response = await api.delete(`/preguntas-completas/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error al eliminar pregunta completa:", error);
    throw error;
  }
};
