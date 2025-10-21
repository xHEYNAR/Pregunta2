// src/components/Footer.jsx
import React from "react";
import "/src/styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>© 2025 Pregunta2. Todos los derechos reservados.</p>
        <p>
          Contacto:{" "}
          <a href="#">pregunta2@gmail.com</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
