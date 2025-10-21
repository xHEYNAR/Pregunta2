import api from "./apiConfig";

// ─────────────────────────  GETs  ──────────────────────────
export const obtenerRespuestas = () =>
  api.get("/respuestas").then((r) => r.data);
export const obtenerRespuestaPorId = (id) =>
  api.get(`/respuestas/${id}`).then((r) => r.data);
export const obtenerRespuestasPorPregunta = (preguntaId) =>
  api.get(`/respuestas/pregunta/${preguntaId}`).then((r) => r.data);

// ───────────────────  POST (crear)  ────────────────────────
/**
 * @param {Object}  data
 * @param {number}  data.pregunta_id
 * @param {boolean} data.es_secuencia
 * @param {string[]} [data.transformaciones]  // array de códigos "CRI","CRD",…
 * @param {File}    [data.imagen]             // File - opcional
 */
export const crearRespuesta = async ({
  pregunta_id,
  es_secuencia,
  transformaciones = [],
  imagen,
}) => {
  try {
    const formData = new FormData();
    formData.append("pregunta_id", pregunta_id);
    formData.append("es_secuencia", es_secuencia ? 1 : 0);
    formData.append("transformaciones[]", transformaciones); // Laravel las recibe como array
    if (imagen instanceof File) formData.append("imagen", imagen);

    const { data } = await api.post("/respuestas", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  } catch (err) {
    console.error("❌ Error al crear respuesta:", err);
    throw err;
  }
};

// ───────────────────  PUT/PATCH (update)  ──────────────────
export const actualizarRespuesta = async (
  id,
  { es_secuencia, transformaciones, imagen }
) => {
  try {
    const formData = new FormData();
    if (typeof es_secuencia === "boolean")
      formData.append("es_secuencia", es_secuencia ? 1 : 0);

    if (Array.isArray(transformaciones))
      formData.append("transformaciones[]", transformaciones);

    if (imagen instanceof File) formData.append("imagen", imagen);

    const { data } = await api.post(`/respuestas/${id}?_method=PUT`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  } catch (err) {
    console.error(`❌ Error al actualizar respuesta #${id}:`, err);
    throw err;
  }
};

// ───────────────────  DELETE  ──────────────────────────────
export const eliminarRespuesta = (id) =>
  api.delete(`/respuestas/${id}`).then((r) => r.data);
