import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { obtenerPreguntaCompleta } from "../services/preguntaService";
import "/src/styles/VerPregunta.css";

const VerPregunta = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pregunta, setPregunta] = useState(null);

  useEffect(() => {
    const fetchPregunta = async () => {
      try {
        const data = await obtenerPreguntaCompleta(id);
        setPregunta(data);
      } catch (error) {
        console.error("Error cargando pregunta:", error);
      }
    };
    fetchPregunta();
  }, [id]);

  if (!pregunta) return <div className="loader">Cargando pregunta...</div>;

  const contenidoExplicacion =
    pregunta.explicacion?.[0]?.contenido || "<em>Sin contenido</em>";
  const contenidoPregunta =
    pregunta.pregunta?.[0]?.contenido || "<em>Sin contenido</em>";

  return (
    <div className="ver-pregunta-full">
      <button className="volver-btn" onClick={() => navigate("/docente")}>
        ← Volver
      </button>

      <div className="ver-pregunta-container">
        <h2>{pregunta.titulo}</h2>
        <p>
          <strong>Descripción:</strong> {pregunta.descripcion}
        </p>
        <p>
          <strong>Edad:</strong> {pregunta.rango_edad?.descripcion}
        </p>
        <p>
          <strong>Dificultad:</strong> {pregunta.dificultad?.nombre}
        </p>

        <div className="seccion">
          <h3>Explicación del problema:</h3>
          <div dangerouslySetInnerHTML={{ __html: contenidoExplicacion }} />
        </div>

        <div className="seccion">
          <h3>Pregunta:</h3>
          <div dangerouslySetInnerHTML={{ __html: contenidoPregunta }} />
        </div>

        <div className="seccion">
          <h3>Respuestas:</h3>
          <div className="imagenes">
            {(pregunta.respuestas || []).map((respuesta, idx) => (
              <div className="imagen-wrapper" key={idx}>
                <img
                  src={`http://localhost:8000${respuesta.imagen_url}`}
                  alt={`Respuesta ${idx + 1}`}
                  className={respuesta.es_correcta ? "respuesta-correcta" : ""}
                />
                <p className="caption">
                  Respuesta {idx + 1}
                  {respuesta.es_correcta && " ✅"}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="seccion">
          <h3>Explicación de la respuesta:</h3>
          <div
            dangerouslySetInnerHTML={{
              __html:
                pregunta.explicacion_respuesta?.contenido ||
                "<em>Sin contenido</em>",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default VerPregunta;
