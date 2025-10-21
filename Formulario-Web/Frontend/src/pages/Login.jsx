// src/pages/Login.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css"; // Asegúrate de que la ruta a tus estilos sea correcta
import { loginUser } from "../services/authService"; // Asume que loginUser está en authService
import RegisterForm from "../components/formulario/RegisterForm"; // Asegúrate de la ruta correcta

const Login = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  // La opción de "Recordarme" ha sido removida por tu solicitud
  // const [rememberMe, setRememberMe] = useState(false); // REMOVED: No longer needed
  const [error, setError] = useState("");
  const [showRegister, setShowRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // useEffect para cargar el email si "Recordarme" estuviera activo (ahora deshabilitado)
  // useEffect(() => {
  //   const savedEmail = localStorage.getItem('userEmail');
  //   if (savedEmail) {
  //     setUsername(savedEmail);
  //     // setRememberMe(true); // Ya no se usa
  //   }
  // }, []);

  // Manejador del envío del formulario de login
  const handleSubmitLogin = async (e) => {
    e.preventDefault(); // ¡ESTA LÍNEA ES CLAVE! Previene la recarga por defecto del formulario.
    setError(""); // Limpia errores anteriores antes de un nuevo intento
    setLoading(true);

    try {
      const credentials = { email: username, password };
      const response = await loginUser(credentials);

      // Lógica de "Recordarme" (comentada/removida)
      // if (rememberMe) {
      //   localStorage.setItem('userEmail', username);
      // } else {
      //   localStorage.removeItem('userEmail');
      // }

      // Llama a la función de éxito de login pasada por props
      if (onLoginSuccess) {
        onLoginSuccess(response.user.rol);
      }

      // Redirige al usuario según su rol
      if (response.user.rol === "admin") {
        navigate("/admin");
      } else if (response.user.rol === "profesor") {
        navigate("/docente");
      } else {
        // En caso de que el rol sea desconocido o inesperado
        const unrecognizedRoleError = "Rol de usuario no reconocido. Contacta al administrador.";
        setError(unrecognizedRoleError);
        // El mensaje de error desaparece después de 5 segundos
        setTimeout(() => setError(""), 5000); 
      }
    } catch (err) {
      console.error("Error de login:", err);
      // Extrae el mensaje de error del backend o usa un mensaje genérico
      const errorMessage = err.response?.data?.message || "Error al iniciar sesión. Verifica tus credenciales.";
      setError(errorMessage);
      // El mensaje de error permanece visible durante 5 segundos
      setTimeout(() => setError(""), 5000); 
    } finally {
      setLoading(false); // Siempre finaliza el estado de carga
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-page-container">
      <div className="login-box-split">
        <div className="login-form-panel">
          <div className="login-form-content">
            {showRegister ? (
              // Muestra el formulario de registro si showRegister es true
              <RegisterForm
                onGoBack={() => setShowRegister(false)}
                onRegisterSuccess={(rol) => {
                  if (onLoginSuccess) onLoginSuccess(rol);
                  if (rol === "admin") navigate("/admin");
                  else if (rol === "profesor") navigate("/docente");
                }}
              />
            ) : (
              // Muestra el formulario de inicio de sesión
              <>
                <h2>Iniciar sesión en el sistema</h2>
                <p className="login-info-text">
                  Por favor, introduce tu información de inicio de sesión <br />{" "}
                  o{" "}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault(); // Previene la recarga si se hace clic
                      setShowRegister(true);
                    }}
                    className="register-link"
                  >
                    haz clic aquí para registrarte
                  </a>
                </p>

                {error && <div className="error-message">{error}</div>}

                {/* INICIO DEL FORMULARIO DE LOGIN */}
                {/* La etiqueta <form> con onSubmit es fundamental para prevenir la recarga */}
                <form className="login-form" onSubmit={handleSubmitLogin}>
                  {/* Campo Correo electrónico */}
                  <div className="input-group-custom">
                    <label htmlFor="username">Correo electrónico</label>
                    <input
                      type="text"
                      id="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="ejemplo@correo.com"
                      disabled={loading}
                      required
                    />
                  </div>
                  {/* Campo Contraseña con ojo */}
                  <div className="input-group-custom password-input-group">
                    <label htmlFor="password">Contraseña</label>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="************"
                      disabled={loading}
                      required
                    />
                    <span
                      className="password-toggle-icon"
                      onClick={togglePasswordVisibility}
                    >
                      {showPassword ? (
                        <i className="fa-solid fa-eye"></i> // Icono de ojo abierto (Font Awesome)
                      ) : (
                        <i className="fa-solid fa-eye-slash"></i> // Icono de ojo cerrado (Font Awesome)
                      )}
                    </span>
                  </div>

                  {/* La opción "Recordarme" ha sido eliminada */}
                  {/* <div className="remember-me-group">
                    <input
                      type="checkbox"
                      id="rememberMe"
                      className="custom-checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      disabled={loading}
                    />
                    <label htmlFor="rememberMe">Recordarme</label>
                  </div> */}

                  <div className="login-buttons-container">
                    {/* El botón debe tener type="submit" y estar dentro del <form> */}
                    <button
                      type="submit" 
                      className="login-button docente-button"
                      disabled={loading} 
                    >
                      {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
                    </button>
                  </div>
                </form>
                {/* FIN DEL FORMULARIO DE LOGIN */}
              </>
            )}
          </div>
        </div>

        <div className="login-graphic-panel">
          {/* Aquí puedes poner una imagen o diseño visual */}
        </div>
      </div>
    </div>
  );
};

export default Login;