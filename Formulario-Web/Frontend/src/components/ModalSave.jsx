import React from "react";
import "../styles/ModalSave.css";

const ModalSave = ({ visible }) => {
  if (!visible) return null;

  return (
    <div className="modal-save-overlay">
      <div className="modal-save-container">
        <p className="modal-save-title">Guardando pregunta</p>
        <p className="modal-save-subtitle">Por favor espere un momento</p>
        <div className="loading-bar">
          <div className="loading-progress"></div>
        </div>
      </div>
    </div>
  );
};

export default ModalSave;
