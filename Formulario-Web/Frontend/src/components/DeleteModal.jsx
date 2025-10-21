import React from "react";
import "../styles/DeleteModal.css";

const DeleteModal = ({ visible, onConfirm, onCancel }) => {
  if (!visible) return null;

  return (
    <div className="delete-modal-overlay">
      <div className="delete-modal-container">
        <h2>¿Estás seguro de eliminar esta pregunta?</h2>
        <p>Esta acción no se puede deshacer.</p>
        <div className="delete-modal-buttons">
          <button className="cancel-btn" onClick={onCancel}>
            Cancelar
          </button>
          <button className="confirm-btn" onClick={onConfirm}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
