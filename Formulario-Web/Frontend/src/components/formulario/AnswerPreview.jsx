import React, { useState, useEffect } from "react";
import "./AnswerPreview.css";

export default function AnswerPreview({ questionId, baseImage }) {
  const [rotation, setRotation] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [duplicatedImages, setDuplicatedImages] = useState([]);
  const [historyPreview, setHistoryPreview] = useState([]);
  const [verificacionResultado, setVerificacionResultado] = useState(null);

  const historyStorageKey = `ANSWER_HISTORY_${questionId}`;

  useEffect(() => {
    let rot = 0;
    let h = false;
    let v = false;

    historyPreview.forEach((act) => {
      if (act === "CRI") rot = (rot - 90 + 360) % 360;
      if (act === "CRD") rot = (rot + 90) % 360;
      if (act === "CEAH") h = !h;
      if (act === "CEAV") v = !v;
    });

    setRotation(rot);
    setFlipH(h);
    setFlipV(v);
    console.log("🧠 historyPreview:", historyPreview);
  }, [historyPreview]);

  const duplicateImage = (rot, h, v) => {
    if (!baseImage) return;
    const transform = `rotate(${rot}deg) scaleX(${h ? -1 : 1}) scaleY(${
      v ? -1 : 1
    })`;
    setDuplicatedImages((prev) => [
      ...prev,
      { src: baseImage, style: transform },
    ]);
  };

  const pushAction = (
    code,
    nextRot = rotation,
    nextH = flipH,
    nextV = flipV
  ) => {
    setHistoryPreview((prev) => [...prev, code]);
    duplicateImage(nextRot, nextH, nextV);
  };

  const rotateLeft = () => {
    const nextRot = (rotation - 90 + 360) % 360;
    setRotation(nextRot);
    pushAction("CRI", nextRot);
  };

  const rotateRight = () => {
    const nextRot = (rotation + 90) % 360;
    setRotation(nextRot);
    pushAction("CRD", nextRot);
  };

  const mirrorH = () => {
    const nextH = !flipH;
    setFlipH(nextH);
    pushAction("CEAH", rotation, nextH, flipV);
  };

  const mirrorV = () => {
    const nextV = !flipV;
    setFlipV(nextV);
    pushAction("CEAV", rotation, flipH, nextV);
  };

  const undoLast = () => {
    setHistoryPreview((prev) => (prev.length ? prev.slice(0, -1) : prev));
    setDuplicatedImages((prev) => (prev.length ? prev.slice(0, -1) : prev));
  };

  const eliminarUltimaImagen = () => {
    undoLast(); // misma función
    setVerificacionResultado(null); // limpia resultado si lo había
  };

  const verificarRespuesta = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(historyStorageKey) || "[]");
      const iguales = JSON.stringify(saved) === JSON.stringify(historyPreview);

      if (iguales) {
        setVerificacionResultado("✅ Respuesta correcta");
        console.log("✅ Respuesta correcta (coincide con localStorage)");
      } else {
        setVerificacionResultado("❌ Respuesta incorrecta");
        console.log("❌ Respuesta incorrecta (NO coincide)");
        console.log("📦 LocalStorage:", saved);
        console.log("🧠 Preview actual:", historyPreview);
      }
    } catch (err) {
      console.error("❌ Error comparando con localStorage", err);
    }
  };

  if (!baseImage) return <p>No hay imagen base.</p>;

  const baseStyle = {
    transform: `rotate(${rotation}deg) scaleX(${flipH ? -1 : 1}) scaleY(${
      flipV ? -1 : 1
    })`,
    transition: "0.3s",
    maxWidth: "220px",
    borderRadius: "10px",
    border: "2px solid #888",
  };

  return (
    <div className="answer-preview">
      <h3>Imagen original</h3>
      <img src={baseImage} alt="respuesta" style={baseStyle} />

      <div className="answer-controls">
        <button onClick={rotateLeft}>↺</button>
        <button onClick={rotateRight}>↻</button>
        <button onClick={mirrorH}>⟷</button>
        <button onClick={mirrorV}>↕</button>
        <button onClick={undoLast}>⟲ Undo</button>
      </div>

      <div className="duplicated-images">
        <h3>Transformaciones aplicadas</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {duplicatedImages.map((img, idx) => (
            <div key={idx} style={{ textAlign: "center" }}>
              <img
                src={img.src}
                alt={`dup-${idx}`}
                style={{
                  transform: img.style,
                  maxWidth: "120px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                }}
              />
              <p style={{ fontSize: "0.85em" }}>Paso {idx + 1}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button
          onClick={verificarRespuesta}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            marginRight: "12px",
          }}
        >
          Revisar respuesta
        </button>

        <button
          onClick={eliminarUltimaImagen}
          style={{
            padding: "10px 20px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🗑 Eliminar última imagen
        </button>

        {verificacionResultado && (
          <p
            style={{
              marginTop: "10px",
              color: verificacionResultado.startsWith("✅") ? "green" : "red",
              fontWeight: "bold",
            }}
          >
            {verificacionResultado}
          </p>
        )}
      </div>
    </div>
  );
}
