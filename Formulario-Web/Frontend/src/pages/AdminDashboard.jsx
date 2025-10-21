// src/pages/AdminDashboard.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/layouts/Navbar";
import Footer from "../components/layouts/Footer";

import { logoutUser } from "../services/authService"; // asegúrate de que la ruta sea correcta

import "../styles/AdminDashboard.css"; // Asegúrate de que esta ruta sea correcta

// --- IMPORTAR SERVICIOS DE API ---
import {
  obtenerRangosEdad,
  crearRangoEdad,
  actualizarRangoEdad,
  eliminarRangoEdad,
} from "../services/rangoEdadService"; // Asegúrate de que la ruta sea correcta

import {
  obtenerDificultades,
  crearDificultad,
  actualizarDificultad,
  eliminarDificultad,
} from "../services/dificultadService"; // Asegúrate de que la ruta sea correcta

/**
 * Componente de formulario para crear o editar Rangos de Edad.
 * @param {object} props - Propiedades del componente.
 * @param {object|null} props.initialData - Datos iniciales para edición, o null para creación.
 * @param {function} props.onSave - Función para guardar los datos.
 * @param {function} props.onCancel - Función para cancelar la edición.
 */
const AgeRangeForm = ({ initialData = null, onSave, onCancel }) => {
  const [minAge, setMinAge] = useState("");
  const [maxAge, setMaxAge] = useState("");
  const [description, setDescription] = useState("");

  // Sincroniza el estado del formulario con los datos iniciales cuando cambian
  useEffect(() => {
    if (initialData) {
      // Usamos los nombres de propiedades que la API devuelve.
      // Si tu API devuelve 'edad_minima', 'edad_maxima', 'descripcion' en snake_case
      // y quieres que el formulario los maneje en camelCase, podrías necesitar un mapeo aquí:
      setMinAge(initialData.minAge || initialData.edad_minima || "");
      setMaxAge(initialData.maxAge || initialData.edad_maxima || "");
      setDescription(initialData.description || initialData.descripcion || "");
    } else {
      // Limpiar formulario si no hay datos iniciales (para nueva creación)
      setMinAge("");
      setMaxAge("");
      setDescription("");
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!minAge || !maxAge || !description) {
      alert("Completa todos los campos");
      return;
    }
    // Llama a onSave con los nombres de variables del formulario (camelCase)
    // El mapeo a snake_case se hace en el componente padre (AdminDashboard)
    onSave({
      id: initialData ? initialData.id : null, // El ID solo si es edición
      minAge: Number(minAge), // Envía como Number a onSave
      maxAge: Number(maxAge), // Envía como Number a onSave
      description,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h3>
        {initialData ? "Editar Rango de Edad" : "Crear Nuevo Rango de Edad"}
      </h3>
      <input
        type="number"
        placeholder="Edad mínima"
        value={minAge}
        onChange={(e) => setMinAge(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Edad máxima"
        value={maxAge}
        onChange={(e) => setMaxAge(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <div className="form-buttons">
        <button type="submit" className="btn btn-primary">
          {initialData ? "Guardar Cambios" : "Crear"}
        </button>
        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-secondary"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

/**
 * Componente de formulario para crear o editar Dificultades.
 * @param {object} props - Propiedades del componente.
 * @param {object|null} props.initialData - Datos iniciales para edición, o null para creación.
 * @param {function} props.onSave - Función para guardar los datos.
 * @param {function} props.onCancel - Función para cancelar la edición.
 */
const DifficultyForm = ({ initialData = null, onSave, onCancel }) => {
  const [name, setName] = useState("");
  const [level, setLevel] = useState(""); // Estado para 'level' será un string

  // Sincroniza el estado del formulario con los datos iniciales cuando cambian
  useEffect(() => {
    if (initialData) {
      // Usamos los nombres de propiedades que la API devuelve.
      // Aseguramos que 'nivel' sea tratado como string al cargar desde initialData
      setName(initialData.name || initialData.nombre || "");
      setLevel(String(initialData.level || initialData.nivel || "")); // Convertir a string
    } else {
      // Limpiar formulario si no hay datos iniciales (para nueva creación)
      setName("");
      setLevel("");
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !level) {
      alert("Completa todos los campos");
      return;
    }
    // Llama a onSave con los nombres de variables del formulario (camelCase)
    // Se envía 'level' como string, ya que el input es type="text" y el estado 'level' es un string.
    onSave({
      id: initialData ? initialData.id : null, // El ID solo si es edición
      name,
      level: level, // 'level' ya es un string aquí
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h3>{initialData ? "Editar Dificultad" : "Crear Nueva Dificultad"}</h3>
      <input
        type="text" // CAMBIADO a type="text" para manejar 'nivel' como string
        placeholder="Nombre (Ej. Fácil)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="text" // CAMBIADO a type="text" para manejar 'nivel' como string
        placeholder="Nivel (Ej. Básico)" // Puedes cambiar el placeholder si el nivel no es un número
        value={level}
        onChange={(e) => setLevel(e.target.value)} // e.target.value ya es un string aquí
        required
      />
      <div className="form-buttons">
        <button type="submit" className="btn btn-primary">
          {initialData ? "Guardar Cambios" : "Crear"}
        </button>
        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-secondary"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

/**
 * Componente principal del Panel de Administración.
 * Permite gestionar Rangos de Edad y Dificultades interactuando con una API.
 */
const AdminDashboard = () => {
  const navigate = useNavigate(); // Hook para la navegación programática
  const [selectedTab, setSelectedTab] = useState("ageRanges"); // Pestaña seleccionada

  // --- ESTADOS PARA LOS DATOS OBTENIDOS DE LA API ---
  const [ageRanges, setAgeRanges] = useState([]);
  const [difficulties, setDifficulties] = useState([]);

  // --- ESTADOS PARA MANEJAR LA EDICIÓN ---
  const [editingAgeRange, setEditingAgeRange] = useState(null);
  const [editingDifficulty, setEditingDifficulty] = useState(null);

  // --- ESTADOS PARA LA INTERFAZ DE USUARIO (UI) ---
  const [isLoading, setIsLoading] = useState(true); // Indica si los datos están cargando
  const [error, setError] = useState(null); // Almacena mensajes de error

  // --- EFECTO PARA CARGAR LOS DATOS INICIALES DE LA API ---
  useEffect(() => {
    const fetchAllData = async () => {
      setIsLoading(true);
      setError(null); // Limpiar errores anteriores
      try {
        const fetchedAgeRanges = await obtenerRangosEdad();
        // Mapea la respuesta de la API para asegurar camelCase si viene en snake_case
        const mappedAgeRanges = fetchedAgeRanges.map((range) => ({
          id: range.id,
          minAge: range.edad_minima || range.minAge,
          maxAge: range.edad_maxima || range.maxAge,
          description: range.descripcion || range.description,
        }));
        setAgeRanges(mappedAgeRanges);

        const fetchedDifficulties = await obtenerDificultades();
        // Mapea la respuesta de la API para asegurar camelCase si viene en snake_case
        const mappedDifficulties = fetchedDifficulties.map((diff) => ({
          id: diff.id,
          name: diff.nombre || diff.name,
          level: String(diff.nivel || diff.level), // Asegurar que 'level' se mapea a string
        }));
        setDifficulties(mappedDifficulties);
      } catch (err) {
        console.error("Error al cargar datos del dashboard:", err);
        setError(
          "Error al cargar los datos. Por favor, asegúrate de que el backend esté funcionando e inténtalo de nuevo."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllData();
  }, []); // El array vacío asegura que se ejecute solo una vez al montar el componente

  // --- HANDLERS PARA INTERACTUAR CON LA API (RANGOS DE EDAD) ---

  const handleSaveAgeRange = async (data) => {
    setError(null); // Limpiar errores antes de la nueva operación
    try {
      // Mapear los nombres de campos de camelCase (frontend) a snake_case (backend Laravel)
      const payload = {
        edad_minima: data.minAge,
        edad_maxima: data.maxAge,
        descripcion: data.description,
      };

      let responseData;
      if (data.id) {
        // Es una edición: Llama a la función de actualización con el ID y el payload corregido
        responseData = await actualizarRangoEdad(data.id, payload);
      } else {
        // Es una creación: Llama a la función de creación con el payload corregido
        responseData = await crearRangoEdad(payload);
      }

      // Mapea la respuesta de la API (que puede venir en snake_case) a camelCase para el estado local
      const mappedResponse = {
        id: responseData.id,
        minAge: responseData.edad_minima || responseData.minAge,
        maxAge: responseData.edad_maxima || responseData.maxAge,
        description: responseData.descripcion || responseData.description,
      };

      if (data.id) {
        setAgeRanges((prev) =>
          prev.map((r) => (r.id === mappedResponse.id ? mappedResponse : r))
        );
        setEditingAgeRange(null); // Sale del modo edición
        alert("Rango de edad actualizado con éxito!");
      } else {
        setAgeRanges((prev) => [...prev, mappedResponse]); // Añade el nuevo rango con el ID del backend
        alert("Rango de edad creado con éxito!");
      }
    } catch (err) {
      console.error("Error al guardar rango de edad:", err);
      // Intentar extraer el mensaje de error de validación del backend si está disponible
      if (err.response && err.response.data && err.response.data.errors) {
        const backendErrors = err.response.data.errors;
        let detailedErrorMessage = "Error de validación:\n";
        for (const field in backendErrors) {
          detailedErrorMessage += `- ${field}: ${backendErrors[field].join(
            ", "
          )}\n`;
        }
        setError(detailedErrorMessage);
      } else {
        setError(
          "Error al guardar el rango de edad. Por favor, inténtalo de nuevo."
        );
      }
    }
  };

  const handleDeleteAgeRange = async (id) => {
    if (
      window.confirm(
        "¿Seguro que quieres eliminar este rango de edad? Esta acción es irreversible."
      )
    ) {
      setError(null); // Limpiar errores
      try {
        await eliminarRangoEdad(id); // Llama a la función de eliminación
        setAgeRanges((prev) => prev.filter((r) => r.id !== id)); // Actualiza el estado local
        if (editingAgeRange?.id === id) setEditingAgeRange(null); // Sale del modo edición if was the edited element
        alert("Rango de edad eliminado con éxito!");
      } catch (err) {
        console.error("Error al eliminar rango de edad:", err);
        setError("Error al eliminar el rango de edad. Inténtalo de nuevo.");
      }
    }
  };

  // --- HANDLERS PARA INTERACTUAR CON LA API (DIFICULTADES) ---

  const handleSaveDifficulty = async (data) => {
    setError(null); // Limpiar errores
    try {
      // Mapear los nombres de campos de camelCase (frontend) a snake_case (backend Laravel)
      const payload = {
        nombre: data.name,
        nivel: data.level, // 'level' ya es un string, lo enviamos así
      };

      let responseData;
      if (data.id) {
        // Es una edición
        responseData = await actualizarDificultad(data.id, payload);
      } else {
        // Es una creación
        responseData = await crearDificultad(payload);
      }

      // Mapea la respuesta de la API (que puede venir en snake_case) a camelCase para el estado local
      const mappedResponse = {
        id: responseData.id,
        name: responseData.nombre || responseData.name,
        level: String(responseData.nivel || responseData.level), // Asegurar que 'level' se mapea a string
      };

      if (data.id) {
        setDifficulties((prev) =>
          prev.map((d) => (d.id === mappedResponse.id ? mappedResponse : d))
        );
        setEditingDifficulty(null);
        alert("Dificultad actualizada con éxito!");
      } else {
        setDifficulties((prev) => [...prev, mappedResponse]);
        alert("Dificultad creada con éxito!");
      }
    } catch (err) {
      console.error("Error al guardar dificultad:", err);
      if (err.response && err.response.data && err.response.data.errors) {
        const backendErrors = err.response.data.errors;
        let detailedErrorMessage = "Error de validación:\n";
        for (const field in backendErrors) {
          detailedErrorMessage += `- ${field}: ${backendErrors[field].join(
            ", "
          )}\n`;
        }
        setError(detailedErrorMessage);
      } else {
        setError("Error al guardar la dificultad. Inténtalo de nuevo.");
      }
    }
  };

  const handleDeleteDifficulty = async (id) => {
    if (
      window.confirm(
        "¿Seguro que quieres eliminar esta dificultad? Esta acción es irreversible."
      )
    ) {
      setError(null); // Limpiar errores
      try {
        await eliminarDificultad(id);
        setDifficulties((prev) => prev.filter((d) => d.id !== id));
        if (editingDifficulty?.id === id) setEditingDifficulty(null);
        alert("Dificultad eliminada con éxito!");
      } catch (err) {
        console.error("Error al eliminar dificultad:", err);
        setError("Error al eliminar la dificultad. Inténtalo de nuevo.");
      }
    }
  };

  // --- FUNCIÓN PARA CERRAR SESIÓN ---
  const handleLogout = async () => {
    try {
      await logoutUser(); // Llama a la API para cerrar sesión correctamente en el backend
      navigate("/login");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
      alert("Hubo un error al cerrar sesión. Cerrando sesión localmente...");
      navigate("/login");
    }
  };

  // --- RENDERIZADO CONDICIONAL DE CARGA Y ERRORES GLOBALES ---
  if (isLoading) {
    return (
      <div className="admin-dashboard-container">
        <Navbar />
        <div className="dashboard-main">
          <p className="loading-message">
            Cargando datos del panel de administración...
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="admin-dashboard-container">
      <Navbar />

      <div className="dashboard-main">
        {/* Sidebar de navegación */}
        <aside className="sidebar">
          <h2>Panel Admin</h2>
          <nav>
            <ul>
              <li
                className={selectedTab === "ageRanges" ? "active" : ""}
                onClick={() => setSelectedTab("ageRanges")}
              >
                Gestión de Rangos de Edad
              </li>
              <li
                className={selectedTab === "difficulties" ? "active" : ""}
                onClick={() => setSelectedTab("difficulties")}
              >
                Gestión de Dificultades
              </li>
            </ul>
          </nav>
          <button className="logout-btn" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </aside>

        {/* Área de contenido principal */}
        <main className="content-area">
          {/* Muestra un error global si existe */}
          {error && (
            <div
              className="error-message-box"
              style={{
                color: "white",
                backgroundColor: "#dc3545",
                padding: "10px",
                borderRadius: "5px",
                marginBottom: "20px",
                whiteSpace: "pre-wrap",
              }}
            >
              <h3>¡Error!</h3>
              <p>{error}</p>
              <p>
                Por favor, revisa la consola del navegador y los logs del
                backend para más detalles.
              </p>
            </div>
          )}

          {selectedTab === "ageRanges" && (
            <section>
              <AgeRangeForm
                initialData={editingAgeRange}
                onSave={handleSaveAgeRange}
                onCancel={() => setEditingAgeRange(null)}
              />
              <h3>Rangos de Edad Existentes</h3>
              {/* Inicia el nuevo div para la responsividad de la tabla */}
              <div className="table-responsive">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Edad Mínima</th>
                      <th>Edad Máxima</th>
                      <th>Descripción</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ageRanges.length > 0 ? (
                      ageRanges.map((range) => (
                        // Muestra las propiedades en camelCase, ya que el estado local ahora las tiene así
                        <tr key={range.id}>
                          <td>{range.id}</td>
                          <td>{range.minAge}</td>
                          <td>{range.maxAge}</td>
                          <td>{range.description}</td>
                          <td>
                            <button
                              onClick={() => setEditingAgeRange(range)}
                              className="btn btn-secondary"
                            >
                              Editar
                            </button>
                            <button
                              onClick={() => handleDeleteAgeRange(range.id)}
                              className="btn btn-danger"
                            >
                              Eliminar
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" style={{ textAlign: "center" }}>
                          No hay rangos de edad creados.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>{" "}
              {/* Cierra el div .table-responsive */}
            </section>
          )}

          {selectedTab === "difficulties" && (
            <section>
              <DifficultyForm
                initialData={editingDifficulty}
                onSave={handleSaveDifficulty}
                onCancel={() => setEditingDifficulty(null)}
              />
              <h3>Dificultades Existentes</h3>
              {/* Inicia el nuevo div para la responsividad de la tabla */}
              <div className="table-responsive">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Nivel</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {difficulties.length > 0 ? (
                      difficulties.map((diff) => (
                        // Muestra las propiedades en camelCase, ya que el estado local ahora las tiene así
                        <tr key={diff.id}>
                          <td>{diff.id}</td>
                          <td>{diff.name}</td>
                          <td>{diff.level}</td>
                          <td>
                            <button
                              onClick={() => setEditingDifficulty(diff)}
                              className="btn btn-secondary"
                            >
                              Editar
                            </button>
                            <button
                              onClick={() => handleDeleteDifficulty(diff.id)}
                              className="btn btn-danger"
                            >
                              Eliminar
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" style={{ textAlign: "center" }}>
                          No hay dificultades creadas.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>{" "}
              {/* Cierra el div .table-responsive */}
            </section>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
