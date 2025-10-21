import React from "react";
import "/src/styles/PreguntaDropdown.css";

const PreguntaDropdown = ({ onSelect }) => {
  return (
    <div className="dropdown-menu">
      <button onClick={() => onSelect("imagen")}>
        Escoge la Imagen Correcta
      </button>
    </div>
  );
};

export default PreguntaDropdown;