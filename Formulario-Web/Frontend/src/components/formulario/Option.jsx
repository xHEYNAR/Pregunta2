import React from "react";

const Option = ({ type, value, onChange, disabled, label, name }) => {
  return (
    <div className="option-item">
      <input
        type={type}
        disabled={disabled}
        name={name}
        className="option-input"
      />
      {label ? (
        <label className="option-label">{label}</label>
      ) : (
        <input
          type="text"
          placeholder="Opción"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="option-text"
        />
      )}
    </div>
  );
};

export default Option;
