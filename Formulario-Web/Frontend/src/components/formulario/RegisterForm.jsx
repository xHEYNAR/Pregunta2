// src/components/formulario/RegisterForm.jsx
import React, { useState } from "react";
import { crearUsuario } from "../../services/userService"; // ¡CRUCIAL! Asegúrate de importar desde userService
import "../../styles/Login.css"; // Reutiliza los estilos de Login

const RegisterForm = ({ onGoBack, onRegisterSuccess }) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("profesor"); // Rol por defecto al registrar
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Manejador del envío del formulario de registro
  const handleSubmitRegister = async (e) => {
    e.preventDefault(); // ¡CRUCIAL! Previene la recarga de la página
    setError(""); // Limpia errores anteriores
    setLoading(true);

    // Validaciones del lado del cliente
    if (!fullName || !email || !password || !confirmPassword || !role) {
      setError("Por favor, completa todos los campos.");
      setLoading(false);
      setTimeout(() => setError(""), 5000); // El mensaje desaparece después de 5 segundos
      return;
    }
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      setLoading(false);
      setTimeout(() => setError(""), 5000); // El mensaje desaparece después de 5 segundos
      return;
    }
    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      setLoading(false);
      setTimeout(() => setError(""), 5000); // El mensaje desaparece después de 5 segundos
      return;
    }

    try {
      const userData = {
        nombre: fullName, // Asegúrate de que el backend espere 'nombre'
        email,
        password,
        rol: role,
      };

      const response = await crearUsuario(userData); // ¡CRUCIAL! Llama a la función correcta de userService

      console.log("Registro exitoso:", response);
      alert("¡Registro exitoso! Ahora puedes iniciar sesión."); // Mensaje de éxito

      // Opcional: Si quieres iniciar sesión al usuario automáticamente después de registrarse
      // y redirigirlo basado en su rol
      if (onRegisterSuccess && response.user && response.user.rol) {
        onRegisterSuccess(response.user.rol);
      } else {
        onGoBack(); // Si no hay auto-login, simplemente vuelve al formulario de login
      }

    } catch (err) {
      console.error("Error en el registro:", err);
      // Extrae el mensaje de error del backend o usa un mensaje genérico
      const errorMessage = err.response?.data?.message || "Error al registrar usuario.";
      setError(errorMessage);
      // El mensaje de error desaparece después de 5 segundos
      setTimeout(() => setError(""), 5000);
    } finally {
      setLoading(false); // Siempre finaliza el estado de carga
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  return (
    <>
      {/* Botón de flecha de retorno */}
      <div className="login-header-elements">
         <span className="back-arrow" onClick={onGoBack}>
           <i className="fa-solid fa-arrow-left"></i> {/* Icono de Font Awesome */}
         </span>
      </div>

      <h2>Registrarse en el sistema</h2>
      <p className="login-info-text">
        Por favor, introduce tus datos para crear una cuenta. <br /> ¿Ya tienes
        una cuenta?{" "}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault(); // Previene la recarga si se hace clic
            onGoBack();
          }}
          className="register-link"
        >
          Inicia sesión aquí
        </a>
      </p>

      {error && <div className="error-message">{error}</div>}

      {/* FORMULARIO DE REGISTRO */}
      <form className="login-form" onSubmit={handleSubmitRegister}>
        {/* Campo Nombre Completo */}
        <div className="input-group-custom">
          <label htmlFor="fullName">Nombre Completo</label>
          <input
            type="text"
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Ej: Juan Pérez"
            disabled={loading}
            required
          />
        </div>

        {/* Campo Correo Electrónico */}
        <div className="input-group-custom">
          <label htmlFor="regEmail">Correo electrónico</label>
          <input
            type="email"
            id="regEmail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ejemplo@correo.com"
            disabled={loading}
            required
          />
        </div>

        {/* Campo Contraseña con ojo */}
        <div className="input-group-custom password-input-group">
          <label htmlFor="regPassword">Contraseña</label>
          <input
            type={showPassword ? "text" : "password"}
            id="regPassword"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Crea una contraseña segura"
            disabled={loading}
            required
          />
          <span className="password-toggle-icon" onClick={togglePasswordVisibility}>
            {showPassword ? (
              <i className="fa-solid fa-eye"></i>
            ) : (
              <i className="fa-solid fa-eye-slash"></i>
            )}
          </span>
        </div>

        {/* Campo Confirmar Contraseña con ojo */}
        <div className="input-group-custom password-input-group">
          <label htmlFor="confirmPassword">Confirmar Contraseña</label>
          <input
            type={showConfirmPassword ? "text" : "password"}
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repite tu contraseña"
            disabled={loading}
            required
          />
          <span
            className="password-toggle-icon"
            onClick={toggleConfirmPasswordVisibility}
          >
            {showConfirmPassword ? (
              <i className="fa-solid fa-eye"></i>
            ) : (
              <i className="fa-solid fa-eye-slash"></i>
            )}
          </span>
        </div>

        {/* Selección de Rol */}
        <div className="input-group-custom role-selection-group">
          <label>Soy...</label>
          <div className="role-options-container">
            <label className={`role-option ${role === "profesor" ? "selected" : ""}`}>
              <input
                type="radio"
                name="role"
                value="profesor"
                checked={role === "profesor"}
                onChange={(e) => setRole(e.target.value)}
                disabled={loading}
                className="hidden-radio"
              />
              <i className="fa-solid fa-user-graduate"></i>
              <span>Profesor</span>
            </label>

            <label className={`role-option ${role === "admin" ? "selected" : ""}`}>
              <input
                type="radio"
                name="role"
                value="admin"
                checked={role === "admin"}
                onChange={(e) => setRole(e.target.value)}
                disabled={loading}
                className="hidden-radio"
              />
              <i className="fa-solid fa-user-shield"></i>
              <span>Administrador</span>
            </label>
          </div>
        </div>

        <div className="login-buttons-container">
          <button
            type="submit" // ¡IMPORTANTE! Asegura que el formulario se envíe con onSubmit
            className="login-button admin-button"
            disabled={loading}
          >
            {loading ? "Registrando..." : "Registrarse"}
          </button>
        </div>
      </form>
    </>
  );
};

export default RegisterForm;