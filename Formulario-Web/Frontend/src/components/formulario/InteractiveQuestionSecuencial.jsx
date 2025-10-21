// ✅ ARCHIVO: /components/formulario/InteractiveQuestionSecuencial.jsx
import React, { useState } from "react";
import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css";

const InteractiveQuestionSecuencial = ({ question, onChange }) => {
  const [title, setTitle] = useState(question.title || "");
  const [answers, setAnswers] = useState(question.answers || []);

  const { quill: quillExplanation, quillRef: quillExplanationRef } = useQuill();
  const { quill: quillQuestion, quillRef: quillQuestionRef } = useQuill();
  const { quill: quillAnswerExplanation, quillRef: quillAnswerExplanationRef } =
    useQuill();

  React.useEffect(() => {
    if (quillExplanation) {
      quillExplanation.clipboard.dangerouslyPasteHTML(
        question.explanation || ""
      );
      quillExplanation.on("text-change", () => {
        onChange(question.id, { explanation: quillExplanation.root.innerHTML });
      });
    }
    if (quillQuestion) {
      quillQuestion.clipboard.dangerouslyPasteHTML(question.questionText || "");
      quillQuestion.on("text-change", () => {
        onChange(question.id, { questionText: quillQuestion.root.innerHTML });
      });
    }
    if (quillAnswerExplanation) {
      quillAnswerExplanation.clipboard.dangerouslyPasteHTML(
        question.answerExplanation || ""
      );
      quillAnswerExplanation.on("text-change", () => {
        onChange(question.id, {
          answerExplanation: quillAnswerExplanation.root.innerHTML,
        });
      });
    }
  }, [quillExplanation, quillQuestion, quillAnswerExplanation]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      const newAnswer = {
        id: Date.now(),
        preview: reader.result,
        orderExpected: answers.length + 1,
        userOrder: null,
      };
      const updated = [...answers, newAnswer];
      setAnswers(updated);
      onChange(question.id, { answers: updated });
    };
    if (file) reader.readAsDataURL(file);
  };

  const removeLastAnswer = () => {
    const updated = answers.slice(0, -1);
    setAnswers(updated);
    onChange(question.id, { answers: updated });
  };

  return (
    <div className="interactive-question-form">
      <div className="form-group">
        <label>Título:</label>
        <input
          type="text"
          className="form-control"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            onChange(question.id, { title: e.target.value });
          }}
        />
      </div>

      <div className="form-group">
        <label>Explicación del problema:</label>
        <div ref={quillExplanationRef} />
      </div>

      <div className="form-group">
        <label>Pregunta:</label>
        <div ref={quillQuestionRef} />
      </div>

      <div className="form-group">
        <label>Respuestas en orden esperado:</label>
        <input type="file" accept="image/*" onChange={handleImageChange} />
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "10px",
          }}
        >
          {answers.map((ans, idx) => (
            <div key={ans.id}>
              <img
                src={ans.preview}
                alt={`Opción ${idx + 1}`}
                style={{
                  width: "120px",
                  border: "2px solid #ccc",
                  borderRadius: "5px",
                }}
              />
              <p style={{ textAlign: "center" }}>
                Orden esperado: {ans.orderExpected}
              </p>
            </div>
          ))}
        </div>

        {answers.length > 1 && (
          <button
            className="delete-answer"
            onClick={removeLastAnswer}
            style={{ marginTop: "10px" }}
          >
            - Eliminar última respuesta
          </button>
        )}
      </div>

      <div className="form-group">
        <label>Explicación de la respuesta:</label>
        <div ref={quillAnswerExplanationRef} />
      </div>
    </div>
  );
};

export default InteractiveQuestionSecuencial;
