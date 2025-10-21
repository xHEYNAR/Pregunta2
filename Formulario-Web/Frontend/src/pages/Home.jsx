// src/pages/Home.jsx

import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { obtenerPreguntas } from "../services/preguntaService";
import { logoutUser } from "../services/authService"; // al inicio del archivo
import { isAuthenticated } from "../services/authService";
import { eliminarPreguntaCompleta } from "../services/preguntaService";
import DeleteModal from "../components/DeleteModal";
import SuccedModal from "../components/SuccedModal";

import Navbar from "../components/layouts/Navbar"; // O '../components/Navbar' si no usas layouts
import Footer from "../components/layouts/Footer";

import "../styles/Home.css";

const Home = () => {
  const [preguntas, setPreguntas] = React.useState([]);
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [preguntaSeleccionada, setPreguntaSeleccionada] = React.useState(null);
  const [showSuccessModal, setShowSuccessModal] = React.useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login"); // o "/"
    }
  }, []);

  useEffect(() => {
    const cargarPreguntas = async () => {
      try {
        const data = await obtenerPreguntas();
        setPreguntas(data);
      } catch (error) {
        console.error("Error cargando preguntas:", error);
      }
    };
    cargarPreguntas();
  }, []);

  const handleCrearPregunta = () => {
    navigate("/crear-pregunta/imagen");
  };

  // --- Función para Cerrar Sesión ---
  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login"); // redirige tras logout
    } catch (error) {
      console.error("Error cerrando sesión:", error);
    }
  };

  return (
    <div className="home-container">
      {/* PASO CLAVE: Si tu Navbar tiene un botón de cerrar sesión,
        pásale esta misma función handleLogout para que ambos botones funcionen.
      */}
      <Navbar onLogout={handleLogout} />

      <main className="home-main">
        <header className="home-header">
          <h1>Bienvenido al sistema PREGUNTA2</h1>
          <div className="home-header-actions">
            <button className="crear-btn" onClick={handleCrearPregunta}>
              + Crear pregunta
            </button>
            {/* Este es el botón de cerrar sesión que está DIRECTAMENTE en Home.jsx.
              Si la intención es que el Navbar lo maneje, este botón podría ser redundante.
            */}
            <button
              onClick={handleLogout} // Este botón ya está llamando a la función correcta
              style={{
                padding: "10px 20px",
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "16px",
                marginLeft: "15px",
                transition: "background-color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#c82333")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#dc3545")}
            >
              Cerrar Sesión
            </button>
          </div>
        </header>

        <section className="formulario-grid">
          {preguntas.map((pregunta) => (
            <div className="form-card" key={pregunta.id}>
              <h2>{pregunta.titulo}</h2>
              <p>{pregunta.descripcion}</p>
              <div className="card-actions">
                <button
                  className="btn-ver"
                  onClick={() => navigate(`/ver-pregunta/${pregunta.id}`)}
                >
                  Ver
                </button>
                <button
                  className="btn-eliminar"
                  onClick={() => {
                    setPreguntaSeleccionada(pregunta);
                    setShowDeleteModal(true);
                  }}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}

          <div className="form-card crear-nuevo" onClick={handleCrearPregunta}>
            <p>+ Crear nueva pregunta</p>
          </div>
        </section>

        <section className="home-guide">
          <div className="guide-left">
            <h2>¿Primera vez aquí?</h2>
            <p>Crea tu primera pregunta interactiva con 3 pasos:</p>
            <ul className="guide-list">
              <li>
                <strong>1.</strong> Haz clic en{" "}
                <span className="bold">+ Crear pregunta</span>
              </li>
              <li>
                <strong>2.</strong> Agrega tus preguntas y opciones
              </li>
              <li>
                <strong>3.</strong> Guardar pregunta
              </li>
            </ul>
            <a className="btn-guia" href="#">
              Ver guía rápida
            </a>
          </div>

          <div className="guide-video">
            <iframe
              src="https://www.youtube.com/embed/zJC86xNtBGA"
              title="Guía para crear preguntas"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </section>
      </main>

      <Footer />
      <DeleteModal
        visible={showDeleteModal}
        onCancel={() => {
          setShowDeleteModal(false);
          setPreguntaSeleccionada(null);
        }}
        onConfirm={async () => {
          try {
            await eliminarPreguntaCompleta(preguntaSeleccionada.id);
            setPreguntas((prev) =>
              prev.filter((p) => p.id !== preguntaSeleccionada.id)
            );
            setShowSuccessModal(true); // ✅ Mostrar modal de éxito
          } catch (error) {
            alert("Hubo un error al eliminar la pregunta.");
            console.error(error);
          } finally {
            setShowDeleteModal(false);
            setPreguntaSeleccionada(null);
          }
        }}
      />
      <SuccedModal
        visible={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="¡Eliminación Exitosa!"
        message="La pregunta se eliminó correctamente del sistema."
        icon="🗑️"
      />
    </div>
  );
};

export default Home;
