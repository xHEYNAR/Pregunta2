import api from "./apiConfig"; // Tu instancia de Axios con headers y token configurado

const baseEndpoint = "/usuarios";

// Obtener todos los usuarios
export const obtenerUsuarios = async () => {
  const response = await api.get(baseEndpoint);
  return response.data;
};

// Obtener un usuario por ID
export const obtenerUsuarioPorId = async (id) => {
  const response = await api.get(`${baseEndpoint}/${id}`);
  return response.data;
};

// Crear un nuevo usuario
export const crearUsuario = async (data) => {
  const response = await api.post(baseEndpoint, {
    nombre: data.nombre,
    email: data.email,
    password: data.password,
    rol: data.rol, // "estudiante", "profesor" o "admin"
  });
  return response.data;
};

// Actualizar un usuario existente
export const actualizarUsuario = async (id, data) => {
  const response = await api.put(`${baseEndpoint}/${id}`, {
    nombre: data.nombre,
    email: data.email,
    rol: data.rol, // sin password, ya que no se actualiza aquí
  });
  return response.data;
};

// Eliminar un usuario
export const eliminarUsuario = async (id) => {
  const response = await api.delete(`${baseEndpoint}/${id}`);
  return response.data;
};
