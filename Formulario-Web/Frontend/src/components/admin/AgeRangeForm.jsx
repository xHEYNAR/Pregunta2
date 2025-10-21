// src/components/admin/formulario/AgeRangeForm.jsx

import React from 'react';
// import './AgeRangeForm.css'; // Importa su propio estilo si es muy específico

const AgeRangeForm = () => {
  return (
    <div className="age-range-form-container">
      <h3>Crear Nuevo Rango de Edad</h3>
      <form className="age-form">
        <div className="form-group">
          <label htmlFor="minAge">Edad Mínima:</label>
          <input
            type="number"
            id="minAge"
            name="minAge"
            placeholder="Ej: 5"
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="maxAge">Edad Máxima:</label>
          <input
            type="number"
            id="maxAge"
            name="maxAge"
            placeholder="Ej: 10"
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="rangeName">Nombre del Rango (Opcional):</label>
          <input
            type="text"
            id="rangeName"
            name="rangeName"
            placeholder="Ej: Niños (5-10 años)"
            className="form-input"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Guardar Rango
        </button>
      </form>
    </div>
  );
};

export default AgeRangeForm;