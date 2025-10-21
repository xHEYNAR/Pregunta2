import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import InteractiveQuestionForm from "../components/formulario/InteractiveQuestionForm.jsx";
import AnswerPreview from "../components/formulario/AnswerPreview.jsx";
import "/src/styles/Formulario.css";
import { crearPregunta } from "../services/preguntaService.js";
import { crearContenido } from "../services/contenidoPreguntaService.js";
import { crearRespuesta } from "../services/respuestaService.js";
import { crearExplicacion } from "../services/explicacionRespuestaService.js";
import { obtenerDificultades } from "../services/dificultadService.js";
import { obtenerRangosEdad } from "../services/rangoEdadService.js";
import { getCurrentUser } from "../services/authService.js";

import ModalSave from "../components/ModalSave";
import SuccedModal from "../components/SuccedModal";

import Navbar from "../components/layouts/Navbar";
import Footer from "../components/layouts/Footer";

const Formulario = () => {
  const [questions, setQuestions] = useState([]);
  const [previewMode, setPreviewMode] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [result, setResult] = useState(null);
  const usuario = getCurrentUser(); // obtiene el usuario del localStorage
  const usuarioId = usuario?.id; // accede al id si existe
  const [showSavingModal, setShowSavingModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const navigate = useNavigate();
  // ✅ MODIFICADO: Define la estructura de opciones de dificultad para la vista previa
  // Esta debe coincidir con la de InteractiveQuestionForm.jsx
  const difficultyOptions = [
    {
      ageRange: "6-8",
      label: "6-8 años",
      color: "#90EE90",
      bgColor: "#F0FFF0",
      levels: [
        { value: "facil", label: "Fácil", color: "#60D060" },
        { value: "intermedio", label: "Intermedio", color: "#60A060" },
        { value: "dificil", label: "Difícil", color: "#607060" },
      ],
    },
    {
      ageRange: "8-10",
      label: "8-10 años",
      color: "#87CEEB",
      bgColor: "#F0F8FF",
      levels: [
        { value: "facil", label: "Fácil", color: "#57BEE0" },
        { value: "intermedio", label: "Intermedio", color: "#5790B0" },
        { value: "dificil", label: "Difícil", color: "#576080" },
      ],
    },
    {
      ageRange: "10-12",
      label: "10-12 años",
      color: "#DDA0DD",
      bgColor: "#F8F0FF",
      levels: [
        { value: "facil", label: "Fácil", color: "#C080C0" },
        { value: "intermedio", label: "Intermedio", color: "#A060A0" },
        { value: "dificil", label: "Difícil", color: "#804080" },
      ],
    },
    {
      ageRange: "12-14",
      label: "12-14 años",
      color: "#FFB6C1",
      bgColor: "#FFF0F5",
      levels: [
        { value: "facil", label: "Fácil", color: "#E096A1" },
        { value: "intermedio", label: "Intermedio", color: "#C07681" },
        { value: "dificil", label: "Difícil", color: "#A05661" },
      ],
    },
    {
      ageRange: "14-16",
      label: "14-16 años",
      color: "#FFDAB9",
      bgColor: "#FFF8DC",
      levels: [
        { value: "facil", label: "Fácil", color: "#E0B099" },
        { value: "intermedio", label: "Intermedio", color: "#C09079" },
        { value: "dificil", label: "Difícil", color: "#A07059" },
      ],
    },
    {
      ageRange: "16-19",
      label: "16-19 años",
      color: "#F0E68C",
      bgColor: "#FFFACD",
      levels: [
        { value: "facil", label: "Fácil", color: "#D0C66C" },
        { value: "intermedio", label: "Intermedio", color: "#B0A64C" },
        { value: "dificil", label: "Difícil", color: "#90862C" },
      ],
    },
  ];

  // ✅ MODIFICADO: Función para obtener la configuración de dificultad para la vista previa
  const getDifficultyConfig = (ageRangeValue, specificDifficultyValue) => {
    const ageConfig = difficultyOptions.find(
      (option) => option.ageRange === ageRangeValue
    );
    // Fallback a la primera opción si no se encuentra
    if (!ageConfig)
      return { ...difficultyOptions[0], level: difficultyOptions[0].levels[0] };

    const levelConfig = ageConfig.levels.find(
      (level) => level.value === specificDifficultyValue
    );
    // Fallback al primer nivel si no se encuentra
    return {
      ...ageConfig,
      level: levelConfig || ageConfig.levels[0],
    };
  };

  // ✅ Cargar preguntas desde localStorage al iniciar
  useEffect(() => {
    const saved = localStorage.getItem("questions");
    if (saved) {
      try {
        const parsedQuestions = JSON.parse(saved);
        // Asegúrate de que las preguntas cargadas tengan los nuevos campos de dificultad
        setQuestions(
          parsedQuestions.map((q) => ({
            ...q,
            ageRange: q.ageRange || "6-8", // Valor por defecto
            specificDifficulty: q.specificDifficulty || "facil", // Valor por defecto
          }))
        );
      } catch (error) {
        console.error("Error cargando preguntas:", error);
        // Si falla, inicializa con una vacía
        setQuestions([
          {
            id: Date.now(),
            title: "",
            explanation: "",
            questionText: "",
            answerExplanation: "",
            answers: [],
            ageRange: "6-8",
            specificDifficulty: "facil",
          },
        ]);
      }
    } else {
      setQuestions([
        {
          id: Date.now(),
          title: "",
          explanation: "",
          questionText: "",
          answerExplanation: "",
          answers: [],
          ageRange: "6-8", // Asegura que el rango de edad por defecto esté configurado para nuevas preguntas
          specificDifficulty: "fácil", // Asegura que la dificultad específica por defecto esté configurada para nuevas preguntas
        },
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("questions", JSON.stringify(questions)); // ahora incluye la imagen
  }, [questions]);

  const addQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: "",
        explanation: "",
        questionText: "",
        answerExplanation: "",
        answers: [],
        ageRange: "6-8", // Establece el rango de edad por defecto para nuevas preguntas
        specificDifficulty: "facil", // Establece la dificultad específica por defecto para nuevas preguntas
      },
    ]);
  };

  const removeLastQuestion = () => {
    setQuestions((prev) => prev.slice(0, -1));
  };

  const handleQuestionChange = (id, newData) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, ...newData } : q))
    );
  };

  const togglePreviewMode = () => {
    setPreviewMode(!previewMode);
    setSelectedAnswers({});
    setResult(null);
  };

  const comprobarRespuesta = (questionId) => {
    const question = questions.find((q) => q.id === questionId);
    const selectedIdx = selectedAnswers[questionId];
    if (selectedIdx === undefined) return;
    const isCorrect = question.answers[selectedIdx]?.isCorrect;
    setResult((prev) => ({ ...prev, [questionId]: isCorrect }));
  };

  const submitForm = async () => {
    setShowSavingModal(true); // 🟡 Mostrar modal al iniciar
    try {
      // ✅ Asegúrate de tener las listas actualizadas
      const dificultades = await obtenerDificultades();
      const rangosEdad = await obtenerRangosEdad();

      for (const pregunta of questions) {
        // 🔁 Buscar los IDs reales basados en los textos
        // Asegúrate de que 'value' en difficultyOptions coincide con 'id' de la API y 'label' con 'nivel'
        const dificultad = dificultades.find(
          (d) => d.id === pregunta.specificDifficulty
        );
        const rango = rangosEdad.find((r) => r.id === pregunta.ageRange);

        if (!dificultad || !rango) {
          alert(`⚠️ Faltan datos en: ${pregunta.title}`);
          continue;
        }

        const payload = {
          titulo: pregunta.title,
          descripcion: "PREGUNTA DE ORDENAMIENTO",
          usuario_id: usuarioId,
          rango_edad_id: rango.id,
          dificultad_id: dificultad.id,
        };

        const response = await crearPregunta(payload);
        const preguntaId = response.id;

        // Bloque 1: Explicación del problema
        await crearContenido({
          pregunta_id: preguntaId,
          seccion: "explicacion",
          contenido: pregunta.explanation || "",
        });

        // Bloque 2: Pregunta
        await crearContenido({
          pregunta_id: preguntaId,
          seccion: "pregunta",
          contenido: pregunta.questionText || "",
        });

        // Bloque 3: Respuestas (una por una)
        for (const ans of pregunta.answers) {
          await crearRespuesta({
            pregunta_id: preguntaId,
            es_secuencia: ans.esSecuencia ?? false, // 0 / 1
            transformaciones: ans.transform ?? [], // [] ó ["CRI","CEAH",…]
            imagen: ans.baseImage ?? null, // solo la ORIGINAL
          });
        }

        // Bloque 4: Explicación de la respuesta
        await crearExplicacion({
          pregunta_id: preguntaId,
          contenido: pregunta.answerExplanation || "",
        });

        console.log(`✅ Pregunta completa guardada ID: ${preguntaId}`);
      }

      setShowSuccessModal(true); // ✅ Mostrar modal de éxito
      localStorage.removeItem("questions");
      setQuestions([]);
    } catch (error) {
      console.error(
        "❌ Error al guardar:",
        error.response?.data || error.message
      );
      alert("❌ Ocurrió un error al guardar las preguntas.");
    } finally {
      setShowSavingModal(false);
    }
  };

  return (
    <>
      <Navbar />
      <br></br>
      <br></br>
      <div
        className={`form-container ${
          previewMode ? "preview-mode" : "edit-mode"
        }`}
        style={{ minHeight: "100vh" }}
      >
        <div className="mode-toggle">
          <button className="toggle-button" onClick={togglePreviewMode}>
            {previewMode ? "Volver a editar" : "Ver vista previa"}
          </button>
        </div>

        <h1>Creación de Preguntas Interactivas</h1>
        {previewMode ? (
          <p className="form-description">
            Revisa cómo se verán tus preguntas.
          </p>
        ) : (
          <p className="form-description">
            Añade los detalles de tu pregunta interactiva.
          </p>
        )}

        <div id="questions-section">
          {console.log(
            "Renderizando preguntas, modo preview:",
            previewMode,
            questions
          )}
          {questions.map((q) => {
            // Obtener la configuración completa de dificultad para la vista previa
            const currentFullDifficulty = getDifficultyConfig(
              q.ageRange,
              q.specificDifficulty
            );
            const ageRangeConfig = currentFullDifficulty; // La configuración del rango de edad
            const levelConfig = currentFullDifficulty.level; // La configuración del nivel específico

            return !previewMode ? (
              <InteractiveQuestionForm
                key={q.id}
                question={q}
                onChange={handleQuestionChange}
              />
            ) : (
              <div
                key={q.id}
                className="preview-question"
                // Aplicar estilos de dificultad a la tarjeta de vista previa
                style={{
                  border: `3px solid ${ageRangeConfig.color}`,
                  backgroundColor: ageRangeConfig.bgColor,
                  borderRadius: "10px",
                  padding: "20px",
                  margin: "10px 0",
                }}
              >
                <h2 className="preview-title">{q.title || "Sin título"}</h2>

                {/* ✅ MODIFICADO: Mostrar dificultad en modo de vista previa */}
                <div
                  style={{
                    marginTop: "10px",
                    padding: "10px",
                    backgroundColor: levelConfig.color, // Usar el color del nivel específico
                    color: "#000",
                    borderRadius: "5px",
                    fontWeight: "bold",
                    textAlign: "center",
                  }}
                >
                  Dificultad: {ageRangeConfig.label} - {levelConfig.label}
                </div>

                <div
                  className="preview-explanation"
                  dangerouslySetInnerHTML={{
                    __html: q.explanation || "Sin explicación",
                  }}
                />

                <div
                  className="preview-question-text"
                  dangerouslySetInnerHTML={{
                    __html: q.questionText || "Sin pregunta",
                  }}
                />

                <AnswerPreview
                  questionId={q.id}
                  baseImage={q.selectedAnswerImage}
                />

                {q.answers && q.answers.length > 0 && (
                  <div style={{ marginTop: "10px" }}>
                    <button onClick={() => comprobarRespuesta(q.id)}>
                      ✅ Comprobar respuesta
                    </button>
                    {result?.[q.id] !== undefined && (
                      <p style={{ color: result[q.id] ? "green" : "red" }}>
                        {result[q.id]
                          ? "✅ Respuesta correcta"
                          : "❌ Respuesta incorrecta"}
                      </p>
                    )}
                  </div>
                )}

                <>
                  <strong>Explicación de la respuesta:</strong>
                  <div
                    className="preview-answer-explanation"
                    dangerouslySetInnerHTML={{
                      __html:
                        q.answerExplanation || "Sin explicación de respuesta",
                    }}
                  />
                </>
              </div>
            );
          })}
        </div>

        {!previewMode && (
          <div className="question-buttons">
            <button className="add-question" onClick={addQuestion}>
              + Nueva pregunta
            </button>

            {questions.length > 1 && (
              <button className="delete-question" onClick={removeLastQuestion}>
                - Eliminar pregunta
              </button>
            )}
          </div>
        )}

        <div className="footer1">
          <button onClick={submitForm}>
            {previewMode ? "Finalizar Revisión" : "Guardar Preguntas"}
          </button>
        </div>
      </div>
      <Footer />
      <ModalSave visible={showSavingModal} />
      <SuccedModal
        visible={showSuccessModal}
        onClose={() => {
          setShowSuccessModal(false);
          navigate("/docente");
        }}
        title="¡Pregunta Guardada!"
        message="Tu pregunta fue registrada correctamente."
        icon="✅"
      />
    </>
  );
};

export default Formulario;
