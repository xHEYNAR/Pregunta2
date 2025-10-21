import React, { useEffect } from "react";
import "../styles/SuccedModal.css";

const SuccedModal = ({
  visible,
  onClose,
  title = "¡Operación exitosa!",
  message = "La operación se completó correctamente.",
  icon = "✔",
  autoClose = true,
  duration = 2500,
}) => {
  useEffect(() => {
    let timer;
    if (visible && autoClose) {
      timer = setTimeout(() => {
        onClose();
      }, duration);
    }
    return () => clearTimeout(timer);
  }, [visible, autoClose, duration, onClose]);

  if (!visible) return null;

  return (
    <div className="succed-modal-overlay">
      <div className="succed-modal-container">
        <div className="succed-check-circle">
          <span className="checkmark">{icon}</span>
        </div>
        <h2>{title}</h2>
        <p>{message}</p>
        <button className="succed-close-btn" onClick={onClose}>
          Cerrar
        </button>
      </div>
    </div>
  );
};

export default SuccedModal;
