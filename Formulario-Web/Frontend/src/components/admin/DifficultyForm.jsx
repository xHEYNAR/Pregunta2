// src/components/admin/formulario/DifficultyForm.jsx

import React from 'react';
// import './DifficultyForm.css'; // Importa su propio estilo

const DifficultyForm = () => {
  return (
    <div className="difficulty-form-container">
      <h3>Crear Nueva Dificultad</h3>
      <form className="difficulty-form">
        <div className="form-group">
          <label htmlFor="difficultyName">Nombre de la Dificultad:</label>
          <input
            type="text"
            id="difficultyName"
            name="difficultyName"
            placeholder="Ej: Fácil, Medio, Difícil, Experto"
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="difficultyLevel">Nivel Numérico (Opcional):</label>
          <input
            type="number"
            id="difficultyLevel"
            name="difficultyLevel"
            placeholder="Ej: 1 (para Fácil), 5 (para Experto)"
            className="form-input"
          />
          <small className="help-text">
            Un valor numérico puede ayudar a ordenar las dificultades.
          </small>
        </div>
        <button type="submit" className="btn btn-primary">
          Guardar Dificultad
        </button>
      </form>
    </div>
  );
};

export default DifficultyForm;