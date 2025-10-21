// src/components/Navbar.jsx
import React from "react";
import "/src/styles/Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="/src/assets/images/bombilla.png" alt="Foquito" height={30} />
        <h2>PREGUNTA2</h2>
      </div>
      <div className="navbar-profile">
        <span>Perfil</span>
      </div>
    </nav>
  );
};

export default Navbar;
